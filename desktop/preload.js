// Schmale Schnittstelle zwischen den eigenen Seiten und dem Windows-Programm.
// contextIsolation und sandbox bleiben an, nodeIntegration bleibt aus: Die Seiten bekommen keinen
// allgemeinen Dateizugriff, nur die Programmversion und genau drei Aufrufe für die Kalender-Sicherung.
// Der Ordner steht fest in main.js (Dokumente\Zeitrechner\Sicherung); die Seite kann keinen Pfad angeben.
'use strict';
const { contextBridge, ipcRenderer } = require('electron');

const arg = process.argv.find(a => a.startsWith('--zr-version='));

contextBridge.exposeInMainWorld('zrDesktop', {
  version: arg ? arg.slice('--zr-version='.length) : '',
  backup: {
    // .ics-Text der eigenen Einträge sichern → { ok, at } oder { ok: false, error }
    write: text => ipcRenderer.invoke('zr:backup-write', String(text)),
    // vorhandene Sicherung lesen → { ok, text, at } (text = null, wenn es keine gibt)
    read: () => ipcRenderer.invoke('zr:backup-read'),
    // Sicherungsordner im Explorer öffnen → { ok }
    openFolder: () => ipcRenderer.invoke('zr:open-folder')
  }
});
