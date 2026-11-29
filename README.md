# Zeitrechner

Ein einfacher Zeitumrechner als einzelne HTML-Datei. Du gibst einen Wert in einer Zeiteinheit ein, und das Programm rechnet ihn sofort in alle anderen Einheiten um. Die Ergebnisse lassen sich in einem Protokoll sammeln und als PDF speichern oder ausdrucken.

Das Programm läuft komplett offline im Browser. Es muss nichts installiert werden.

## Funktionen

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

## Benutzung

1. `Zeitrechner.html` per Doppelklick öffnen. Sie öffnet sich im Standardbrowser.
2. Einen **Wert** eingeben. Dezimalzahlen dürfen ein Komma oder einen Punkt haben, z. B. `12,5`.
3. Die **Einheit** des eingegebenen Werts auswählen.
4. Die Tabelle zeigt sofort alle umgerechneten Werte. Die Ausgangseinheit ist farbig hervorgehoben.
5. Mit **„+ Ins Protokoll“** oder der **Enter**-Taste die aktuelle Berechnung ins Protokoll übernehmen.
6. Mit **„📄 PDF-Protokoll erstellen / Drucken“** den Druckdialog öffnen:
   - Zum Speichern als PDF das Ziel **„Als PDF speichern“** bzw. **„Microsoft Print to PDF“** wählen.
   - Zum Ausdrucken einen Drucker wählen.

   Gedruckt wird nur das Protokoll mit Erstellungsdatum, ohne Eingabefelder und Schaltflächen.

7. **„Protokoll leeren“** löscht alle Einträge.

## Hinweise

- Ein **Monat** wird als 1/12 Jahr gerechnet und hängt damit von der gewählten Jahreslänge ab.
- Das Protokoll wird **nicht dauerhaft gespeichert**. Beim Schließen oder Neuladen der Seite geht es verloren. Speichere es deshalb vorher als PDF.
- Unterstützt werden alle aktuellen Browser, z. B. Edge, Chrome und Firefox.

## Dateien

| Datei             | Beschreibung                                       |
|-------------------|----------------------------------------------------|
| `Zeitrechner.html`| Das komplette Programm (HTML, CSS und JavaScript) |
| `README.md`       | Diese Beschreibung                                 |
