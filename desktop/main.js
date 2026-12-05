const { app, BrowserWindow, Menu, dialog, ipcMain, nativeTheme, screen, session, shell } = require('electron');
const fs = require('fs');
const fsp = fs.promises;
const path = require('path');
const { fileURLToPath } = require('url');

const WEB_DIR = path.join(__dirname, 'web');

// Dokumente\Zeitrechner: Startordner für „Speichern unter“; darin Sicherung\ für die automatische Kalender-Sicherung
const zrDir = () => path.join(app.getPath('documents'), 'Zeitrechner');
const backupDir = () => path.join(zrDir(), 'Sicherung');
const BACKUP_FILE = 'zeitrechner-eintraege.ics';
const PREV_FILE = 'zeitrechner-eintraege-vorher.ics';
const MAX_ICS = 6 * 1024 * 1024; // etwas mehr als die 5 MB, die der Kalender selbst erlaubt

// Nur eigene Seiten aus web/ dürfen im App-Fenster geöffnet werden (keine anderen file://-Pfade).
function isInternal(url) {
  try {
    if (!/^file:/i.test(url)) return false;
    const rel = path.relative(WEB_DIR, fileURLToPath(url.replace(/[?#].*$/, '')));
    return !!rel && !rel.startsWith('..') && !path.isAbsolute(rel);
  } catch (e) {
    return false;
  }
}
// Dateiname (klein) und Sprache (?lang=…) einer eigenen Seite
function pageOf(url) {
  let name = '', lang = '';
  try {
    name = path.basename(fileURLToPath(url.replace(/[?#].*$/, ''))).toLowerCase();
    lang = new URL(url).searchParams.get('lang') || '';
  } catch (e) {}
  return { name, lang };
}
const MAIN_PAGES = ['index.html', 'zeitrechner.html', 'timeconverter.html'];

// Externe Adressen nur über https im Standardbrowser öffnen
function openExternal(url) {
  if (/^https:\/\//i.test(url)) shell.openExternal(url);
}

// Schreibt eine Datei atomar: erst eine temporäre Datei mit eindeutigem Namen, dann umbenennen.
// Ist die Zieldatei kurz gesperrt (z. B. Virenscanner oder OneDrive), wird das Umbenennen einige Male wiederholt.
let tmpSeq = 0;
const tmpName = file => `${file}.${process.pid}-${Date.now()}-${++tmpSeq}.tmp`;
async function writeAtomic(file, data) {
  const tmp = tmpName(file);
  await fsp.writeFile(tmp, data);
  for (let i = 0; ; i++) {
    try {
      await fsp.rename(tmp, file);
      return;
    } catch (e) {
      if (i < 5 && ['EPERM', 'EBUSY', 'EACCES'].includes(e.code)) {
        await new Promise(r => setTimeout(r, 50 * (i + 1)));
        continue;
      }
      try { await fsp.unlink(tmp); } catch (e2) {}
      throw e;
    }
  }
}

// ---- Einstellungen in %APPDATA%\Zeitrechner\settings.json: { zoom, calWindow: { x, y, width, height, maximized } } ----
const ZOOMS = [0.5, 0.67, 0.75, 0.8, 0.9, 1, 1.1, 1.25, 1.5, 1.75, 2, 2.5, 3];
const settingsFile = () => path.join(app.getPath('userData'), 'settings.json');
let settings = {};
function loadSettings() {
  try {
    const o = JSON.parse(fs.readFileSync(settingsFile(), 'utf8'));
    if (o && typeof o === 'object' && !Array.isArray(o)) settings = o;
  } catch (e) {}
}
// Neue Werte mit dem vorhandenen Inhalt zusammenführen und atomar schreiben (Werte sind klein: synchron)
function saveSettings(patch) {
  Object.assign(settings, patch);
  const file = settingsFile();
  const tmp = tmpName(file);
  try {
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(tmp, JSON.stringify(settings));
    fs.renameSync(tmp, file);
  } catch (e) {
    try { fs.unlinkSync(tmp); } catch (e2) {}
  }
}

// ---- Fenster: ein Hauptfenster und höchstens ein Kalender-Fenster ----
let mainWin = null, calWin = null;
const alive = w => !!w && !w.isDestroyed();
const ownWindows = () => [mainWin, calWin].filter(alive);
function bringToFront(win) {
  if (win.isMinimized()) win.restore();
  win.show();
  win.focus();
}

// ---- Zoom: eine Stufe für alle Fenster (Strg+Plus/Minus/0, Strg+Mausrad, Anzeige-Einstellungen) ----
let zoom = 1;
// Setzt die Stufe in allen Fenstern, speichert sie und meldet sie an die Seiten (Anzeige-Einstellungen).
// except: das Fenster, dessen Seite die Änderung selbst ausgelöst hat (kennt den Wert schon)
function setZoom(z, except) {
  if (!ZOOMS.includes(z)) return;
  zoom = z;
  for (const w of ownWindows()) {
    w.webContents.setZoomFactor(zoom);
    if (w.webContents !== except) w.webContents.send('zr:zoom', zoom);
  }
  saveSettings({ zoom });
}
function stepZoom(dir) {
  let i = ZOOMS.indexOf(zoom);
  if (i < 0) i = ZOOMS.indexOf(1);
  setZoom(ZOOMS[Math.max(0, Math.min(ZOOMS.length - 1, i + dir))]);
}

// ---- Prüfung des Absenders: nur eigene Seiten in eigenen Fenstern ----
function fromOwnPage(event) {
  const url = event.senderFrame && event.senderFrame.url;
  if (!url || !isInternal(url)) return false;
  const w = BrowserWindow.fromWebContents(event.sender);
  return !!w && ownWindows().includes(w);
}

ipcMain.handle('zr:zoom-get', event => (fromOwnPage(event) ? zoom : 1));
ipcMain.handle('zr:zoom-set', (event, z) => {
  if (fromOwnPage(event) && typeof z === 'number' && ZOOMS.includes(z)) setZoom(z, event.sender);
  return zoom;
});

// ---- Kalender-Sicherung ----
const unfold = t => t.replace(/\r?\n[ \t]/g, '');
// Zum Vergleich nur die Termine selbst (ohne Zeitstempel der Erzeugung und ohne Kopfzeilen wie Kalendername/Sprache,
// die sich zwischen Zeitrechner und TimeConverter unterscheiden): gleicher Inhalt → nichts schreiben
const comparable = t => (unfold(t).match(/^BEGIN:VEVENT$[\s\S]*?^END:VEVENT$/gm) || [])
  .map(b => b.split(/\r?\n/).filter(l => !/^DTSTAMP[:;]/.test(l)).join('\n')).join('\n');
const uidsOf = t => new Set((unfold(t).match(/^UID:.*$/gm) || []).map(l => l.slice(4).trim()));
function stamp() {
  const d = new Date(), p = n => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}_${p(d.getHours())}-${p(d.getMinutes())}-${p(d.getSeconds())}`;
}

// Bisherigen Stand dauerhaft aufbewahren: zeitrechner-eintraege-<Zeit>.ics; ist der Name schon vergeben
// (zweimal in derselben Sekunde), wird -2, -3 … angehängt. Nie eine vorhandene Datei überschreiben.
async function keepForever(dir, text) {
  const base = `zeitrechner-eintraege-${stamp()}`;
  for (let i = 1; i <= 100; i++) {
    try {
      await fsp.writeFile(path.join(dir, base + (i > 1 ? '-' + i : '') + '.ics'), text, { flag: 'wx' });
      return;
    } catch (e) {
      if (e.code !== 'EEXIST') throw e;
    }
  }
  throw Object.assign(new Error('keine freie Datei'), { code: 'EEXIST' });
}

// Alle Zugriffe auf die Sicherung laufen nacheinander (beide Fenster können gleichzeitig sichern)
let backupQueue = Promise.resolve();
function queued(fn) {
  const p = backupQueue.then(fn, fn);
  backupQueue = p.catch(() => {});
  return p;
}

ipcMain.handle('zr:backup-write', (event, text) => {
  if (!fromOwnPage(event)) return { ok: false, error: 'denied' };
  if (typeof text !== 'string' || text.length > MAX_ICS || !text.startsWith('BEGIN:VCALENDAR') || !/END:VCALENDAR\s*$/.test(text)) {
    return { ok: false, error: 'invalid' };
  }
  return queued(async () => {
    try {
      const dir = backupDir();
      await fsp.mkdir(dir, { recursive: true });
      const file = path.join(dir, BACKUP_FILE);
      let old = null;
      try { old = await fsp.readFile(file, 'utf8'); } catch (e) { if (e.code !== 'ENOENT') throw e; }
      if (old !== null) {
        if (comparable(old) === comparable(text)) return { ok: true, at: (await fsp.stat(file)).mtime.toISOString(), unchanged: true };
        // Hat die neue Sicherung keinen einzigen Eintrag der bisherigen (z. B. „Alle löschen“ oder Neubeginn ohne
        // Wiederherstellen), wird die bisherige dauerhaft unter eigenem Namen aufbewahrt.
        const before = uidsOf(old), now = uidsOf(text);
        if (before.size && ![...now].some(u => before.has(u))) await keepForever(dir, old);
        await writeAtomic(path.join(dir, PREV_FILE), old);
      }
      await writeAtomic(file, text);
      return { ok: true, at: new Date().toISOString() };
    } catch (e) {
      return { ok: false, error: e.code || 'error' };
    }
  });
});

ipcMain.handle('zr:backup-read', event => {
  if (!fromOwnPage(event)) return { ok: false, error: 'denied' };
  return queued(async () => {
    try {
      const file = path.join(backupDir(), BACKUP_FILE);
      const st = await fsp.stat(file);
      if (st.size > MAX_ICS) return { ok: false, error: 'size' };
      return { ok: true, text: await fsp.readFile(file, 'utf8'), at: st.mtime.toISOString() };
    } catch (e) {
      return e.code === 'ENOENT' ? { ok: true, text: null } : { ok: false, error: e.code || 'error' };
    }
  });
});

ipcMain.handle('zr:open-folder', async event => {
  if (!fromOwnPage(event)) return { ok: false, error: 'denied' };
  try {
    await fsp.mkdir(backupDir(), { recursive: true });
    const err = await shell.openPath(backupDir());
    return err ? { ok: false, error: err } : { ok: true };
  } catch (e) {
    return { ok: false, error: e.code || 'error' };
  }
});

// ---- Downloads (Excel, CSV, .ics): „Speichern unter“ startet immer in Dokumente\Zeitrechner ----
const FILTERS = {
  xlsx: { name: 'Excel', extensions: ['xlsx'] },
  csv: { name: 'CSV', extensions: ['csv'] },
  ics: { name: 'iCalendar', extensions: ['ics'] }
};
function startFolder() {
  try {
    fs.mkdirSync(zrDir(), { recursive: true });
    fs.accessSync(zrDir(), fs.constants.W_OK);
    return zrDir();
  } catch (e) {
    // Ordner nicht anlegbar oder gesperrt: im Dialog dann Dokumente bzw. Downloads anbieten
    try { fs.accessSync(app.getPath('documents'), fs.constants.W_OK); return app.getPath('documents'); } catch (e2) { return app.getPath('downloads'); }
  }
}

// Einmalig für die gemeinsame Sitzung aller Fenster (pro Fenster eingetragen käme jeder Dialog mehrfach)
function setupSession() {
  const ses = session.defaultSession;
  // Nur die Zwischenablage (Feedback „Text kopieren“) erlauben, alle anderen Berechtigungen ablehnen
  ses.setPermissionRequestHandler((_wc, permission, callback) => callback(permission === 'clipboard-sanitized-write'));
  // Downloads: eigener „Speichern unter“-Dialog über dem Fenster, aus dem der Download kommt; Abbrechen bricht ab
  ses.on('will-download', (_event, item, wc) => {
    const name = item.getFilename();
    const ext = path.extname(name).slice(1).toLowerCase();
    const opts = {
      defaultPath: path.join(startFolder(), name),
      filters: [FILTERS[ext], { name: '*.*', extensions: ['*'] }].filter(Boolean)
    };
    const win = wc && BrowserWindow.fromWebContents(wc);
    const target = alive(win) ? dialog.showSaveDialogSync(win, opts) : dialog.showSaveDialogSync(opts);
    if (target) item.setSavePath(target);
    else item.cancel();
  });
}

// ---- Wohin führt ein Link? ----
// Gibt true zurück, wenn die Seite im Fenster win selbst geladen werden darf.
function route(win, url) {
  if (!isInternal(url)) {
    openExternal(url);
    return false;
  }
  const { name, lang } = pageOf(url);
  if (win === calWin) {
    // Kalender-Fenster: „← Zeitrechner“ (und andere Hauptseiten) schließt es und holt das Hauptfenster nach vorn
    if (MAIN_PAGES.includes(name)) {
      showMain(url);
      setImmediate(() => { if (alive(calWin)) calWin.close(); });
      return false;
    }
    // Kalender-Seite nur mit lang=de oder lang=en
    if (name === 'kalender.html' && lang !== 'de' && lang !== 'en') {
      loadCalendar(win, 'de');
      return false;
    }
    return true; // Sprachwechsel, „Über“, Lizenzdateien …
  }
  // Hauptfenster: die Kalender-Seite öffnet sich im eigenen Fenster, das Hauptfenster bleibt, wie es ist
  if (name === 'kalender.html') {
    openCalendar(lang);
    return false;
  }
  return true;
}

// Gemeinsame Regeln für jedes Fenster: Anzeigen, Links, Zoom
function setupWindow(win) {
  const wc = win.webContents;
  win.once('ready-to-show', () => win.show());

  // Links mit target="_blank" bzw. window.open: nie ein neues Fenster, sondern wie ein normaler Link
  wc.setWindowOpenHandler(({ url }) => {
    if (route(win, url)) win.loadURL(url);
    return { action: 'deny' };
  });
  // Normale Links
  wc.on('will-navigate', (event, url) => {
    if (!route(win, url)) event.preventDefault();
  });

  // Zoom: Strg+Plus / Strg+Minus / Strg+0 und Strg+Mausrad; gilt für alle Fenster und wird gemerkt
  wc.on('before-input-event', (event, input) => {
    if (input.type !== 'keyDown' || !input.control || input.alt || input.meta) return;
    const k = input.key, c = input.code;
    if (k === '+' || k === '=' || c === 'NumpadAdd') { event.preventDefault(); stepZoom(1); }
    else if (k === '-' || c === 'NumpadSubtract') { event.preventDefault(); stepZoom(-1); }
    else if (k === '0' || c === 'Numpad0' || c === 'Digit0') { event.preventDefault(); setZoom(1); }
  });
  // Strg+Mausrad: Eine Raste kann mehrere zoom-changed-Ereignisse auslösen; weitere innerhalb von 150 ms
  // werden ignoriert, damit eine Raste genau eine Stufe ist (Tastatur-Zoom ist davon nicht betroffen)
  let lastWheelZoom = 0;
  wc.on('zoom-changed', (_event, direction) => {
    const now = Date.now();
    if (now - lastWheelZoom < 150) return;
    lastWheelZoom = now;
    stepZoom(direction === 'in' ? 1 : -1);
  });
  wc.on('did-finish-load', () => wc.setZoomFactor(zoom));
}

function windowOptions(extra) {
  return Object.assign({
    minWidth: 360,
    minHeight: 400,
    // Fenster erst zeigen, wenn die Seite gezeichnet ist; Hintergrund passend zum
    // Windows-Farbschema, damit beim Start nichts hell aufblitzt
    show: false,
    backgroundColor: nativeTheme.shouldUseDarkColors ? '#0f1318' : '#f4f5f7',
    icon: path.join(WEB_DIR, 'icons', 'icon-512.png'),
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      preload: path.join(__dirname, 'preload.js'),
      additionalArguments: ['--zr-version=' + app.getVersion()],
      zoomFactor: zoom
    }
  }, extra);
}

// Hauptfenster; url: Seite, mit der es (neu) geöffnet wird
function createMainWindow(url) {
  const win = new BrowserWindow(windowOptions({ width: 1000, height: 800 }));
  mainWin = win;
  setupWindow(win);
  win.on('closed', () => { if (mainWin === win) mainWin = null; });
  if (url) win.loadURL(url);
  else win.loadFile(path.join(WEB_DIR, 'index.html'));
  return win;
}
// Hauptfenster nach vorn holen, ohne es neu zu laden; ist es geschlossen, mit der Seite url neu öffnen
function showMain(url) {
  if (alive(mainWin)) bringToFront(mainWin);
  else createMainWindow(url);
}

// ---- Kalender-Fenster ----
function loadCalendar(win, lang) {
  win.loadFile(path.join(WEB_DIR, 'kalender.html'), { query: { lang } });
}
// Gemerkte Lage prüfen: muss gültig sein und mit dem Arbeitsbereich eines vorhandenen Bildschirms so überlappen,
// dass die Titelleiste erreichbar ist; sonst mittig auf dem Hauptbildschirm
function calendarBounds() {
  const wa = screen.getPrimaryDisplay().workArea;
  const width = Math.min(1280, wa.width), height = Math.min(860, wa.height);
  const def = { x: wa.x + Math.round((wa.width - width) / 2), y: wa.y + Math.round((wa.height - height) / 2), width, height };
  const s = settings.calWindow;
  if (!s || typeof s !== 'object') return { bounds: def, maximized: false };
  const maximized = s.maximized === true;
  const b = { x: s.x, y: s.y, width: s.width, height: s.height };
  const ok = Object.values(b).every(v => Number.isInteger(v) && Math.abs(v) < 100000) && b.width >= 360 && b.height >= 400;
  if (!ok) return { bounds: def, maximized };
  const visible = screen.getAllDisplays().some(d => {
    const a = d.workArea;
    const overlapX = Math.min(b.x + b.width, a.x + a.width) - Math.max(b.x, a.x);
    // Oberkante (Titelleiste) innerhalb des Arbeitsbereichs, kleine Toleranz für den unsichtbaren Fensterrand
    return overlapX >= 100 && b.y >= a.y - 16 && b.y <= a.y + a.height - 50;
  });
  return { bounds: visible ? b : def, maximized };
}
// Bei Windows-Skalierung (z. B. 125 %) rundet Windows die Lage auf ganze Bildschirmpixel; getNormalBounds liefert dann
// bis zu 1–2 px mehr als gesetzt. Würde das jedes Mal gespeichert, wüchse das Fenster bei jedem Öffnen.
// Deshalb: Hat der Nutzer Größe/Position nicht verändert (gleiche Lage wie direkt nach dem Öffnen), bleibt der
// gespeicherte Wert unverändert; sonst wird die neue Lage gespeichert.
const sameBounds = (a, b) => a.x === b.x && a.y === b.y && a.width === b.width && a.height === b.height;
function saveCalendarBounds(win, opened) {
  const nb = win.getNormalBounds();
  const b = sameBounds(nb, opened.actual) ? opened.wanted : nb;
  saveSettings({ calWindow: { x: b.x, y: b.y, width: b.width, height: b.height, maximized: win.isMaximized() } });
}
function openCalendar(lang) {
  lang = lang === 'en' ? 'en' : 'de';
  if (alive(calWin)) {
    const cur = pageOf(calWin.webContents.getURL());
    if (cur.name !== 'kalender.html' || cur.lang !== lang) loadCalendar(calWin, lang);
    bringToFront(calWin);
    return;
  }
  const { bounds, maximized } = calendarBounds();
  const win = new BrowserWindow(windowOptions(bounds));
  // Die Größe aus dem Konstruktor rundet Windows bei Skalierung um bis zu 4 px auf; setBounds kommt der gemerkten
  // Lage so nah wie möglich (höchstens 1 px Rundung). Gemerkt werden gewünschte und tatsächliche Lage (siehe oben).
  win.setBounds(bounds);
  const opened = { wanted: bounds, actual: win.getNormalBounds() };
  calWin = win;
  // vor setupWindow eintragen: erst maximieren, dann zeigen (kein kurzes Aufblitzen in normaler Größe)
  if (maximized) win.once('ready-to-show', () => win.maximize());
  setupWindow(win);
  win.on('close', () => saveCalendarBounds(win, opened));
  win.on('closed', () => { if (calWin === win) calWin = null; });
  loadCalendar(win, lang);
}

// Keine Menüleiste
Menu.setApplicationMenu(null);

// Nur eine Instanz: ein zweiter Start holt das Hauptfenster nach vorn (oder öffnet es neu)
if (!app.requestSingleInstanceLock()) {
  app.quit();
} else {
  app.on('second-instance', () => {
    if (app.isReady()) showMain();
  });

  app.whenReady().then(() => {
    loadSettings();
    if (ZOOMS.includes(settings.zoom)) zoom = settings.zoom;
    setupSession();
    createMainWindow();
  });
  // Das Programm endet mit dem letzten Fenster
  app.on('window-all-closed', () => app.quit());
}
