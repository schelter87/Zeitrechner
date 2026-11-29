# Zeitrechner / Time Converter

🇩🇪 [Deutsch](#deutsch) · 🇬🇧 [English](#english)

Dieses Repository enthält das Programm in zwei Sprachen, jeweils als eigenständige Datei:
This repository contains the program in two languages, each as a standalone file:

| Datei / File         | Sprache / Language |
|----------------------|--------------------|
| `Zeitrechner.html`   | Deutsch            |
| `TimeConverter.html` | English            |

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
- Protokoll mit Zeitstempel für beliebig viele Berechnungen
- PDF-Export bzw. Druck des Protokolls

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

### Hinweise

- Ein **Monat** wird als 1/12 Jahr gerechnet und hängt damit von der gewählten Jahreslänge ab.
- Das Protokoll wird **nicht dauerhaft gespeichert**. Beim Schließen oder Neuladen der Seite geht es verloren. Speichere es deshalb vorher als PDF.
- Unterstützt werden alle aktuellen Browser, z. B. Edge, Chrome und Firefox.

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
- Timestamped report for any number of calculations
- PDF export / printing of the report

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

### Notes

- A **month** is calculated as 1/12 of a year, so it depends on the selected year length.
- The report is **not saved permanently**. It is lost when the page is closed or reloaded, so save it as a PDF first.
- Works in all current browsers, e.g. Edge, Chrome and Firefox.
