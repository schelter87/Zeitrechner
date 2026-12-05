# Zeitrechner / Time Converter

🌐 **Online ausprobieren / Try it online:** https://schelter87.github.io/Zeitrechner/

🇩🇪 [Deutsch](#deutsch) · 🇬🇧 [English](#english)

Dieses Repository enthält das Programm in zwei Sprachen, jeweils als eigenständige Datei:<br>
This repository contains the program in two languages, each as a standalone file:

| Datei / File         | Sprache / Language |
|----------------------|--------------------|
| `Zeitrechner.html`   | Deutsch            |
| `TimeConverter.html` | English            |
| `index.html`         | Startseite / Start page |
| `kalender.html`      | Kalender-Seite (fensterfüllend, druckbar; `?lang=de` / `?lang=en`) / calendar page (full window, printable) |
| `about.html`         | Über / About: FAQ, Dokumentation, Datenschutz, Lizenzen (Deutsch, Einfache Sprache, English) |
| `manifest.json`, `sw.js`, `icons/` | PWA (App-Installation, offline) / PWA (app install, offline) |
| `calendar.js`, `caldata.js` | Kalender (gemeinsam für beide Sprachen und die Kalender-Seite) und Schulferien-Daten (ODbL) / calendar (shared by both languages) and school holiday data (ODbL) |
| `display.js`, `fonts/` | Anzeige-Einstellungen und mitgelieferte Schriften (SIL OFL 1.1) / display settings and bundled fonts (SIL OFL 1.1) |

---

## Deutsch

Ein einfacher Zeitumrechner als einzelne HTML-Datei. Du gibst einen Wert in einer Zeiteinheit ein, und das Programm rechnet ihn sofort in alle anderen Einheiten um. Die Ergebnisse lassen sich in einem Protokoll sammeln und als PDF speichern oder ausdrucken.

Das Programm läuft komplett offline im Browser. Es muss nichts installiert werden.

### Funktionen

- Umrechnung zwischen **Millisekunden, Sekunden, Minuten, Stunden, Tagen, Wochen, Monaten, Jahren, Jahrzehnten und Jahrhunderten**
- Ergebnisse werden schon während der Eingabe berechnet
- Zusätzlich eine lesbare Darstellung, z. B. „1 Jahr, 5 Tage, 3 Stunden“
- Einstellbare Jahreslänge:
  - 365,25 Tage (Durchschnitt inkl. Schaltjahre, Standard)
  - 365 Tage
  - 365,2425 Tage (gregorianischer Kalender)
- Einstellbare Anzahl der Nachkommastellen (0 bis 10)
- Bereich **Arbeitszeit / Gleitzeit**: Umrechnung zwischen Dezimalstunden und Stunden:Minuten, auch für Minusstunden
- **Wochenstunden → Monatsstunden** mit dem Faktor 13/3
- Bereich **Sozialversicherungstage (SV-Tage)** nach § 1 Beitragsverfahrensverordnung, auch mit Fehlzeiten ohne Entgelt
- **Taschenrechner** („🧮 Rechner“ neben den Überschriften), umschaltbar „Einfach / Wissenschaftlich“, mit Zeitwerten wie `7:48` und Übernahme des Ergebnisses ins jeweilige Feld
- **Kalender** („📅 Kalender“ neben der Uhr): Monatsansicht mit Kalenderwochen, gesetzlichen Feiertagen (Deutschland, Österreich, Schweiz je Bundesland bzw. Kanton), einmaligen Feiertagen, Schulferien und besonderen Tagen sowie **eigenen Einträgen** (mit Wiederholung, Export/Import als .ics)
- Protokoll mit Zeitstempel für beliebig viele Berechnungen
- PDF-Export bzw. Druck des Protokolls
- **Dunkelmodus**: Umschalter oben auf jeder Seite mit „Automatisch“ (folgt der Systemeinstellung), „Hell“ und „Dunkel“. Die Auswahl wird im Browser gespeichert und gilt auf allen Seiten. PDF-Protokoll und Druck bleiben immer hell.
- **Anzeige-Einstellungen** (Knopf „🎨 Anzeige“ neben dem Farbmodus): 8 Farbschemas inkl. hohem Kontrast, eigene Farben mit Farbwähler und Kontrastprüfung nach WCAG 2.2, Schriften (u. a. Atkinson Hyperlegible, Lexend, OpenDyslexic), Schriftgröße 80–200 %, Zeilen-, Buchstaben- und Wortabstand, Rahmen, Zoom 50–300 %, große Klickflächen, Animationen aus. Gilt auf allen Seiten; Druck, PDF, Excel und CSV bleiben immer Standard. Schriften liegen lokal in `fonts/`, es gibt keine Anfragen an fremde Server.
- **Über-Seite** (`about.html`, Link „ℹ️ Über“ oben): häufige Fragen, ausführliche Dokumentation, Datenschutz (alle gespeicherten Daten und wie man sie löscht), Lizenzen und Quellen – durchsuchbar und wahlweise auf Deutsch, in Einfacher Sprache oder auf Englisch (`about.html?lang=de`, `?lang=de-einfach`, `?lang=en`).

### Benutzung

1. `Zeitrechner.html` per Doppelklick öffnen. Sie öffnet sich im Standardbrowser. Die englische Version ist `TimeConverter.html`.
2. Einen **Wert** eingeben. Dezimalzahlen dürfen ein Komma oder einen Punkt haben, z. B. `12,5`.
3. Die **Einheit** des eingegebenen Werts auswählen.
4. Die Tabelle zeigt sofort alle umgerechneten Werte. Die Ausgangseinheit ist farbig hervorgehoben.
5. Mit **„+ Ins Protokoll“** oder der **Enter**-Taste die aktuelle Berechnung ins Protokoll übernehmen.
6. Mit **„📄 PDF-Protokoll erstellen / Drucken“** den Druckdialog öffnen:
   - Zum Speichern als PDF das Ziel **„Als PDF speichern“** bzw. **„Microsoft Print to PDF“** wählen.
   - Zum Ausdrucken einen Drucker wählen.

   Gedruckt wird nur das Protokoll mit Erstellungsdatum, ohne Eingabefelder und Schaltflächen.

7. **„Protokoll leeren“** löscht alle Einträge.

### Arbeitszeit / Gleitzeit

Dieser Bereich rechnet Stundenwerte zwischen zwei Schreibweisen um, wie sie bei Zeiterfassung und Gleitzeitkonten üblich sind.

1. Einen **Stundenwert** eingeben. Negative Werte wie `-1,5` stehen für Minusstunden.
2. Mit dem Umschalter festlegen, wie eine Eingabe mit Komma gemeint ist:
   - **Dezimalstunden:** `4,25` = 4 Std 15 Min
   - **Stunden,Minuten:** `4,15` = 4 Std 15 Min. Die Minuten müssen zweistellig sein (`4,05`, `4,50`) und dürfen höchstens 59 betragen. Bei 60 oder mehr Minuten (z. B. `4,75`) erscheint eine Fehlermeldung.
3. Eine Eingabe mit **Doppelpunkt** wie `4:15` oder `-1:30` wird immer als Stunden:Minuten gelesen, egal wie der Umschalter steht. So lässt sich z. B. `4:15` direkt in `4,25` umrechnen. **Tipp:** Im Zweifel den Doppelpunkt verwenden, dann gibt es keine Verwechslung.
4. Direkt unter dem Eingabefeld steht, **wie die Eingabe verstanden wurde**, z. B. „Gelesen als: 4 Std 9 Min (Dezimalstunden)“.
   - Ergibt die andere Schreibweise einen anderen Wert, erscheint daneben ein Link wie **„Meintest du 4 Std 15 Min?“**. Ein Klick darauf wechselt in den anderen Modus.
   - Der Link erscheint auch, wenn die Eingabe im aktuellen Modus ungültig ist, z. B. `4,75` im Modus Stunden,Minuten.
5. Das Ergebnis erscheint gleichzeitig in beiden Schreibweisen, z. B. **„4:15 Std“** und **„4,25 Dezimalstunden“**. Dazu kommt ein Hinweis, ob es Plusstunden, Minusstunden oder ein ausgeglichener Stand sind.
6. Mit **„+ Ins Protokoll“** oder der **Enter**-Taste das Ergebnis ins Protokoll übernehmen.

Dezimalwerte, die keine vollen Minuten ergeben (z. B. `4,33`), werden in der Stunden:Minuten-Anzeige auf volle Minuten gerundet. Das wird dann angezeigt.

Dezimalstunden werden oft auf Lohnzetteln und Zeitkonten verwendet. Darauf weist auch die Statuszeile unter dem Ergebnis hin.

#### Zusatzwerte

Unter den beiden großen Ergebnisfeldern stehen drei kleinere Zusatzwerte. Auf dem Handy stehen sie untereinander. Minusstunden werden auch hier rot angezeigt. Beim Klick auf **„+ Ins Protokoll“** werden sie mit ins Protokoll und damit ins PDF übernommen.

- **Minuten gesamt:** der Stundenwert in Minuten, z. B. 4:15 Std = `255`.
- **Arbeitstage:** wie viele Arbeitstage der Wert ergibt, bezogen auf die **Sollzeit pro Tag**. Die Sollzeit steht im kleinen Eingabefeld darunter, Standard ist `8:00`. Sie kann als Stunden:Minuten (`7:48`) oder als Dezimalstunden (`7,8`) eingegeben werden; beides bedeutet 7 Std 48 Min. Die Sollzeit wird im Browser gespeichert und gilt für beide Sprachversionen.
- **Industrieminuten** (orange umrandet, Kennzeichnung „Sonderfall“): Hier wird eine Stunde in **100 statt 60 Minuten** geteilt, z. B. 4:15 Std = `425` Industrieminuten. Das ist im Grunde ein Dezimalstundenwert mal 100. Industrieminuten werden nur in bestimmten Bereichen verwendet, z. B. in der Fertigung, bei Akkordarbeit und Zeitstudien nach **REFA**. Für normale Arbeitszeitkonten und Lohnzettel sind sie nicht gedacht.

#### Wochenstunden → Monatsstunden

Unten im Bereich Arbeitszeit lässt sich die vertragliche Wochenarbeitszeit in durchschnittliche Monatsstunden umrechnen. Eingabe z. B. `40`, `38,5` oder `38:30`. Gerechnet wird mit dem Faktor **13/3** (13 Wochen = 3 Monate), z. B. 40 Std/Woche = `173,33` bzw. `173:20` Std/Monat. Je nach Tarif oder Lohnprogramm wird teils mit 4,35 gerechnet.

### Sozialversicherungstage (SV-Tage)

1. **Beschäftigungszeitraum** von–bis eingeben.
2. Optional **Fehlzeiten ohne Entgelt** (z. B. Krankengeld, unbezahlter Urlaub) über **„+ Fehlzeit hinzufügen“** eintragen. Mit **„Entfernen“** wird eine Fehlzeit wieder gelöscht.
3. Die Tabelle zeigt pro Monat die Kalendertage, die SV-Tage und ob es ein voller Monat oder ein Teilmonat ist, darunter die Gesamtsumme.
4. Mit **„+ Ins Protokoll“** das Ergebnis ins Protokoll übernehmen.

Regel (§ 1 Beitragsverfahrensverordnung): Ein Kalendermonat, der komplett versichert ist und keine Fehlzeit enthält, zählt **30 SV-Tage**, auch Februar und Monate mit 31 Tagen. Jeder andere Monat zählt die tatsächlich versicherten Kalendertage. Fehlzeiten außerhalb des Zeitraums werden ignoriert, Überschneidungen nur einmal gezählt. Beispiel: 15.08.–31.12.2026 = 17 + 30 + 30 + 30 + 30 = **137 SV-Tage**.

Vereinfachte Berechnung, ohne Gewähr – keine Rechts- oder Lohnabrechnungsberatung.

### Taschenrechner

Der Knopf **„🧮 Rechner“** steht neben den Überschriften „Zeitrechner“, „Arbeitszeit / Gleitzeit“, „Wochenstunden → Monatsstunden“, „SV-Tage“ und „Protokoll“ (am Handy nur das Symbol). Alle Knöpfe öffnen denselben Rechner: am PC als Fenster in der Mitte, am Handy als Leiste von unten. Schließen mit **×**, **Esc** oder einem Tipp außerhalb.

- **Einfach:** Ziffern, Komma, + − × ÷, %, ± (Vorzeichen), CE (Eingabe löschen), C (alles löschen), ⌫ und =.
- **Wissenschaftlich** zusätzlich: Klammern, x², xʸ, √x, ʸ√x, 1/x, n!, |x|, sin/cos/tan, log, ln, π, e, EE (× 10ⁿ), Ans (letztes Ergebnis) und DEG/RAD (Grad/Bogenmaß). Über **2nd**: x³, ∛x, sin⁻¹/cos⁻¹/tan⁻¹, 10ˣ und eˣ.
- Gerechnet wird mit **Punkt vor Strich**. Grundrechenarten rechnen exakt mit Dezimalzahlen, daher ergibt 0,1 + 0,2 genau 0,3. Angezeigt werden höchstens 12 gültige Stellen.
- **Prozent** wie am Taschenrechner: 200 + 10 % = 220, 200 − 10 % = 180, 200 × 10 % = 20.
- **Zeitwerte:** Mit dem Doppelpunkt lassen sich Stunden:Minuten eingeben, z. B. `7:48 × 5` = 39. Darunter steht zusätzlich „≙ 39:00 Std“.
- Anzeige mit Rechenweg (z. B. „12 × 3 =“) und Ergebnis, verständliche Fehlermeldungen (z. B. „Division durch 0 ist nicht möglich.“).
- **„→ In … übernehmen“** (bei Zeitrechner, Arbeitszeit und Wochenstunden): setzt das Ergebnis ins Feld „Wert“, „Stunden“ bzw. „Wochenarbeitszeit“ und rechnet neu. Im Modus Stunden,Minuten wird es als `4:15` übernommen (auf Minuten gerundet), sonst als Dezimalzahl mit Komma.
- **„↓ Feldwert holen“** lädt den aktuellen Wert des Feldes als Startwert in den Rechner.
- **Tastatur:** Ziffern, `,` bzw. `.`, `+ - * / ^ ( ) % : !`, Enter oder `=` (rechnen), Rücktaste (⌫), Entf (CE), Esc (schließen). Im Tastenfeld wechselt man mit den Pfeiltasten.
- Der Modus (Einfach/Wissenschaftlich) und DEG/RAD werden im Browser gespeichert. Der Rechner erscheint nicht im Druck bzw. PDF.

### Kalender

Der Knopf **„📅 Kalender“** steht oben rechts neben der Uhr (am Handy nur das Symbol). Er öffnet eine Monatsansicht: am PC als Fenster in der Mitte, am Handy als Leiste von unten. Schließen mit **×**, **Esc** oder einem Tipp außerhalb.

- **Monatsansicht** mit Kalenderwochen (ISO 8601), Wochenbeginn Montag. Monat und Jahr über ‹ › oder die Auswahllisten (1900–2100), Knopf **„Heute“**. Der heutige Tag ist umrandet. Ein Tipp bzw. Klick auf einen Tag zeigt darunter, was an diesem Tag ist.
- **Arten** mit eigener Markierung und Legende, einzeln ein- und ausschaltbar (wird im Browser gespeichert):
  - **Gesetzliche Feiertage** für Deutschland (16 Länder), Österreich (9 Bundesländer) und die Schweiz (26 Kantone), berechnet ab 1990 mit Änderungen wie Buß- und Bettag (bis 1994 bundesweit), Reformationstag (Norddeutschland ab 2018), Frauentag (Berlin ab 2019, Mecklenburg-Vorpommern ab 2023) und Weltkindertag (Thüringen ab 2019). Feiertage, die nur in Teilen eines Landes gelten (z. B. Fronleichnam in Teilen von Sachsen und Thüringen, Mariä Himmelfahrt in Bayern, Augsburger Friedensfest), sind als **„nur teilweise“** markiert. In Österreich erscheinen die Landespatrone (z. B. Leopold in Wien) als **„Landesfeiertag, schulfrei“**.
  - **Einmalige Feiertage** mit Quelle: Reformationstag 31.10.2017 (bundesweit) sowie in Berlin 08.05.2020, 08.05.2025 und 17.06.2028.
  - **Schulferien** je Bundesland bzw. Kanton (Deutschland ab 2012, Österreich ab 2017, Schweiz ab 2020, jeweils so weit Daten vorliegen; vorläufige Termine sind gekennzeichnet). In einigen Kantonen sowie in Mecklenburg-Vorpommern und Schleswig-Holstein lässt sich die Schulart bzw. das Gebiet wählen.
  - **Besondere Tage** (keine freien Tage): Valentinstag, Weiberfastnacht, Rosenmontag, Aschermittwoch, Zeitumstellung, Muttertag, Vatertag, Halloween, 1.–4. Advent, Nikolaus, Heiligabend, Silvester.
- **Region:** ohne Standortabfrage und ohne Internet. Die Vorauswahl kommt aus der Zeitzone des Geräts (z. B. `Europe/Berlin` → Deutschland); Bundesland bzw. Kanton wählt man einmal unter „Region & Anzeige“. Ohne passende Region erscheinen nur die besonderen Tage.
- **Tastatur:** Pfeiltasten (Tag/Woche), Bild↑/Bild↓ (Monat, mit Umschalt: Jahr), Pos1/Ende (Wochenanfang/-ende), Esc (schließen).
- Angaben ohne Gewähr – Feiertage in der Schweiz und teilweise geltende Feiertage können je nach Gemeinde abweichen. Der Kalender erscheint nicht im Druck bzw. PDF.

#### Eigene Einträge

- **Anlegen** über „+ Eintrag“ oben im Kalender oder „+ Eintrag an diesem Tag“ unter dem gewählten Tag: Titel, ein Tag oder Zeitraum, ganztägig oder mit Uhrzeit (von–bis), Notiz und eine von 6 Kategorien (Standard, Arbeit, Privat, Geburtstag, Urlaub, Wichtig). Bearbeiten (✎) und Löschen (🗑) direkt beim Tag.
- **Wiederholung:** keine, täglich, wöchentlich, monatlich oder jährlich, wahlweise „alle N“ (z. B. alle 2 Wochen) und mit Enddatum. Monatlich am 31. fällt in kürzeren Monaten aus, jährlich am 29.02. erscheint nur in Schaltjahren (wie in RFC 5545). Bei Serien lässt sich ein einzelner Termin löschen. Bei Geburtstagen steht das Alter dabei, z. B. „(36)“.
- **Eigene Einträge** sind eine eigene Art im Kalender (● in der Farbe der Kategorie) und lassen sich wie die anderen Arten ein- und ausschalten.
- **Sicherung:** „Exportieren (.ics)“ speichert alle eigenen Einträge als iCalendar-Datei (RFC 5545) – lesbar z. B. in Outlook, Google Kalender und Apple Kalender. Termine mit Uhrzeit werden mit Zeitzone (TZID und VTIMEZONE) gespeichert, ganztägige Termine als Datum. „Importieren (.ics)“ liest solche Dateien ein; Termine mit derselben UID werden aktualisiert, wenn die importierte Fassung neuer ist, sonst als doppelt übersprungen. Nicht unterstützte Wiederholungsregeln werden als Einzeltermin übernommen; am Ende steht ein Bericht.
- **„Alle löschen …“** fragt vorher nach und lässt sich bis zum Schließen rückgängig machen.

> **Wichtig – Einträge werden nur lokal gespeichert:** Eigene Einträge liegen nur im Speicher dieses Browsers auf diesem Gerät – nichts wird hochgeladen. Sie sind **getrennt je Browser, je Adresse und je Programm**: Die Datei per Doppelklick, die Webseite bzw. installierte App und die Exe haben jeweils eigene Einträge. Beim Löschen des Browserverlaufs bzw. der Website-Daten gehen sie verloren. **Bitte regelmäßig exportieren** – der Kalender zeigt „Letzte Sicherung: …“ und erinnert nach 30 Tagen ohne Export, wenn sich etwas geändert hat.
>
> **iPhone/iPad:** Safari kann Website-Daten löschen, wenn die Seite 7 Tage nicht geöffnet wurde. Den Zeitrechner daher **als App auf dem Home-Bildschirm nutzen** (Teilen ⬆️ → „Zum Home-Bildschirm“) und regelmäßig exportieren. Am Mac in Safari gilt Entsprechendes (Ablage → „Zum Dock hinzufügen“).

### Als App installieren

Die Online-Version unter https://schelter87.github.io/Zeitrechner/ lässt sich als App installieren. Sie bekommt dann ein eigenes Fenster und ein Symbol im Startmenü bzw. auf dem Startbildschirm und funktioniert nach dem ersten Aufruf auch **ohne Internetverbindung**.

**Microsoft Edge (Windows):**
1. Die Seite öffnen.
2. In der Adressleiste auf das App-Symbol **„App verfügbar – Zeitrechner installieren“** klicken. Alternativ: Menü **„…“** → **„Apps“** → **„Zeitrechner installieren“**.
3. Mit **„Installieren“** bestätigen.

**Google Chrome (Windows, macOS, Linux):**
1. Die Seite öffnen.
2. Rechts in der Adressleiste auf das Installationssymbol (Bildschirm mit Pfeil) klicken. Alternativ: Menü **„⋮“** → **„Streamen, speichern und teilen“** → **„Seite als App installieren …“**.
3. Mit **„Installieren“** bestätigen.

**Handy:**
- **Android (Chrome):** Menü **„⋮“** → **„Zum Startbildschirm hinzufügen“** bzw. **„App installieren“** → **„Installieren“**.
- **iPhone/iPad (Safari):** Teilen-Symbol (Quadrat mit Pfeil) → **„Zum Home-Bildschirm“** → **„Hinzufügen“**.

**Deinstallieren:** In Edge/Chrome in der geöffneten App über das Menü **„…“** → **„Deinstallieren“**, auf dem Handy wie jede andere App.

**Updates** werden automatisch geladen, sobald das Gerät online ist. Die neue Version ist ab dem nächsten Öffnen der App aktiv.

Hinweis: Die Installation und der Offline-Speicher funktionieren nur, wenn die Seite über `https://` (oder lokal über `http://localhost`) aufgerufen wird. Beim direkten Öffnen der HTML-Datei per Doppelklick (`file://`) läuft das Programm ganz normal, aber ohne App-Funktionen.

### Windows-Programm (.exe)

Zusätzlich gibt es eine Desktop-Version als **portable .exe** für Windows. Sie muss nicht installiert werden: Datei herunterladen, doppelklicken, fertig. Sie läuft komplett offline in einem eigenen Fenster. Links zu externen Seiten (z. B. GitHub) öffnen sich im normalen Browser. Für ein PDF-Protokoll im Druckdialog **„Microsoft Print to PDF“** wählen.

Ab Version **1.4.0** zusätzlich:
- **Automatische Sicherung** der eigenen Kalendereinträge bei jeder Änderung als `.ics` nach `Dokumente\Zeitrechner\Sicherung\zeitrechner-eintraege.ics` (der vorige Stand bleibt als `zeitrechner-eintraege-vorher.ics`). Hauptablage bleibt der Speicher im Programm; sind dort keine Einträge, bietet der Kalender **„Wiederherstellen“** aus der Sicherung an. **„📂 Ordner öffnen“** zeigt den Ordner im Explorer.
- **„Speichern unter“** für Excel, CSV und .ics startet in `Dokumente\Zeitrechner`.
- **Zoom** mit Strg+Plus / Strg+Minus / Strg+0 und Strg+Mausrad, die Stufe wird gemerkt.
- Seite **„Über“** und **💬 Feedback** (öffnet GitHub im Standardbrowser); unten steht „Windows-Programm <Version> · Web v…“.

Ab Version **1.5.0** zusätzlich:
- **Kalender-Fenster:** „📅 Kalender-Seite“ öffnet die Kalender-Seite in einem eigenen Fenster; Größe, Position und „maximiert“ werden gemerkt (liegt die Position auf keinem vorhandenen Bildschirm mehr, öffnet es mittig). „← Zeitrechner“ schließt das Kalender-Fenster und holt das Hauptfenster unverändert nach vorn. Einträge, Region und Arten werden zwischen beiden Fenstern abgeglichen. Das Programm endet mit dem letzten Fenster.
- **Zoom** gemeinsam für alle Fenster, auch unter „🎨 Anzeige“ einstellbar (dieselbe Einstellung wie Strg+Plus/Minus).
- Alle Neuerungen der Webseite bis Web v28, u. a. die Anzeige-Einstellungen mit den Schriften aus `fonts/` und „⛶ Groß“ im Kalender.

**SmartScreen-Warnung:** Da die .exe nicht digital signiert ist, zeigt Windows beim ersten Start eventuell **„Der Computer wurde durch Windows geschützt“** an. Dann auf **„Weitere Informationen“** → **„Trotzdem ausführen“** klicken. Das ist bei unsignierten Programmen normal. Führe nur eine .exe aus, die du aus einer vertrauenswürdigen Quelle hast oder selbst gebaut hast.

**Selbst bauen** (benötigt [Node.js](https://nodejs.org/)):

```
cd desktop
npm install
npm start        # App zum Testen starten
npm run dist     # portable .exe bauen
```

Die fertige Datei liegt danach unter `desktop/dist/Zeitrechner-<Version>-portable.exe`. Die HTML-Dateien und Icons werden beim Starten bzw. Bauen automatisch aus dem Hauptordner übernommen; sie werden also nur dort gepflegt.

### Hinweise

- Ein **Monat** wird als 1/12 Jahr gerechnet und hängt damit von der gewählten Jahreslänge ab.
- Das Protokoll wird **nicht dauerhaft gespeichert**. Beim Schließen oder Neuladen der Seite geht es verloren. Speichere es deshalb vorher als PDF.
- Unterstützt werden alle aktuellen Browser, z. B. Edge, Chrome und Firefox.

### Fehler melden und Feedback

Über den Knopf **💬 Feedback** oben im Zeitrechner, im Time Converter, auf der Kalender-Seite und auf der Seite „Über“: Art wählen (Fehler, Idee, Barrierefreiheit, Frage oder Lob), Titel und Beschreibung eingeben und dann **„Auf GitHub öffnen“** (öffnet das passende Formular mit vorausgefüllten Feldern) oder **„Text kopieren“**. Es wird nichts automatisch gesendet. Technische Infos (Web-Version, Seite, Browser/Gerät, Fenstergröße, Farbmodus) kommen nur dazu, wenn das Häkchen gesetzt ist – nie Eingaben, Protokollwerte, Kalendereinträge oder die Region.

Alternativ direkt über die [Issues](https://github.com/schelter87/Zeitrechner/issues/new/choose). Dafür ist ein (kostenloses) GitHub-Konto nötig. Issues sind öffentlich sichtbar – bitte keine persönlichen Daten hineinschreiben.

### Lizenz / License

Dieses Projekt steht unter der [MIT-Lizenz](LICENSE).<br>
This project is licensed under the [MIT License](LICENSE).

**Ausnahme – Schriften:** Die Dateien in `fonts/` (Atkinson Hyperlegible, Lexend, OpenDyslexic) stehen **nicht** unter der MIT-Lizenz, sondern unter der SIL Open Font License 1.1. Copyright-Hinweise und Lizenztexte: siehe die Lizenzdateien `fonts/LICENSE-*.txt` (unverändert).<br>
**Exception – fonts:** the files in `fonts/` (Atkinson Hyperlegible, Lexend, OpenDyslexic) are **not** covered by the MIT License but by the SIL Open Font License 1.1. Copyright notices and licence texts: see the licence files `fonts/LICENSE-*.txt` (unchanged).

**Ausnahme – Schulferien-Daten:** Die Datei `caldata.js` steht **nicht** unter der MIT-Lizenz. Er stammt von [OpenHolidays](https://www.openholidaysapi.org/) ([Daten auf GitHub](https://github.com/openpotato/openholidaysapi.data)) und steht unter der [Open Database License (ODbL) 1.0](https://opendatacommons.org/licenses/odbl/1-0/). Er wurde aufbereitet (nur Schulferien, kompakt kodiert); der Datenstand steht im Kommentar am Anfang der Datei. Die Feiertagsregeln selbst werden im Code berechnet und mit OpenHolidays abgeglichen.<br>
**Exception – school holiday data:** the file `caldata.js` is **not** covered by the MIT License. It comes from [OpenHolidays](https://www.openholidaysapi.org/) ([data on GitHub](https://github.com/openpotato/openholidaysapi.data)) and is licensed under the [Open Database License (ODbL) 1.0](https://opendatacommons.org/licenses/odbl/1-0/). It has been processed (school holidays only, compactly encoded); the data date is noted in the comment at the top of the file. The public holiday rules themselves are calculated in the code and checked against OpenHolidays.

**Schulferien aktualisieren / Updating school holidays:**
1. `git clone --depth 1 -b develop https://github.com/openpotato/openholidaysapi.data`
2. `node tools/build-calendar.mjs <pfad>/openholidaysapi.data/src` – schreibt `caldata.js` neu / rewrites `caldata.js`
3. `node tools/build-calendar.mjs <pfad>/openholidaysapi.data/src --check` – vergleicht die Feiertagsregeln mit OpenHolidays 2020–2030 / compares the holiday rules with OpenHolidays 2020–2030
4. `VERSION` in `sw.js` und „Web v…“ hochzählen / increase `VERSION` in `sw.js` and “Web v…”

---

## English

A simple time unit converter in a single HTML file. Enter a value in one unit of time and it is instantly converted into all other units. Results can be collected in a report and saved as a PDF or printed.

The program runs entirely offline in your browser. No installation required.

### Features

- Conversion between **milliseconds, seconds, minutes, hours, days, weeks, months, years, decades and centuries**
- Results update as you type
- Human-readable breakdown, e.g. “1 year, 5 days, 3 hours”
- Configurable year length:
  - 365.25 days (average incl. leap years, default)
  - 365 days
  - 365.2425 days (Gregorian calendar)
- Configurable number of decimal places (0 to 10)
- **Working time / flextime** section: converts between decimal hours and hours:minutes, including negative hours (undertime)
- **Weekly hours → monthly hours** using the factor 13/3
- **Social security days** section following German rules (§ 1 BVV), including unpaid absences
- **Calculator** (“🧮 Calculator” next to the headings), switchable between “Basic” and “Scientific”, with time values such as `7:48` and transfer of the result into the matching field
- **Calendar** (“📅 Calendar” next to the clock): month view with calendar weeks, public holidays (Germany, Austria, Switzerland per state or canton), one-off holidays, school holidays and special days plus **entries of your own** (with repetition, export/import as .ics)
- Timestamped report for any number of calculations
- PDF export / printing of the report
- **Dark mode**: switch at the top of every page with “Auto” (follows the system setting), “Light” and “Dark”. The choice is saved in the browser and applies to all pages. The PDF report and printouts always stay light.
- **Display settings** (“🎨 Display” button next to the colour mode): 8 colour schemes including high contrast, custom colours with colour picker and WCAG 2.2 contrast check, fonts (including Atkinson Hyperlegible, Lexend, OpenDyslexic), font size 80–200 %, line, letter and word spacing, borders, zoom 50–300 %, large click targets, animations off. Applies to all pages; print, PDF, Excel and CSV always stay standard. Fonts are stored locally in `fonts/`; there are no requests to third-party servers.
- **About page** (`about.html`, link “ℹ️ About” at the top): FAQ, detailed documentation, privacy (all stored data and how to delete it), licences and sources – searchable and available in German, plain German (“Einfache Sprache”) or English (`about.html?lang=de`, `?lang=de-einfach`, `?lang=en`).

### Usage

1. Double-click `TimeConverter.html`. It opens in your default browser. The German version is `Zeitrechner.html`.
2. Enter a **value**. Decimals can use a point or a comma, e.g. `12.5` or `12,5`.
3. Select the **unit** of the value you entered.
4. The table immediately shows all converted values. The source unit is highlighted.
5. Click **“+ Add to report”** or press **Enter** to add the current calculation to the report.
6. Click **“📄 Create PDF report / Print”** to open the print dialog:
   - To save a PDF, choose **“Save as PDF”** or **“Microsoft Print to PDF”** as the destination.
   - To print on paper, choose a printer.

   Only the report is printed, with its creation date and without input fields or buttons.

7. **“Clear report”** removes all entries.

### Working Time / Flextime

This section converts hour values between the two notations commonly used in time tracking and flextime accounts.

1. Enter an **hour value**. Negative values such as `-1.5` mean undertime.
2. Use the switch to set how input with a decimal separator is read:
   - **Decimal hours:** `4.25` = 4 h 15 min
   - **Hours.minutes:** `4.15` = 4 h 15 min. Minutes must have two digits (`4.05`, `4.50`) and be at most 59. With 60 or more minutes (e.g. `4.75`), an error message is shown.
3. Input with a **colon** such as `4:15` or `-1:30` is always read as hours:minutes, whichever option is selected. This lets you convert `4:15` directly into `4.25`. **Tip:** when in doubt, use the colon to avoid any mix-up.
4. Directly below the input field, the page shows **how your input was understood**, e.g. “Read as: 4 h 9 min (decimal hours)”.
   - If the other notation gives a different value, a link such as **“Did you mean 4 h 15 min?”** appears next to it. Clicking it switches to the other mode.
   - The link also appears when the input is invalid in the current mode, e.g. `4.75` in hours.minutes mode.
5. The result is shown in both notations at once, e.g. **“4:15 h”** and **“4.25 decimal hours”**, plus whether it is overtime, undertime or balanced.
6. Click **“+ Add to report”** or press **Enter** to add the result to the report.

Decimal values that do not make whole minutes (e.g. `4.33`) are rounded to whole minutes in the hours:minutes display. A note says so when this happens.

Decimal hours are often used on payslips and in time accounts. The status line below the result points this out as well.

#### Extra Values

Below the two large result boxes there are three smaller extra values. On a phone, they are stacked. Undertime is shown in red here as well. When you click **“+ Add to report”**, they are added to the report and therefore to the PDF.

- **Total minutes:** the hour value in minutes, e.g. 4:15 h = `255`.
- **Working days:** how many working days the value makes, based on the **target time per day**. The target time is set in the small input field below it; the default is `8:00`. It can be entered as hours:minutes (`7:48`) or as decimal hours (`7.8`); both mean 7 h 48 min. The target time is saved in the browser and applies to both language versions.
- **Industrial minutes** (orange border, labelled “Special case”): here an hour is divided into **100 instead of 60 minutes**, e.g. 4:15 h = `425` industrial minutes. This is essentially a decimal hour value times 100. Industrial minutes are only used in certain fields, e.g. manufacturing, piecework and time studies following the German **REFA** method. They are not meant for regular time accounts or payslips.

#### Weekly Hours → Monthly Hours

At the bottom of the working time section, contractual weekly hours can be converted into average monthly hours. Enter e.g. `40`, `38.5` or `38:30`. The factor is **13/3** (13 weeks = 3 months), e.g. 40 h/week = `173.33` or `173:20` h/month. Depending on the collective agreement or payroll software, a factor of 4.35 is sometimes used instead.

### Social Security Days

1. Enter the **employment period** (from–to).
2. Optionally add **unpaid absences** (e.g. sickness benefit, unpaid leave) with **“+ Add absence”**. **“Remove”** deletes an absence again.
3. For each month, the table shows the calendar days, the social security days and whether it is a full or partial month, plus the total.
4. Click **“+ Add to report”** to add the result to the report.

Rule (German Contribution Procedure Ordinance, § 1 BVV): a calendar month that is fully insured and contains no absence counts as **30 social security days**, including February and months with 31 days. Any other month counts the actual insured calendar days. Absences outside the period are ignored; overlaps are only counted once. Example: Aug 15 – Dec 31, 2026 = 17 + 30 + 30 + 30 + 30 = **137 days**.

Simplified calculation, no guarantee – not legal or payroll advice.

### Calculator

The **“🧮 Calculator”** button sits next to the headings “Time Converter”, “Working Time / Flextime”, “Weekly hours → monthly hours”, “Social security days” and “Report” (on phones only the icon). All buttons open the same calculator: a centred window on PCs, a bottom sheet on phones. Close it with **×**, **Esc** or a tap outside.

- **Basic:** digits, decimal point, + − × ÷, %, ± (sign), CE (clear entry), C (clear all), ⌫ and =.
- **Scientific** adds: parentheses, x², xʸ, √x, ʸ√x, 1/x, n!, |x|, sin/cos/tan, log, ln, π, e, EE (× 10ⁿ), Ans (last result) and DEG/RAD (degrees/radians). Via **2nd**: x³, ∛x, sin⁻¹/cos⁻¹/tan⁻¹, 10ˣ and eˣ.
- Multiplication and division come **before addition and subtraction**. Basic arithmetic uses exact decimals, so 0.1 + 0.2 is exactly 0.3. At most 12 significant digits are shown.
- **Percent** as on a pocket calculator: 200 + 10 % = 220, 200 − 10 % = 180, 200 × 10 % = 20.
- **Time values:** a colon enters hours:minutes, e.g. `7:48 × 5` = 39, shown with “≙ 39:00 h” below.
- The display shows the calculation (e.g. “12 × 3 =”) and the result; errors are explained (e.g. “Division by 0 is not possible.”).
- **“→ Use in …”** (for Time Converter, Working Time and Weekly hours): puts the result into the “Value”, “Hours” or “Weekly working hours” field and recalculates. In hours.minutes mode it is entered as `4:15` (rounded to minutes), otherwise as a decimal number.
- **“↓ Get field value”** loads the field’s current value into the calculator as a starting value.
- **Keyboard:** digits, `.` or `,`, `+ - * / ^ ( ) % : !`, Enter or `=` (calculate), Backspace (⌫), Delete (CE), Esc (close). Arrow keys move within the keypad.
- The mode (basic/scientific) and DEG/RAD are saved in the browser. The calculator never appears in printouts or PDFs.

### Calendar

The **“📅 Calendar”** button sits at the top right next to the clock (on phones only the icon). It opens a month view: a centred window on PCs, a bottom sheet on phones. Close it with **×**, **Esc** or a tap outside.

- **Month view** with calendar weeks (ISO 8601), weeks start on Monday. Change month and year with ‹ › or the drop-down lists (1900–2100), **“Today”** button. Today is outlined. Tapping or clicking a day shows below what is on that day.
- **Kinds** with their own marking and legend, each can be switched on or off (saved in the browser):
  - **Public holidays** for Germany (16 states), Austria (9 states) and Switzerland (26 cantons), calculated from 1990 including changes such as the Day of Repentance and Prayer (nationwide until 1994), Reformation Day (northern Germany from 2018), International Women’s Day (Berlin from 2019, Mecklenburg-Western Pomerania from 2023) and World Children’s Day (Thuringia from 2019). Holidays that only apply in parts of a state (e.g. Corpus Christi in parts of Saxony and Thuringia, Assumption Day in Bavaria, Augsburg Peace Festival) are marked **“only in parts”**. In Austria the patron saints of the states (e.g. St Leopold in Vienna) appear as **“state holiday, no school”**.
  - **One-off holidays** with source: Reformation Day 31 Oct 2017 (nationwide) and in Berlin 8 May 2020, 8 May 2025 and 17 June 2028.
  - **School holidays** per state or canton (Germany from 2012, Austria from 2017, Switzerland from 2020, as far as data is available; provisional dates are marked). In some cantons and in Mecklenburg-Western Pomerania and Schleswig-Holstein the school type or area can be chosen.
  - **Special days** (not days off): Valentine’s Day, Women’s Carnival Day, Rose Monday, Ash Wednesday, clock changes, Mother’s Day, Father’s Day, Halloween, 1st–4th Sunday of Advent, St Nicholas’ Day, Christmas Eve, New Year’s Eve.
- **Region:** no location request and no internet. The preselection comes from the device time zone (e.g. `Europe/Berlin` → Germany); choose the state or canton once under “Region & display”. Without a matching region only special days are shown.
- **Keyboard:** arrow keys (day/week), Page Up/Page Down (month, with Shift: year), Home/End (start/end of week), Esc (close).
- No guarantee – holidays in Switzerland and holidays that only apply in parts may differ between municipalities. The calendar never appears in printouts or PDFs.

#### Entries of Your Own

- **Add** entries via “+ Entry” at the top of the calendar or “+ Entry on this day” below the selected day: title, a single day or a period, all day or with a time (from–to), a note and one of 6 categories (Standard, Work, Private, Birthday, Vacation, Important). Edit (✎) and delete (🗑) right at the day.
- **Repeat:** none, daily, weekly, monthly or yearly, optionally “every N” (e.g. every 2 weeks) and with an end date. Monthly on the 31st is skipped in shorter months, yearly on 29 Feb only appears in leap years (as in RFC 5545). For a series, a single occurrence can be deleted. Birthdays show the age, e.g. “(36)”.
- **Own entries** are a kind of their own in the calendar (● in the category colour) and can be switched on and off like the other kinds.
- **Backup:** “Export (.ics)” saves all own entries as an iCalendar file (RFC 5545) – readable e.g. in Outlook, Google Calendar and Apple Calendar. Entries with a time are saved with their time zone (TZID and VTIMEZONE), all-day entries as dates. “Import (.ics)” reads such files; entries with the same UID are updated if the imported version is newer, otherwise skipped as duplicates. Unsupported repeat rules are taken over as single entries; a report is shown at the end.
- **“Delete all …”** asks first and can be undone until the calendar is closed.

> **Important – entries are only stored locally:** your own entries are only kept in this browser’s storage on this device – nothing is uploaded. They are **separate per browser, per address and per program**: the file opened by double-click, the website or installed app and the exe each have their own entries. Clearing the browsing history or site data deletes them. **Please export regularly** – the calendar shows “Last backup: …” and reminds you after 30 days without an export if something has changed.
>
> **iPhone/iPad:** Safari may delete website data if the page has not been opened for 7 days. So **use the Time Converter as an app on the Home Screen** (Share ⬆️ → “Add to Home Screen”) and export regularly. The same applies to Safari on a Mac (File → “Add to Dock”).

### Install as an App

The online version at https://schelter87.github.io/Zeitrechner/ can be installed as an app. It then gets its own window and an icon in the Start menu or on the home screen, and it works **without an internet connection** after the first visit.

**Microsoft Edge (Windows):**
1. Open the page.
2. Click the app icon **“App available – Install Zeitrechner”** in the address bar. Alternatively: menu **“…”** → **“Apps”** → **“Install Zeitrechner”**.
3. Confirm with **“Install”**.

**Google Chrome (Windows, macOS, Linux):**
1. Open the page.
2. Click the install icon (screen with arrow) on the right of the address bar. Alternatively: menu **“⋮”** → **“Cast, save and share”** → **“Install page as app…”**.
3. Confirm with **“Install”**.

**Phone:**
- **Android (Chrome):** menu **“⋮”** → **“Add to Home screen”** or **“Install app”** → **“Install”**.
- **iPhone/iPad (Safari):** Share icon (square with arrow) → **“Add to Home Screen”** → **“Add”**.

**Uninstall:** in Edge/Chrome, open the app and use the menu **“…”** → **“Uninstall”**; on a phone, remove it like any other app.

**Updates** are downloaded automatically whenever the device is online. The new version becomes active the next time you open the app.

Note: installation and offline storage only work when the page is served over `https://` (or locally via `http://localhost`). When you open the HTML file directly by double-clicking it (`file://`), the program works normally, but without the app features.

### Windows Program (.exe)

There is also a desktop version as a **portable .exe** for Windows. No installation needed: download the file, double-click it, done. It runs completely offline in its own window. Links to external sites (e.g. GitHub) open in your normal browser. To get a PDF report, choose **“Microsoft Print to PDF”** in the print dialog.

New in version **1.4.0**:
- **Automatic backup** of your own calendar entries after every change as `.ics` to `Documents\Zeitrechner\Sicherung\zeitrechner-eintraege.ics` (the previous state is kept as `zeitrechner-eintraege-vorher.ics`). The program's own storage remains the main store; if it has no entries, the calendar offers **“Restore”** from the backup. **“📂 Open folder”** shows the folder in Explorer.
- **“Save as”** for Excel, CSV and .ics starts in `Documents\Zeitrechner`.
- **Zoom** with Ctrl+Plus / Ctrl+Minus / Ctrl+0 and Ctrl+mouse wheel; the level is remembered.
- The **“About”** page and **💬 Feedback** (opens GitHub in your default browser); the bottom of the page shows “Windows program <version> · Web v…”.

New in version **1.5.0**:
- **Calendar window:** “📅 Calendar page” opens the calendar page in a window of its own; size, position and “maximized” are remembered (if the position is no longer on any screen, it opens centred). “← Time Converter” closes the calendar window and brings the main window to the front unchanged. Entries, region and kinds are kept in step between both windows. The program ends with the last window.
- **Zoom** shared by all windows, also adjustable under “🎨 Display” (the same setting as Ctrl+Plus/Minus).
- Everything new on the website up to Web v28, including the display settings with the fonts from `fonts/` and “⛶ Large” in the calendar.

**SmartScreen warning:** Because the .exe is not digitally signed, Windows may show **“Windows protected your PC”** on first launch. Click **“More info”** → **“Run anyway”**. This is normal for unsigned programs. Only run an .exe that you got from a trusted source or built yourself.

**Build it yourself** (requires [Node.js](https://nodejs.org/)):

```
cd desktop
npm install
npm start        # start the app for testing
npm run dist     # build the portable .exe
```

The finished file is then located at `desktop/dist/Zeitrechner-<version>-portable.exe`. The HTML files and icons are copied automatically from the main folder when starting or building, so they only need to be maintained there.

### Notes

- A **month** is calculated as 1/12 of a year, so it depends on the selected year length.
- The report is **not saved permanently**. It is lost when the page is closed or reloaded, so save it as a PDF first.
- Works in all current browsers, e.g. Edge, Chrome and Firefox.

### Reporting bugs and feedback

Use the **💬 Feedback** button at the top of the Time Converter, the Zeitrechner, the calendar page and the “About” page: choose the type (bug, idea, accessibility, question or praise), enter a title and description, then click **“Open on GitHub”** (opens the matching form with the fields pre-filled) or **“Copy text”**. Nothing is sent automatically. Technical info (web version, page, browser/device, window size, theme) is only added if you tick the box – never your inputs, report values, calendar entries or region.

Alternatively, go directly to the [issues](https://github.com/schelter87/Zeitrechner/issues/new/choose). You need a (free) GitHub account. Issues are publicly visible – please do not include personal data.

### License

This project is licensed under the [MIT License](LICENSE). The school holiday data in the calendar comes from [OpenHolidays](https://www.openholidaysapi.org/) under the [ODbL](https://opendatacommons.org/licenses/odbl/1-0/) – see “Lizenz / License” above. The fonts in `fonts/` are under the SIL Open Font License 1.1 (see the licence files there).
