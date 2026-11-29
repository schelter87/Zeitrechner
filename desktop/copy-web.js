// Kopiert die Web-Dateien aus dem Hauptordner nach desktop/web/.
// Läuft automatisch vor "npm start" und "npm run dist", damit die
// HTML-Dateien und Icons nur im Hauptordner gepflegt werden müssen.
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const target = path.join(__dirname, 'web');

const FILES = ['index.html', 'Zeitrechner.html', 'TimeConverter.html'];
const DIRS = ['icons'];

fs.rmSync(target, { recursive: true, force: true });
fs.mkdirSync(target, { recursive: true });

for (const file of FILES) {
  fs.copyFileSync(path.join(root, file), path.join(target, file));
}
for (const dir of DIRS) {
  fs.cpSync(path.join(root, dir), path.join(target, dir), { recursive: true });
}

console.log('Web-Dateien nach desktop/web/ kopiert.');
