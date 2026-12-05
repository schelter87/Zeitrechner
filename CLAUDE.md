# Regeln für dieses Projekt

## Service-Worker-Version
Bei jeder Änderung an einer HTML-Datei (`index.html`, `Zeitrechner.html`, `TimeConverter.html`, `about.html`, `kalender.html`), an `manifest.json` oder an den Icons in `icons/` die Konstante `VERSION` in `sw.js` hochzählen (z. B. `'v1'` → `'v2'`). Sonst bekommen installierte Apps die Änderung nicht, weil die Dateien aus dem Cache geladen werden.

Die Versionsanzeige in der Fußzeile („Web v…“ in `index.html`, `Zeitrechner.html`, `TimeConverter.html`, `about.html`, `kalender.html`) jedes Mal auf dieselbe Zahl wie `VERSION` setzen.

Neue Dateien, die offline verfügbar sein sollen, zusätzlich in die Liste `FILES` in `sw.js` eintragen.

## Kalender (calendar.js, caldata.js)
Der Kalender-Code steht nur in `calendar.js` (gemeinsam für `Zeitrechner.html`, `TimeConverter.html` und die Kalender-Seite `kalender.html?lang=de|en`, Texte DE und EN, Sprache aus `<html lang>`). Das Kalender-CSS steht in jeder dieser Seiten; der Block „Kalender groß“ (`.cal-wide`, `.ci-*`) ist in allen drei gleich und muss gleich bleiben. Die Schulferien-Daten stehen in `caldata.js` (ODbL) und werden nur mit `tools/build-calendar.mjs` erzeugt, nie von Hand bearbeitet. `caldata.js` muss vor `calendar.js` geladen werden. Beide Dateien gehören in `FILES` in `sw.js` und in `FILES` in `desktop/copy-web.js`; bei Änderungen daran ebenfalls `VERSION` in `sw.js` und „Web v…“ hochzählen. In der Exe (ab 1.5.0) öffnet sich die Kalender-Seite in einem eigenen Fenster: `desktop/main.js` fängt Links auf `kalender.html?lang=de|en` ab (keine eigene Schnittstelle in den Seiten). Größe/Position stehen in `settings.json`, die Zoomstufe gilt für alle Fenster, das Programm endet mit dem letzten Fenster.

Änderungen am Kalender-Dialog mit einem Vorher/Nachher-Vergleich (DOM und berechnete Stile in vielen Zuständen) prüfen.

## Anzeige-Einstellungen (display.js, fonts/)
`display.js` und alle Dateien in `fonts/` (Schriften und Lizenztexte) gehören in die Liste `FILES` in `sw.js`. Bei Änderungen an `display.js` oder `fonts/` ebenfalls `VERSION` in `sw.js` und „Web v…“ hochzählen.

`display.js` steht auch in `FILES` und `fonts` in `DIRS` in `desktop/copy-web.js`. copy-web.js prüft, ob es zu jeder Schrift in `FACES` (display.js) die Dateien in `fonts/` gibt. Den Zoom steuert in der Exe `window.zrDesktop.zoom` (preload.js).

Die Lizenztexte der Schriften (`fonts/LICENSE-*.txt`) nie verändern, auch nicht die Copyright-Zeilen mit Namen oder Adressen. Die Schriftdateien selbst nur unverändert ersetzen. In `about.html` und im Code bei den Schriften nur auf die Lizenzdatei verweisen („siehe Lizenzdatei“).

Standardwerte der Anzeige-Einstellungen dürfen das Aussehen nicht verändern: Neue CSS-Regeln in den Seiten für Schriftgrößen in `rem`, 1-px-Rahmen als `var(--zr-bw, 1px) var(--zr-bs, solid) …`, Rundungen als `calc(Npx * var(--zr-rf, 1))` und Schriftstärken als `max(N, var(--zr-fwb, 400))` schreiben.

## Windows-Programm (.exe)
Nach jedem neuen Build (`npm run dist` in `desktop/`) die erzeugte .exe aus `desktop/dist/` zusätzlich nach `releases/` kopieren. Der Ordner `releases/` ist in der `.gitignore` eingetragen und kommt nicht ins Repository.

Neue HTML-Seiten, die in der Exe verfügbar sein sollen, in `FILES` in `desktop/copy-web.js` eintragen (about.html ist seit 1.4.0 dabei). copy-web.js bricht den Build ab, wenn eine Seite auf eine nicht mitkopierte Datei verweist.

## Google-Bestätigungsdatei
Die Datei `googlee1adf2e0be1d8ac4.html` im Hauptverzeichnis nie löschen, umbenennen oder ändern. Sie muss für immer im Repository bleiben, sonst geht die Bestätigung in der Google Search Console verloren. Sie gehört nicht in die Liste `FILES` in `sw.js`.

## Commit und Push
Vor jedem Commit und vor jedem Push auf die ausdrückliche Freigabe des Nutzers warten. Eine Freigabe gilt nur für den jeweiligen Vorgang.

## Tests
Tests starten Browser (Edge/Chromium) und Electron/Exe nur mit einem absoluten Profil- bzw. Datenordner im Scratchpad (`--user-data-dir`). Den Pfad vor jedem Start und vor jedem Löschen prüfen (absolut, im Scratchpad), sonst Abbruch. Nach dem Start prüfen, dass wirklich der Testordner benutzt wird, sonst Abbruch. Der Testordner wird über die Kommandozeile des selbst gestarteten Prozesses (Win32_Process, eigene PID, nur lesen) und über DevToolsActivePort im Testordner nachgewiesen. Browser.getBrowserCommandLine funktioniert in Edge ohne --enable-automation nicht und zählt nicht als Nachweis. Bei Electron gilt entsprechend: Kommandozeile bzw. `--user-data-dir` des eigenen Prozesses prüfen. Niemals das echte Edge-Profil, `%APPDATA%\Zeitrechner` oder `Dokumente\Zeitrechner` verwenden. Hilfsskripte dürfen keine Testskripte starten, sondern nur Daten importieren.

Vorher/Nachher-Vergleich der echten Ordner: `%APPDATA%\Zeitrechner` und `Dokumente\Zeitrechner` müssen exakt gleich bleiben (0 Unterschiede bei Dateien). Das echte Edge-Profil nur darauf prüfen, ob im Testzeitraum eine Datei geändert wurde, nicht auf Ordner-Zeitstempel: Windows startet Edge im Hintergrund (Startup-Boost), das schreibt das Profil selbst. Keinen fremden Prozess beenden.

## Fehlgeschlagene Tests
Schlägt ein Test fehl, sofort STOPP: nicht committen, nicht pushen, dem Nutzer berichten und auf seine Freigabe warten. Das gilt auch, wenn die Ursache vermutlich im Testskript liegt. Testerwartungen nicht eigenmächtig anpassen und dann weitermachen. Eine vorab erteilte Freigabe für Commit und Push („nur wenn alle Tests grün sind“) gilt dann nicht mehr.

## Sprache
Antworten immer auf Deutsch.
