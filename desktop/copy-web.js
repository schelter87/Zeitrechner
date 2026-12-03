// Kopiert die Web-Dateien aus dem Hauptordner nach desktop/web/.
// Läuft automatisch vor "npm start" und "npm run dist", damit die
// HTML-Dateien und Icons nur im Hauptordner gepflegt werden müssen.
// Danach wird geprüft, ob jeder lokale Verweis (href/src) der kopierten Seiten
// auf eine mitkopierte Datei zeigt – sonst bricht der Build mit einer Meldung ab.
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const target = path.join(__dirname, 'web');

const FILES = ['index.html', 'Zeitrechner.html', 'TimeConverter.html', 'about.html'];
const DIRS = ['icons'];

fs.rmSync(target, { recursive: true, force: true });
fs.mkdirSync(target, { recursive: true });

for (const file of FILES) {
  fs.copyFileSync(path.join(root, file), path.join(target, file));
}
for (const dir of DIRS) {
  fs.cpSync(path.join(root, dir), path.join(target, dir), { recursive: true });
}

// Lokale Verweise prüfen: nur einfache relative Pfade (keine Adressen, Sprungmarken oder per Skript zusammengesetzte Werte)
const missing = [];
for (const file of FILES) {
  const html = fs.readFileSync(path.join(target, file), 'utf8');
  for (const m of html.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
    const ref = m[1];
    if (!/^[\w./-]+(?:[?#][^"\s]*)?$/.test(ref) || /^(?:https?|mailto|data|javascript):/i.test(ref)) continue;
    const rel = ref.replace(/[?#].*$/, '');
    if (rel && !fs.existsSync(path.join(target, rel))) missing.push(`${file}: ${ref}`);
  }
}
if (missing.length) {
  console.error('Fehlende Dateien in desktop/web/ (bitte in copy-web.js ergänzen):\n  ' + [...new Set(missing)].join('\n  '));
  process.exit(1);
}

console.log('Web-Dateien nach desktop/web/ kopiert, alle lokalen Verweise vorhanden.');
