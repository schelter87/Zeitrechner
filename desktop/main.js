const { app, BrowserWindow, Menu, dialog, ipcMain, nativeTheme, shell } = require('electron');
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

// Externe Adressen nur über https im Standardbrowser öffnen
function openExternal(url) {
  if (/^https:\/\//i.test(url)) shell.openExternal(url);
}

// ---- Einstellungen (nur die Zoomstufe) in %APPDATA%\Zeitrechner\settings.json ----
const ZOOMS = [0.5, 0.67, 0.75, 0.8, 0.9, 1, 1.1, 1.25, 1.5, 1.75, 2, 2.5, 3];
const settingsFile = () => path.join(app.getPath('userData'), 'settings.json');
function loadZoom() {
  try {
    const z = JSON.parse(fs.readFileSync(settingsFile(), 'utf8')).zoom;
    if (ZOOMS.includes(z)) return z;
  } catch (e) {}
  return 1;
}
function saveZoom(z) {
  try {
    fs.mkdirSync(path.dirname(settingsFile()), { recursive: true });
    fs.writeFileSync(settingsFile(), JSON.stringify({ zoom: z }));
  } catch (e) {}
}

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
function fromOwnPage(event) {
  const url = event.senderFrame && event.senderFrame.url;
  return !!url && isInternal(url);
}

ipcMain.handle('zr:backup-write', async (event, text) => {
  if (!fromOwnPage(event)) return { ok: false, error: 'denied' };
  if (typeof text !== 'string' || text.length > MAX_ICS || !text.startsWith('BEGIN:VCALENDAR') || !/END:VCALENDAR\s*$/.test(text)) {
    return { ok: false, error: 'invalid' };
  }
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
      if (before.size && ![...now].some(u => before.has(u))) {
        await fsp.writeFile(path.join(dir, `zeitrechner-eintraege-${stamp()}.ics`), old, { flag: 'wx' });
      }
      await fsp.writeFile(path.join(dir, PREV_FILE), old);
    }
    const tmp = file + '.tmp';
    await fsp.writeFile(tmp, text);
    await fsp.rename(tmp, file);
    return { ok: true, at: new Date().toISOString() };
  } catch (e) {
    return { ok: false, error: e.code || 'error' };
  }
});

ipcMain.handle('zr:backup-read', async event => {
  if (!fromOwnPage(event)) return { ok: false, error: 'denied' };
  try {
    const file = path.join(backupDir(), BACKUP_FILE);
    const st = await fsp.stat(file);
    if (st.size > MAX_ICS) return { ok: false, error: 'size' };
    return { ok: true, text: await fsp.readFile(file, 'utf8'), at: st.mtime.toISOString() };
  } catch (e) {
    return e.code === 'ENOENT' ? { ok: true, text: null } : { ok: false, error: e.code || 'error' };
  }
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

function createWindow() {
  let zoom = loadZoom();
  const win = new BrowserWindow({
    width: 1000,
    height: 800,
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
  });
  const wc = win.webContents;

  win.once('ready-to-show', () => win.show());

  // Nur die Zwischenablage (Feedback „Text kopieren“) erlauben, alle anderen Berechtigungen ablehnen
  wc.session.setPermissionRequestHandler((_wc, permission, callback) => callback(permission === 'clipboard-sanitized-write'));

  // Links mit target="_blank" bzw. window.open
  wc.setWindowOpenHandler(({ url }) => {
    if (isInternal(url)) {
      win.loadURL(url);
    } else {
      openExternal(url);
    }
    return { action: 'deny' };
  });

  // Normale Links: externe Adressen im Standardbrowser öffnen
  wc.on('will-navigate', (event, url) => {
    if (!isInternal(url)) {
      event.preventDefault();
      openExternal(url);
    }
  });

  // Downloads: eigener „Speichern unter“-Dialog; Abbrechen bricht den Download ab
  wc.session.on('will-download', (_event, item) => {
    const name = item.getFilename();
    const ext = path.extname(name).slice(1).toLowerCase();
    const target = dialog.showSaveDialogSync(win, {
      defaultPath: path.join(startFolder(), name),
      filters: [FILTERS[ext], { name: '*.*', extensions: ['*'] }].filter(Boolean)
    });
    if (target) item.setSavePath(target);
    else item.cancel();
  });

  // Zoom: Strg+Plus / Strg+Minus / Strg+0 und Strg+Mausrad; die Stufe wird gemerkt
  function setZoom(z) {
    zoom = z;
    wc.setZoomFactor(zoom);
    saveZoom(zoom);
  }
  function stepZoom(dir) {
    let i = ZOOMS.indexOf(zoom);
    if (i < 0) i = ZOOMS.indexOf(1);
    setZoom(ZOOMS[Math.max(0, Math.min(ZOOMS.length - 1, i + dir))]);
  }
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

  win.loadFile(path.join(WEB_DIR, 'index.html'));
}

// Keine Menüleiste
Menu.setApplicationMenu(null);

// Nur eine Instanz: ein zweiter Start holt das vorhandene Fenster nach vorn
if (!app.requestSingleInstanceLock()) {
  app.quit();
} else {
  app.on('second-instance', () => {
    const win = BrowserWindow.getAllWindows()[0];
    if (win) {
      if (win.isMinimized()) win.restore();
      win.focus();
    }
  });

  app.whenReady().then(createWindow);
  app.on('window-all-closed', () => app.quit());
}
