# Regeln für dieses Projekt

## Service-Worker-Version
Bei jeder Änderung an einer HTML-Datei (`index.html`, `Zeitrechner.html`, `TimeConverter.html`, `about.html`, `kalender.html`), an `manifest.json` oder an den Icons in `icons/` die Konstante `VERSION` in `sw.js` hochzählen (z. B. `'v1'` → `'v2'`). Sonst bekommen installierte Apps die Änderung nicht, weil die Dateien aus dem Cache geladen werden.

Die Versionsanzeige in der Fußzeile („Web v…“ in `index.html`, `Zeitrechner.html`, `TimeConverter.html`, `about.html`, `kalender.html`) jedes Mal auf dieselbe Zahl wie `VERSION` setzen.

Neue Dateien, die offline verfügbar sein sollen, zusätzlich in die Liste `FILES` in `sw.js` eintragen.

## Kalender (calendar.js, caldata.js)
Der Kalender-Code steht nur in `calendar.js` (gemeinsam für `Zeitrechner.html`, `TimeConverter.html` und die Kalender-Seite `kalender.html?lang=de|en`, Texte DE und EN, Sprache aus `<html lang>`). Das Kalender-CSS steht in jeder dieser Seiten; der Block „Kalender groß“ (`.cal-wide`, `.ci-*`) ist in allen drei gleich und muss gleich bleiben. Die Schulferien-Daten stehen in `caldata.js` (ODbL) und werden nur mit `tools/build-calendar.mjs` erzeugt, nie von Hand bearbeitet. `caldata.js` muss vor `calendar.js` geladen werden. Beide Dateien gehören in `FILES` in `sw.js`; bei Änderungen daran ebenfalls `VERSION` in `sw.js` und „Web v…“ hochzählen. Beim nächsten Bau der Exe (1.5.0) `calendar.js`, `caldata.js` und `kalender.html` in `FILES` in `desktop/copy-web.js` eintragen. Geplant für 1.5.0: Die Kalender-Seite öffnet sich in der Exe in einem eigenen Fenster (Größe/Position merken, gemeinsame Zoomstufe, Fenster unabhängig, Programmende mit dem letzten Fenster).

Änderungen am Kalender-Dialog mit einem Vorher/Nachher-Vergleich (DOM und berechnete Stile in vielen Zuständen) prüfen.

## Anzeige-Einstellungen (display.js, fonts/)
`display.js` und alle Dateien in `fonts/` (Schriften und Lizenztexte) gehören in die Liste `FILES` in `sw.js`. Bei Änderungen an `display.js` oder `fonts/` ebenfalls `VERSION` in `sw.js` und „Web v…“ hochzählen.

Beim nächsten Bau der Exe (1.5.0) `display.js` in `FILES` und `fonts` in `DIRS` in `desktop/copy-web.js` eintragen. Bis dahin bricht `npm run dist` bewusst mit einer Meldung ab (fehlende Datei `display.js`).

Die Lizenztexte der Schriften (`fonts/LICENSE-*.txt`) nie verändern, auch nicht die Copyright-Zeilen mit Namen oder Adressen. Die Schriftdateien selbst nur unverändert ersetzen. In `about.html` und im Code bei den Schriften nur auf die Lizenzdatei verweisen („siehe Lizenzdatei“).

Standardwerte der Anzeige-Einstellungen dürfen das Aussehen nicht verändern: Neue CSS-Regeln in den Seiten für Schriftgrößen in `rem`, 1-px-Rahmen als `var(--zr-bw, 1px) var(--zr-bs, solid) …`, Rundungen als `calc(Npx * var(--zr-rf, 1))` und Schriftstärken als `max(N, var(--zr-fwb, 400))` schreiben.

## Windows-Programm (.exe)
Nach jedem neuen Build (`npm run dist` in `desktop/`) die erzeugte .exe aus `desktop/dist/` zusätzlich nach `releases/` kopieren. Der Ordner `releases/` ist in der `.gitignore` eingetragen und kommt nicht ins Repository.

Neue HTML-Seiten, die in der Exe verfügbar sein sollen, in `FILES` in `desktop/copy-web.js` eintragen (about.html ist seit 1.4.0 dabei). copy-web.js bricht den Build ab, wenn eine Seite auf eine nicht mitkopierte Datei verweist.

## Google-Bestätigungsdatei
Die Datei `googlee1adf2e0be1d8ac4.html` im Hauptverzeichnis nie löschen, umbenennen oder ändern. Sie muss für immer im Repository bleiben, sonst geht die Bestätigung in der Google Search Console verloren. Sie gehört nicht in die Liste `FILES` in `sw.js`.

## Commit und Push
Vor jedem Commit und vor jedem Push auf die ausdrückliche Freigabe des Nutzers warten. Eine Freigabe gilt nur für den jeweiligen Vorgang.

## Fehlgeschlagene Tests
Schlägt ein Test fehl, sofort STOPP: nicht committen, nicht pushen, dem Nutzer berichten und auf seine Freigabe warten. Das gilt auch, wenn die Ursache vermutlich im Testskript liegt. Testerwartungen nicht eigenmächtig anpassen und dann weitermachen. Eine vorab erteilte Freigabe für Commit und Push („nur wenn alle Tests grün sind“) gilt dann nicht mehr.

## Sprache
Antworten immer auf Deutsch.
