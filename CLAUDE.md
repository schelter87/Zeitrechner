# Regeln für dieses Projekt

## Service-Worker-Version
Bei jeder Änderung an einer HTML-Datei (`index.html`, `Zeitrechner.html`, `TimeConverter.html`, `about.html`), an `manifest.json` oder an den Icons in `icons/` die Konstante `VERSION` in `sw.js` hochzählen (z. B. `'v1'` → `'v2'`). Sonst bekommen installierte Apps die Änderung nicht, weil die Dateien aus dem Cache geladen werden.

Die Versionsanzeige in der Fußzeile („Web v…“ in `index.html`, `Zeitrechner.html`, `TimeConverter.html`, `about.html`) jedes Mal auf dieselbe Zahl wie `VERSION` setzen.

Neue Dateien, die offline verfügbar sein sollen, zusätzlich in die Liste `FILES` in `sw.js` eintragen.

## Windows-Programm (.exe)
Nach jedem neuen Build (`npm run dist` in `desktop/`) die erzeugte .exe aus `desktop/dist/` zusätzlich nach `releases/` kopieren. Der Ordner `releases/` ist in der `.gitignore` eingetragen und kommt nicht ins Repository.

Neue HTML-Seiten, die in der Exe verfügbar sein sollen, in `FILES` in `desktop/copy-web.js` eintragen (about.html ist seit 1.4.0 dabei). copy-web.js bricht den Build ab, wenn eine Seite auf eine nicht mitkopierte Datei verweist.

## Google-Bestätigungsdatei
Die Datei `googlee1adf2e0be1d8ac4.html` im Hauptverzeichnis nie löschen, umbenennen oder ändern. Sie muss für immer im Repository bleiben, sonst geht die Bestätigung in der Google Search Console verloren. Sie gehört nicht in die Liste `FILES` in `sw.js`.

## Commit und Push
Vor jedem Commit und vor jedem Push auf die ausdrückliche Freigabe des Nutzers warten. Eine Freigabe gilt nur für den jeweiligen Vorgang.

## Sprache
Antworten immer auf Deutsch.
