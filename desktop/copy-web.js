// Kopiert die Web-Dateien aus dem Hauptordner nach desktop/web/.
// Läuft automatisch vor "npm start" und "npm run dist", damit die
// HTML-Dateien, Skripte, Schriften und Icons nur im Hauptordner gepflegt werden müssen.
// Danach wird geprüft, ob jeder lokale Verweis (href/src der Seiten, url(...) mit festem Pfad
// und die Schriften aus FACES in display.js) auf eine mitkopierte Datei zeigt – sonst bricht der Build mit einer Meldung ab.
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const target = path.join(__dirname, 'web');

const FILES = [
  'index.html', 'Zeitrechner.html', 'TimeConverter.html', 'about.html', 'kalender.html',
  'calendar.js', 'caldata.js', 'display.js'
];
const DIRS = ['icons', 'fonts'];

fs.rmSync(target, { recursive: true, force: true });
fs.mkdirSync(target, { recursive: true });

for (const file of FILES) {
  fs.copyFileSync(path.join(root, file), path.join(target, file));
}
for (const dir of DIRS) {
  fs.cpSync(path.join(root, dir), path.join(target, dir), { recursive: true });
}

const missing = [];
const check = (from, ref) => {
  const rel = ref.replace(/[?#].*$/, '');
  if (rel && !fs.existsSync(path.join(target, rel))) missing.push(`${from}: ${ref}`);
};
// Nur einfache relative Pfade (keine Adressen, Sprungmarken oder per Skript zusammengesetzte Werte)
// Nur Werte mit Dateiendung (nicht z. B. „Adresse“ in einem Kommentar oder url(d) im Skript)
const fileLike = ref => /\.\w+(?:[?#]|$)/.test(ref);
const simple = ref =>/^[\w./-]+(?:[?#][^"'\s]*)?$/.test(ref) && !/^(?:https?|mailto|data|javascript):/i.test(ref);

for (const file of FILES) {
  const text = fs.readFileSync(path.join(target, file), 'utf8');
  // href/src in den Seiten
  if (file.endsWith('.html')) {
    for (const m of text.matchAll(/\b(?:href|src)="([^"]+)"/g)) if (simple(m[1])) check(file, m[1]);
    // Links in Markdown-Schreibweise (about.html wird im Browser aus Markdown gebaut), z. B. fonts/LICENSE-*.txt
    for (const m of text.matchAll(/\]\(([^)\s]+)\)/g)) if (fileLike(m[1]) && simple(m[1])) check(file, m[1]);
  }
  // url(...) mit festem Dateipfad in CSS und Skripten (z. B. @font-face); url(d) o. Ä. im Skript sind Funktionsaufrufe
  for (const m of text.matchAll(/url\(\s*(["']?)([^"')\s+]+)\1\s*\)/g)) {
    if (fileLike(m[2]) && simple(m[2])) check(file, m[2]);
  }
}

// Schriften: display.js baut die @font-face-Regeln erst zur Laufzeit aus der Liste FACES
// ('fonts/' + Name + '-latin-400|700-normal.woff2'), deshalb hier die Liste selbst auslesen
const displayFile = path.join(target, 'display.js');
const display = fs.existsSync(displayFile) ? fs.readFileSync(displayFile, 'utf8') : '';
const faces = display.match(/var FACES = (\[[^;]*\]);/);
const tpl = display.match(/'fonts\/' \+ x\[1\] \+ '(-latin-)400(-normal\.woff2)/);
if (!faces || !tpl) {
  missing.push('display.js: Liste FACES oder Dateinamen der Schriften nicht gefunden (copy-web.js anpassen)');
} else {
  const list = JSON.parse(faces[1].replace(/'/g, '"'));
  for (const [, slug] of list) {
    for (const w of ['400', '700']) check('display.js (FACES)', `fonts/${slug}${tpl[1]}${w}${tpl[2]}`);
  }
}

if (missing.length) {
  console.error('Fehlende Dateien in desktop/web/ (bitte in copy-web.js ergänzen):\n  ' + [...new Set(missing)].join('\n  '));
  process.exit(1);
}

console.log('Web-Dateien nach desktop/web/ kopiert, alle lokalen Verweise und Schriften vorhanden.');
