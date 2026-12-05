/*
 * Kalender des Zeitrechners: Monatsansicht mit Feiertagen, Schulferien, besonderen Tagen und eigenen Einträgen.
 * Gemeinsam für Zeitrechner.html (Deutsch) und TimeConverter.html (Englisch); die Sprache kommt aus <html lang>.
 * Die Schulferien-Daten stehen in caldata.js (ODbL) und müssen vor dieser Datei geladen werden.
 * Lizenz: MIT (siehe LICENSE).
 */
(function () {
  'use strict';
  var STRS = {
    de: {
        li: 0, locale: 'de-DE',
        title: 'Kalender', settings: 'Region & Anzeige', close: 'Kalender schließen', closeTitle: 'Schließen (Esc)',
        country: 'Land', noRegion: 'Keine Region', choose: '– bitte wählen –', variant: 'Schulart / Gebiet:', variantGeneral: 'Allgemein',
        subLabel: { DE: 'Bundesland:', AT: 'Bundesland:', CH: 'Kanton:' },
        show: 'Anzeigen', kind: { hol: 'Gesetzliche Feiertage', once: 'Einmalige Feiertage', school: 'Schulferien', spec: 'Besondere Tage', own: 'Eigene Einträge' },
        prev: 'Vorheriger Monat', next: 'Nächster Monat', month: 'Monat', year: 'Jahr', today: 'Heute', todayWord: 'heute',
        week: 'KW', weekLong: 'Kalenderwoche (ISO 8601)', legend: 'Legende',
        legendHol: 'Feiertag', legendPart: 'nur teilweise', legendState: 'Landesfeiertag, schulfrei', legendOnce: 'einmalig', legendSchool: 'Schulferien', legendSpec: 'Besonderer Tag',
        typeHol: 'gesetzlicher Feiertag', typePart: 'gilt nur teilweise.', typeState: 'Landesfeiertag, schulfrei (kein gesetzlicher Feiertag)',
        typeOnce: 'einmaliger gesetzlicher Feiertag', typeSpec: 'kein gesetzlicher Feiertag', partShort: 'nur teilweise', stateShort: 'Landesfeiertag, schulfrei',
        provisional: 'vorläufig', source: 'Quelle', nothing: 'Keine Einträge an diesem Tag.',
        hintNone: 'Keine Region gewählt: Es werden nur besondere Tage angezeigt. Land und Bundesland bzw. Kanton unter „Region & Anzeige“ wählen.',
        hintSub: { DE: 'Bundesland wählen für regionale Feiertage und Schulferien.', AT: 'Bundesland wählen für Landesfeiertage und Schulferien.', CH: 'Kanton wählen für kantonale Feiertage und Schulferien.' },
        hintOld: 'Feiertage vor 1990 werden nicht angezeigt (andere Regeln, z. B. in BRD und DDR).',
        hintCH: 'Feiertage und Schulferien können je nach Gemeinde abweichen.',
        hintProv: 'Einige Schulferien in diesem Monat sind vorläufig.',
        hintNoSchoolData: 'Für diese Region liegen keine Schulferien vor.',
        hintNoSchool: function (a, b, s) { return 'Für diesen Zeitraum liegen noch keine Schulferien vor (Daten vom ' + a + ' bis ' + b + ', Datenstand ' + s + ').'; },
        legendOwn: 'eigener Eintrag', add: '+ Eintrag', addTitle: 'Neuen eigenen Eintrag anlegen', addHere: '+ Eintrag an diesem Tag',
        formNew: 'Neuer Eintrag', formEdit: 'Eintrag bearbeiten', back: '← Zurück', fTitle: 'Titel', fAllDay: 'Ganztägig', fFrom: 'Von', fTo: 'Bis', fTime: 'Uhrzeit',
        fRep: 'Wiederholung', rep: { '': 'keine', DAILY: 'täglich', WEEKLY: 'wöchentlich', MONTHLY: 'monatlich', YEARLY: 'jährlich' },
        every: 'alle', until: 'bis', unit: { DAILY: ['Tag', 'Tage'], WEEKLY: ['Woche', 'Wochen'], MONTHLY: ['Monat', 'Monate'], YEARLY: ['Jahr', 'Jahre'] },
        fUntil: 'Ende am', fCat: 'Kategorie', fNote: 'Notiz', save: 'Speichern', cancel: 'Abbrechen', del: 'Löschen', edit: 'Bearbeiten',
        seriesNote: 'Änderungen gelten für die ganze Serie.',
        eTitle: 'Bitte einen Titel eingeben.', eDate: 'Bitte ein gültiges Datum eingeben.', eTime: 'Bitte eine gültige Uhrzeit eingeben.',
        eOrder: '„Bis“ liegt vor „Von“.', eUntil: 'Das Ende der Wiederholung liegt vor dem Beginn.',
        hint31: 'In Monaten ohne diesen Tag (z. B. ohne 31.) fällt der Termin aus.', hint29: 'Der 29. Februar kommt nur in Schaltjahren vor; dazwischen fällt der Termin aus.',
        allDay: 'ganztägig', age: function (n) { return ' (' + n + ')'; },
        delSingleQ: function (t) { return '„' + t + '“ löschen?'; }, delSeriesQ: function (t) { return '„' + t + '“ ist eine Serie. Was soll gelöscht werden?'; },
        delOne: 'Nur diesen Termin', delSeries: 'Ganze Serie', yesDel: 'Ja, löschen', formDelQ: 'Diesen Eintrag wirklich löschen?', formDelSeriesQ: 'Die ganze Serie wirklich löschen?',
        deleted: function (t) { return '„' + t + '“ gelöscht.'; },
        ownCount: function (n) { return 'Eigene Einträge: ' + n; }, lastBackup: function (d) { return 'Letzte Sicherung: ' + d; }, never: 'noch nie',
        backupInfo: 'Eigene Einträge werden nur in diesem Browser gespeichert – getrennt je Browser, Datei und Exe. Bitte regelmäßig exportieren.',
        backupDue: 'Seit über 30 Tagen nicht gesichert: Deine Einträge sind nur in diesem Browser gespeichert und gehen z. B. beim Löschen des Browserverlaufs verloren. Bitte jetzt exportieren.',
        storeOff: 'Speichern im Browser ist hier nicht möglich (z. B. privater Modus). Einträge gehen beim Schließen verloren – bitte exportieren.',
        limit: 'Sehr viele Einträge (über 5.000). Bitte exportieren und alte Einträge löschen.',
        exportBtn: '⤓ Exportieren (.ics)', importBtn: '⤒ Importieren (.ics)', delAllBtn: 'Alle löschen …', exportFirst: 'Vorher exportieren',
        delAllQ: function (n) { return 'Alle ' + n + ' eigenen Einträge endgültig löschen?'; }, delAllYes: function (n) { return 'Ja, ' + n + ' Einträge löschen'; },
        allDeleted: function (n) { return n + ' Einträge gelöscht.'; }, undo: 'Rückgängig', restored: function (n) { return n + ' Einträge wiederhergestellt.'; },
        exported: function (n) { return n + ' Einträge exportiert.'; }, nothingToExport: 'Es gibt noch keine eigenen Einträge zum Exportieren.',
        imported: function (a, u, d, e, s) { return 'Import: ' + a + ' neu, ' + u + ' aktualisiert, ' + d + ' doppelt übersprungen' + (e ? ', ' + e + ' fehlerhaft' : '') + (s ? ', ' + s + ' nicht übernommen' : '') + '.'; },
        warnTz: 'unbekannte Zeitzone, als Ortszeit übernommen', warnRrule: 'Wiederholungsregel nicht unterstützt, als Einzeltermin übernommen',
        errLine: function (l) { return 'Zeile ' + l; }, errInvalid: 'ungültiger Termin', errDtstart: 'Beginn fehlt oder ist ungültig',
        fatalFormat: 'Die Datei ist keine Kalenderdatei (.ics).', fatalSize: 'Die Datei ist zu groß (höchstens 5 MB).', readErr: 'Die Datei konnte nicht gelesen werden.',
        full: 'Speicher voll – nicht gespeichert. Bitte exportieren und alte Einträge löschen.',
        appleHint: 'Wichtig auf iPhone/iPad: Safari kann deine Einträge löschen, wenn du die Seite 7 Tage nicht öffnest. Füge die Seite zum Home-Bildschirm hinzu (Teilen ⬆️ → „Zum Home-Bildschirm“) und exportiere regelmäßig.',
        appleShort: 'iPhone/iPad: Seite zum Home-Bildschirm hinzufügen – sonst kann Safari Einträge nach 7 Tagen ohne Besuch löschen.',
        appleHintMac: 'Wichtig in Safari: Safari kann deine Einträge löschen, wenn du die Seite 7 Tage nicht öffnest. Füge die Seite zum Dock hinzu (Ablage → „Zum Dock hinzufügen“) und exportiere regelmäßig.',
        appleShortMac: 'Safari: Seite zum Dock hinzufügen – sonst kann Safari Einträge nach 7 Tagen ohne Besuch löschen.',
        big: 'Groß', bigTitle: 'Kalender groß anzeigen (ganzes Fenster)', print: 'Drucken', printTitle: 'Monat drucken (Querformat)',
        more: function (n) { return '+' + n + ' weitere'; },
        gotIt: 'Verstanden', icsLang: 'DE', calName: 'Zeitrechner – eigene Einträge', fileName: function (d) { return 'zeitrechner-eintraege-' + d + '.ics'; },
        // Windows-Programm (Exe): automatische Sicherung nach Dokumente\Zeitrechner\Sicherung
        deskInfo: 'Eigene Einträge werden in diesem Programm gespeichert und bei jeder Änderung automatisch als .ics-Datei nach Dokumente\\Zeitrechner\\Sicherung gesichert.',
        deskErr: 'Automatische Sicherung nicht möglich: Der Ordner Dokumente\\Zeitrechner\\Sicherung kann nicht angelegt oder beschrieben werden (z. B. gesperrt oder umgeleitet). Deine Einträge bleiben im Programm gespeichert – bitte zusätzlich exportieren.',
        folderBtn: '📂 Ordner öffnen', folderTitle: 'Öffnet Dokumente\\Zeitrechner\\Sicherung im Explorer',
        folderErr: 'Der Ordner Dokumente\\Zeitrechner\\Sicherung konnte nicht geöffnet werden.',
        restoreQ: function (n, d) { return 'Sicherung vom ' + d + ' mit ' + n + (n === 1 ? ' Eintrag' : ' Einträgen') + ' gefunden. Im Programm sind gerade keine eigenen Einträge gespeichert.'; },
        restoreYes: 'Wiederherstellen', restoreNo: 'Nicht jetzt',
        restoredBk: function (n) { return n + (n === 1 ? ' Eintrag' : ' Einträge') + ' aus der Sicherung wiederhergestellt.'; },
        countries: { DE: 'Deutschland', AT: 'Österreich', CH: 'Schweiz' },
        subs: {
          DE: { BW: 'Baden-Württemberg', BY: 'Bayern', BE: 'Berlin', BB: 'Brandenburg', HB: 'Bremen', HH: 'Hamburg', HE: 'Hessen', MV: 'Mecklenburg-Vorpommern',
            NI: 'Niedersachsen', NW: 'Nordrhein-Westfalen', RP: 'Rheinland-Pfalz', SL: 'Saarland', SN: 'Sachsen', ST: 'Sachsen-Anhalt', SH: 'Schleswig-Holstein', TH: 'Thüringen' },
          AT: { 1: 'Burgenland', 2: 'Kärnten', 3: 'Niederösterreich', 4: 'Oberösterreich', 5: 'Salzburg', 6: 'Steiermark', 7: 'Tirol', 8: 'Vorarlberg', 9: 'Wien' },
          CH: { AG: 'Aargau', AI: 'Appenzell Innerrhoden', AR: 'Appenzell Ausserrhoden', BE: 'Bern', BL: 'Basel-Landschaft', BS: 'Basel-Stadt', FR: 'Freiburg',
            GE: 'Genf', GL: 'Glarus', GR: 'Graubünden', JU: 'Jura', LU: 'Luzern', NE: 'Neuenburg', NW: 'Nidwalden', OW: 'Obwalden', SG: 'St. Gallen',
            SH: 'Schaffhausen', SO: 'Solothurn', SZ: 'Schwyz', TG: 'Thurgau', TI: 'Tessin', UR: 'Uri', VD: 'Waadt', VS: 'Wallis', ZG: 'Zug', ZH: 'Zürich' }
        }
    },
    en: {
        li: 1, locale: 'en-US',
        title: 'Calendar', settings: 'Region & display', close: 'Close calendar', closeTitle: 'Close (Esc)',
        country: 'Country', noRegion: 'No region', choose: '– please choose –', variant: 'School type / area:', variantGeneral: 'General',
        subLabel: { DE: 'State:', AT: 'State:', CH: 'Canton:' },
        show: 'Show', kind: { hol: 'Public holidays', once: 'One-off holidays', school: 'School holidays', spec: 'Special days', own: 'Own entries' },
        prev: 'Previous month', next: 'Next month', month: 'Month', year: 'Year', today: 'Today', todayWord: 'today',
        week: 'Wk', weekLong: 'Calendar week (ISO 8601)', legend: 'Legend',
        legendHol: 'Public holiday', legendPart: 'only in parts', legendState: 'State holiday, no school', legendOnce: 'one-off', legendSchool: 'School holidays', legendSpec: 'Special day',
        typeHol: 'public holiday', typePart: 'applies only in parts.', typeState: 'state holiday, no school (not a public holiday)',
        typeOnce: 'one-off public holiday', typeSpec: 'not a public holiday', partShort: 'only in parts', stateShort: 'state holiday, no school',
        provisional: 'provisional', source: 'Source', nothing: 'No entries on this day.',
        hintNone: 'No region selected: only special days are shown. Choose a country and state or canton under “Region & display”.',
        hintSub: { DE: 'Choose a state for regional holidays and school holidays.', AT: 'Choose a state for state holidays and school holidays.', CH: 'Choose a canton for cantonal holidays and school holidays.' },
        hintOld: 'Public holidays before 1990 are not shown (different rules, e.g. in West and East Germany).',
        hintCH: 'Holidays and school holidays may differ between municipalities.',
        hintProv: 'Some school holidays in this month are provisional.',
        hintNoSchoolData: 'There are no school holidays for this region.',
        hintNoSchool: function (a, b, s) { return 'No school holidays are available for this period yet (data from ' + a + ' to ' + b + ', as of ' + s + ').'; },
        legendOwn: 'own entry', add: '+ Entry', addTitle: 'Add a new entry of your own', addHere: '+ Entry on this day',
        formNew: 'New entry', formEdit: 'Edit entry', back: '← Back', fTitle: 'Title', fAllDay: 'All day', fFrom: 'From', fTo: 'To', fTime: 'Time',
        fRep: 'Repeat', rep: { '': 'none', DAILY: 'daily', WEEKLY: 'weekly', MONTHLY: 'monthly', YEARLY: 'yearly' },
        every: 'every', until: 'until', unit: { DAILY: ['day', 'days'], WEEKLY: ['week', 'weeks'], MONTHLY: ['month', 'months'], YEARLY: ['year', 'years'] },
        fUntil: 'Ends on', fCat: 'Category', fNote: 'Note', save: 'Save', cancel: 'Cancel', del: 'Delete', edit: 'Edit',
        seriesNote: 'Changes apply to the whole series.',
        eTitle: 'Please enter a title.', eDate: 'Please enter a valid date.', eTime: 'Please enter a valid time.',
        eOrder: '“To” is before “From”.', eUntil: 'The end of the repetition is before the start.',
        hint31: 'In months without this day (e.g. without a 31st) the entry is skipped.', hint29: '29 February only exists in leap years; the entry is skipped in other years.',
        allDay: 'all day', age: function (n) { return ' (' + n + ')'; },
        delSingleQ: function (t) { return 'Delete “' + t + '”?'; }, delSeriesQ: function (t) { return '“' + t + '” is a series. What should be deleted?'; },
        delOne: 'Only this occurrence', delSeries: 'Whole series', yesDel: 'Yes, delete', formDelQ: 'Really delete this entry?', formDelSeriesQ: 'Really delete the whole series?',
        deleted: function (t) { return '“' + t + '” deleted.'; },
        ownCount: function (n) { return 'Own entries: ' + n; }, lastBackup: function (d) { return 'Last backup: ' + d; }, never: 'never',
        backupInfo: 'Your own entries are only stored in this browser – separately per browser, file and exe. Please export regularly.',
        backupDue: 'Not backed up for over 30 days: your entries are only stored in this browser and are lost e.g. when the browsing history is cleared. Please export now.',
        storeOff: 'Saving in the browser is not possible here (e.g. private mode). Entries are lost when closing – please export.',
        limit: 'Very many entries (over 5,000). Please export and delete old entries.',
        exportBtn: '⤓ Export (.ics)', importBtn: '⤒ Import (.ics)', delAllBtn: 'Delete all …', exportFirst: 'Export first',
        delAllQ: function (n) { return 'Permanently delete all ' + n + ' own entries?'; }, delAllYes: function (n) { return 'Yes, delete ' + n + ' entries'; },
        allDeleted: function (n) { return n + ' entries deleted.'; }, undo: 'Undo', restored: function (n) { return n + ' entries restored.'; },
        exported: function (n) { return n + ' entries exported.'; }, nothingToExport: 'There are no own entries to export yet.',
        imported: function (a, u, d, e, s) { return 'Import: ' + a + ' new, ' + u + ' updated, ' + d + ' duplicates skipped' + (e ? ', ' + e + ' invalid' : '') + (s ? ', ' + s + ' not taken over' : '') + '.'; },
        warnTz: 'unknown time zone, taken over as local time', warnRrule: 'repeat rule not supported, taken over as a single entry',
        errLine: function (l) { return 'Line ' + l; }, errInvalid: 'invalid entry', errDtstart: 'start missing or invalid',
        fatalFormat: 'The file is not a calendar file (.ics).', fatalSize: 'The file is too large (5 MB at most).', readErr: 'The file could not be read.',
        full: 'Storage full – not saved. Please export and delete old entries.',
        appleHint: 'Important on iPhone/iPad: Safari may delete your entries if you do not open the page for 7 days. Add the page to your Home Screen (Share ⬆️ → “Add to Home Screen”) and export regularly.',
        appleShort: 'iPhone/iPad: add the page to your Home Screen – otherwise Safari may delete entries after 7 days without a visit.',
        appleHintMac: 'Important in Safari: Safari may delete your entries if you do not open the page for 7 days. Add the page to the Dock (File → “Add to Dock”) and export regularly.',
        appleShortMac: 'Safari: add the page to the Dock – otherwise Safari may delete entries after 7 days without a visit.',
        big: 'Large', bigTitle: 'Show the calendar large (whole window)', print: 'Print', printTitle: 'Print the month (landscape)',
        more: function (n) { return '+' + n + ' more'; },
        gotIt: 'Got it', icsLang: 'EN', calName: 'Time Converter – own entries', fileName: function (d) { return 'timeconverter-entries-' + d + '.ics'; },
        // Windows program (exe): automatic backup to Documents\Zeitrechner\Sicherung
        deskInfo: 'Your own entries are stored in this program and automatically backed up as an .ics file to Documents\\Zeitrechner\\Sicherung after every change.',
        deskErr: 'Automatic backup not possible: the folder Documents\\Zeitrechner\\Sicherung cannot be created or written to (e.g. locked or redirected). Your entries are still stored in the program – please export them as well.',
        folderBtn: '📂 Open folder', folderTitle: 'Opens Documents\\Zeitrechner\\Sicherung in Explorer',
        folderErr: 'The folder Documents\\Zeitrechner\\Sicherung could not be opened.',
        restoreQ: function (n, d) { return 'Backup from ' + d + ' with ' + n + (n === 1 ? ' entry' : ' entries') + ' found. There are currently no own entries stored in the program.'; },
        restoreYes: 'Restore', restoreNo: 'Not now',
        restoredBk: function (n) { return n + (n === 1 ? ' entry' : ' entries') + ' restored from the backup.'; },
        countries: { DE: 'Germany', AT: 'Austria', CH: 'Switzerland' },
        subs: {
          DE: { BW: 'Baden-Württemberg', BY: 'Bavaria', BE: 'Berlin', BB: 'Brandenburg', HB: 'Bremen', HH: 'Hamburg', HE: 'Hesse', MV: 'Mecklenburg-Western Pomerania',
            NI: 'Lower Saxony', NW: 'North Rhine-Westphalia', RP: 'Rhineland-Palatinate', SL: 'Saarland', SN: 'Saxony', ST: 'Saxony-Anhalt', SH: 'Schleswig-Holstein', TH: 'Thuringia' },
          AT: { 1: 'Burgenland', 2: 'Carinthia', 3: 'Lower Austria', 4: 'Upper Austria', 5: 'Salzburg', 6: 'Styria', 7: 'Tyrol', 8: 'Vorarlberg', 9: 'Vienna' },
          CH: { AG: 'Aargau', AI: 'Appenzell Innerrhoden', AR: 'Appenzell Ausserrhoden', BE: 'Bern', BL: 'Basel-Landschaft', BS: 'Basel-Stadt', FR: 'Fribourg',
            GE: 'Geneva', GL: 'Glarus', GR: 'Grisons', JU: 'Jura', LU: 'Lucerne', NE: 'Neuchâtel', NW: 'Nidwalden', OW: 'Obwalden', SG: 'St. Gallen',
            SH: 'Schaffhausen', SO: 'Solothurn', SZ: 'Schwyz', TG: 'Thurgau', TI: 'Ticino', UR: 'Uri', VD: 'Vaud', VS: 'Valais', ZG: 'Zug', ZH: 'Zurich' }
        }
    }
  };
  var STR = STRS[document.documentElement.lang === 'en' ? 'en' : 'de'];
    // CALENGINE:BEGIN – Kalender-Kern (Feiertage, besondere Tage, Schulferien); von tools/build-calendar.mjs --check geprüft
    var ZRCal = (function () {
      'use strict';
      // Tagesnummern (Tage seit 1970-01-01, UTC): reine Kalendertage, unabhängig von Zeitzone und Zeitumstellung
      function dn(y, m, d) { return Math.round(Date.UTC(y, m - 1, d) / 864e5); }
      function ymd(n) { var t = new Date(n * 864e5); return [t.getUTCFullYear(), t.getUTCMonth() + 1, t.getUTCDate()]; }
      function wd(n) { return (((n + 3) % 7) + 7) % 7; } // 0 = Montag … 6 = Sonntag
      function easter(y) { // Gaußsche Osterformel (gregorianisch)
        var a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25);
        var g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4;
        var l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
        var month = Math.floor((h + l - 7 * m + 114) / 31), day = ((h + l - 7 * m + 114) % 31) + 1;
        return dn(y, month, day);
      }
      function isoWeek(n) { // ISO 8601: Woche mit dem Donnerstag
        var thu = n - wd(n) + 3, y = ymd(thu)[0];
        return { y: y, w: 1 + Math.floor((thu - dn(y, 1, 1)) / 7) };
      }
      function nthWd(y, m, w, k) { // k-ter Wochentag w (0 = Mo) im Monat; k = -1: letzter
        if (k > 0) { var first = dn(y, m, 1); return first + ((w - wd(first) + 7) % 7) + 7 * (k - 1); }
        var lastDay = dn(y, m + 1, 1) - 1;
        return lastDay - ((wd(lastDay) - w + 7) % 7);
      }
      function sunOnOrBefore(n) { return n - ((wd(n) + 1) % 7); }

      // Bewegliche Tage mit eigener Regel
      var SPECIAL = {
        bbt: function (y) { var n = dn(y, 11, 22); return n - ((wd(n) - 2 + 7) % 7); }, // Buß- und Bettag: letzter Mittwoch vor dem 23.11.
        bettag: function (y) { return nthWd(y, 9, 6, 3); },                       // Eidg. Bettag: 3. Sonntag im September
        bettagMo: function (y) { return nthWd(y, 9, 6, 3) + 1; },                  // Bettagsmontag (VD)
        jeune: function (y) { return nthWd(y, 9, 6, 1) + 4; },                     // Jeûne genevois: Donnerstag nach dem 1. Sonntag im September
        naefels: function (y) { // Näfelser Fahrt: 1. Donnerstag im April, in der Karwoche eine Woche später
          var t = nthWd(y, 4, 3, 1), e = easter(y);
          return t === e - 3 ? t + 7 : t;
        },
        sechse: function (y) { // Sechseläuten: 3. Montag im April; fällt er in die Karwoche oder auf Ostermontag, auf den Montag nach Ostermontag
          var t = nthWd(y, 4, 0, 3), e = easter(y);
          return t >= e - 6 && t <= e + 1 ? e + 8 : t;
        },
        knaben: function (y) { return nthWd(y, 9, 6, 2) + 1; },                   // Knabenschiessen: Montag nach dem 2. Sonntag im September
        advent4: function (y) { return sunOnOrBefore(dn(y, 12, 24)); }
      };
      function ruleDate(r, y) {
        if (r[0] === 'E') return easter(y) + parseInt(r.slice(1), 10);
        if (SPECIAL[r]) return SPECIAL[r](y);
        var p = r.split('-');
        return dn(y, +p[0], +p[1]);
      }

      // Feiertagsregeln: [Datum, Name DE, Name EN, Geltung, Hinweis DE|EN]
      // Datum: 'M-T' fest, 'E+n' Ostersonntag + n Tage, sonst Name einer Regel in SPECIAL.
      // Geltung: ALL = ganzes Land, Kürzel = Bundesland/Kanton, ~ = nur teilweise, -X = ausgenommen,
      //          @2019 = ab 2019, @-1994 = bis 1994, @2017-2017 = nur 2017. Feiertage werden ab 1990 angezeigt.
      var RULES = {
        DE: [
          ['1-1', 'Neujahr', 'New Year’s Day', 'ALL'],
          ['1-6', 'Heilige Drei Könige', 'Epiphany', 'BW BY ST'],
          ['3-8', 'Internationaler Frauentag', 'International Women’s Day', 'BE@2019 MV@2023'],
          ['E-2', 'Karfreitag', 'Good Friday', 'ALL'],
          ['E+0', 'Ostersonntag', 'Easter Sunday', 'BB'],
          ['E+1', 'Ostermontag', 'Easter Monday', 'ALL'],
          ['5-1', 'Tag der Arbeit', 'Labour Day', 'ALL'],
          ['E+39', 'Christi Himmelfahrt', 'Ascension Day', 'ALL'],
          ['E+49', 'Pfingstsonntag', 'Whit Sunday', 'BB'],
          ['E+50', 'Pfingstmontag', 'Whit Monday', 'ALL'],
          ['E+60', 'Fronleichnam', 'Corpus Christi', 'BW BY HE NW RP SL ~SN ~TH',
            'In Sachsen und Thüringen nur in einzelnen, überwiegend katholischen Gemeinden.|In Saxony and Thuringia only in some predominantly Catholic municipalities.'],
          ['8-8', 'Augsburger Friedensfest', 'Augsburg Peace Festival', '~BY', 'Nur im Stadtgebiet Augsburg.|Only in the city of Augsburg.'],
          ['8-15', 'Mariä Himmelfahrt', 'Assumption Day', 'SL ~BY',
            'In Bayern nur in Gemeinden mit überwiegend katholischer Bevölkerung (die meisten Gemeinden).|In Bavaria only in municipalities with a predominantly Catholic population (most municipalities).'],
          ['9-20', 'Weltkindertag', 'World Children’s Day', 'TH@2019'],
          ['10-3', 'Tag der Deutschen Einheit', 'German Unity Day', 'ALL'],
          ['10-31', 'Reformationstag', 'Reformation Day', 'BB MV SN ST TH HB@2018 HH@2018 NI@2018 SH@2018'],
          ['11-1', 'Allerheiligen', 'All Saints’ Day', 'BW BY NW RP SL'],
          ['bbt', 'Buß- und Bettag', 'Day of Repentance and Prayer', 'ALL@-1994 SN'],
          ['12-25', '1. Weihnachtstag', 'Christmas Day', 'ALL'],
          ['12-26', '2. Weihnachtstag', 'Boxing Day', 'ALL']
        ],
        AT: [
          ['1-1', 'Neujahr', 'New Year’s Day', 'ALL'],
          ['1-6', 'Heilige Drei Könige', 'Epiphany', 'ALL'],
          ['E-2', 'Karfreitag', 'Good Friday', '~ALL@-2018',
            'Bis 2018 nur für Angehörige der evangelischen Kirchen A.B. und H.B., der Altkatholischen und der Methodistenkirche.|Until 2018 only for members of the Protestant, Old Catholic and Methodist churches.'],
          ['E+1', 'Ostermontag', 'Easter Monday', 'ALL'],
          ['5-1', 'Staatsfeiertag', 'National Holiday (Labour Day)', 'ALL'],
          ['E+39', 'Christi Himmelfahrt', 'Ascension Day', 'ALL'],
          ['E+50', 'Pfingstmontag', 'Whit Monday', 'ALL'],
          ['E+60', 'Fronleichnam', 'Corpus Christi', 'ALL'],
          ['8-15', 'Mariä Himmelfahrt', 'Assumption Day', 'ALL'],
          ['10-26', 'Nationalfeiertag', 'National Day', 'ALL'],
          ['11-1', 'Allerheiligen', 'All Saints’ Day', 'ALL'],
          ['12-8', 'Mariä Empfängnis', 'Immaculate Conception', 'ALL'],
          ['12-25', 'Christtag', 'Christmas Day', 'ALL'],
          ['12-26', 'Stefanitag', 'St Stephen’s Day', 'ALL']
        ],
        CH: [
          ['1-1', 'Neujahrstag', 'New Year’s Day', 'ALL'],
          ['1-2', 'Berchtoldstag', 'St Berchtold’s Day', 'BE GL JU LU NW OW SG SH SO TG VD VS ZG ~AG ~FR ~ZH'],
          ['1-6', 'Dreikönigstag', 'Epiphany', 'SZ TI UR'],
          ['1-17', 'Antoniustag', 'St Anthony’s Day', '~SO ~SZ'],
          ['1-21', 'Meinradstag', 'St Meinrad’s Day', '~SZ'],
          ['2-2', 'Mariä Lichtmess', 'Candlemas', '~SZ'],
          ['2-5', 'Agathatag', 'St Agatha’s Day', '~SZ'],
          ['3-1', 'Jahrestag der Ausrufung der Republik', 'Republic Day', 'NE'],
          ['3-19', 'Josefstag', 'St Joseph’s Day', 'NW SZ TI UR VS'],
          ['3-21', 'Heiliger Benedikt', 'St Benedict’s Day', '~OW'],
          ['naefels', 'Näfelser Fahrt', 'Näfels Procession', 'GL'],
          ['E-2', 'Karfreitag', 'Good Friday', 'ALL -TI -VS'],
          ['E+1', 'Ostermontag', 'Easter Monday', 'ALL -AG ~AG'],
          ['sechse', 'Sechseläuten', 'Sechseläuten', '~ZH', 'Halbtag, nur in der Stadt Zürich.|Half day, only in the city of Zurich.'],
          ['5-1', 'Tag der Arbeit', 'Labour Day', 'AG BL BS JU NE SH TG TI ZH ~SO'],
          ['5-1', 'Heiliger Sigismund', 'St Sigismund’s Day', '~SZ'],
          ['E+39', 'Auffahrt', 'Ascension Day', 'ALL'],
          ['E+50', 'Pfingstmontag', 'Whit Monday', 'ALL -AG ~AG'],
          ['E+60', 'Fronleichnam', 'Corpus Christi', 'AI FR JU LU NE NW OW SZ TI UR VS ZG ~AG ~SO'],
          ['6-23', 'Fest der Unabhängigkeit', 'Independence Day', 'JU'],
          ['6-29', 'Peter und Paul', 'Saints Peter and Paul', 'TI'],
          ['8-1', 'Bundesfeiertag', 'Swiss National Day', 'ALL'],
          ['8-15', 'Mariä Himmelfahrt', 'Assumption Day', 'AI FR JU LU NW OW SZ TI UR VS ZG ~AG ~SO'],
          ['jeune', 'Genfer Bettag', 'Geneva Fast', 'GE'],
          ['knaben', 'Knabenschiessen', 'Knabenschiessen', '~ZH', 'Halbtag, nur in der Stadt Zürich.|Half day, only in the city of Zurich.'],
          ['9-14', 'Engelweihe', 'Angel Consecration', '~SZ'],
          ['bettag', 'Eidgenössischer Dank-, Buss- und Bettag', 'Federal Day of Thanksgiving, Repentance and Prayer', 'BE BL BS GL GR LU NE NW OW SG SH SZ TG UR VS ZG ZH'],
          ['bettagMo', 'Bettagsmontag', 'Monday after the Federal Fast', 'VD'],
          ['9-22', 'Mauritiustag', 'St Maurice’s Day', '~AI'],
          ['9-25', 'Bruder-Klausen-Fest', 'St Nicholas of Flüe', 'OW'],
          ['10-16', 'Gallustag', 'St Gall’s Day', '~SZ'],
          ['11-1', 'Allerheiligen', 'All Saints’ Day', 'AI FR GL GR JU LU NW OW SG SZ TI UR VS ZG ~AG ~SO'],
          ['11-11', 'Martinstag', 'St Martin’s Day', '~SZ'],
          ['12-8', 'Mariä Empfängnis', 'Immaculate Conception', 'AI FR LU NW OW SZ TI UR VS ZG ~AG'],
          ['12-25', 'Weihnachten', 'Christmas Day', 'ALL'],
          ['12-26', 'Stephanstag', 'St Stephen’s Day', 'ALL -GE -JU -NE -VD -AG ~AG'],
          ['12-31', 'Wiederherstellung der Republik', 'Restoration of the Republic', 'GE']
        ]
      };
      // Österreich: Landespatrone – kein gesetzlicher Feiertag, aber schulfrei (Regionen nach ISO 3166-2: AT-1 … AT-9)
      var AT_STATE = [
        ['3-19', 'Josef', 'St Joseph', '2 6 7 8'],
        ['5-4', 'Florian', 'St Florian', '4'],
        ['9-24', 'Rupert', 'St Rupert', '5'],
        ['10-10', 'Tag der Volksabstimmung', 'Plebiscite Day', '2'],
        ['11-11', 'Martin', 'St Martin', '1'],
        ['11-15', 'Leopold', 'St Leopold', '3 9']
      ];
      // Einmalige Feiertage mit Quelle
      var ONCE = [
        ['2017-10-31', 'Reformationstag (500 Jahre Reformation)', 'Reformation Day (500th anniversary)', 'DE', 'https://www.bpb.de/politik/hintergrund-aktuell/258574/reformationsjubilaeum'],
        ['2020-05-08', '75. Jahrestag der Befreiung vom Nationalsozialismus', '75th anniversary of the liberation from National Socialism', 'DE-BE', 'https://umwelt-online.de/recht/arbeitss/arbeitsrecht/laender/bln/z19_0022.htm'],
        ['2025-05-08', '80. Jahrestag der Befreiung vom Nationalsozialismus', '80th anniversary of the liberation from National Socialism', 'DE-BE', 'https://www.berlin.de/aktuelles/9188766-958090-einmaliger-feiertag-am-8-mai-2025.html'],
        ['2028-06-17', '75. Jahrestag des Volksaufstands in der DDR', '75th anniversary of the 1953 uprising in the GDR', 'DE-BE', 'https://pardok.parlament-berlin.de/starweb/adis/citat/VT/19/gvbl/g24280460.pdf']
      ];
      var FIRST_YEAR = 1990, LAST_YEAR = 2100;

      // Geltung prüfen: 'full', 'part' oder null. Ohne Bundesland/Kanton (sub) zählt nur, was im ganzen Land gilt.
      function scope(spec, sub, y) {
        var all = null, mine = null, excl = false, anyExcl = false;
        spec.split(' ').forEach(function (tok) {
          var at = tok.split('@'), t = at[0], from = -1e9, to = 1e9;
          if (at[1]) {
            var r = at[1].split('-');
            if (at[1][0] === '-') to = +r[1];
            else { from = +r[0]; if (r.length > 1) to = +r[1]; }
          }
          if (y < from || y > to) return;
          var kind = t[0] === '~' ? 'part' : t[0] === '-' ? 'excl' : 'full', code = t.replace(/^[~-]/, '');
          if (code === 'ALL') { if (kind !== 'excl') all = all === 'full' ? 'full' : kind; return; }
          if (kind === 'excl') anyExcl = true;
          if (code !== sub) return;
          if (kind === 'excl') excl = true;
          else mine = mine === 'full' ? 'full' : kind;
        });
        if (!sub) return anyExcl ? null : all; // mit Ausnahmen gilt es nicht im ganzen Land
        if (mine) return mine;
        return excl ? null : all;
      }
      // Feiertage eines Jahres für eine Region: 'DE-BY', 'AT-9', 'CH-ZH' oder nur das Land ('DE', 'AT', 'CH')
      function holidays(y, region) {
        var out = [];
        if (!region || y < FIRST_YEAR || y > LAST_YEAR) return out;
        var p = region.split('-'), cc = p[0], sub = p[1] || null;
        if (!RULES[cc]) return out;
        RULES[cc].forEach(function (r) {
          var s = scope(r[3], sub, y);
          if (!s) return;
          var n = ruleDate(r[0], y), note = r[4] ? r[4].split('|') : null;
          out.push({ k: s === 'full' ? 'hol' : 'part', s: n, e: n, n: [r[1], r[2]], note: note });
        });
        if (cc === 'AT' && sub) AT_STATE.forEach(function (r) {
          if (r[3].split(' ').indexOf(sub) < 0) return;
          var n = ruleDate(r[0], y);
          out.push({ k: 'state', s: n, e: n, n: [r[1], r[2]], note: null });
        });
        ONCE.forEach(function (o) {
          var q = o[0].split('-');
          if (+q[0] !== y || (o[3] !== cc && o[3] !== region)) return;
          var n = dn(+q[0], +q[1], +q[2]);
          if (out.some(function (e) { return e.s === n && e.k === 'hol'; })) return; // dort ohnehin Feiertag
          out.push({ k: 'once', s: n, e: n, n: [o[1], o[2]], note: null, src: o[4] });
        });
        return out;
      }

      // Zeitumstellung (EU-Regel für DE/AT/CH, ab 1980); ohne Region aus der Zeitzone des Geräts
      function dstEU(y) {
        if (y < 1980) return [];
        if (y === 1980) return [dn(1980, 4, 6), dn(1980, 9, 28)];
        return [nthWd(y, 3, 6, -1), y < 1996 ? nthWd(y, 9, 6, -1) : nthWd(y, 10, 6, -1)];
      }
      function dstFromZone(y, zone) { // Tage, an denen sich der UTC-Abstand der Zone ändert
        var out = [];
        try {
          var f = new Intl.DateTimeFormat('en-US', { timeZone: zone, timeZoneName: 'longOffset' });
          var off = function (n) { var t = f.formatToParts(new Date(n * 864e5 + 12 * 36e5)).find(function (x) { return x.type === 'timeZoneName'; }); return t ? t.value : ''; };
          var a = dn(y, 1, 1), b = dn(y + 1, 1, 1), prev = off(a - 1);
          for (var n = a; n < b; n++) { var o = off(n); if (o !== prev) { out.push(n); prev = o; } }
        } catch (e) { /* keine Angabe */ }
        return out;
      }
      // Besondere Tage (keine freien Tage)
      function specials(y, cc, zone) {
        var out = [], e = easter(y);
        function add(n, de, en, note) { out.push({ k: 'spec', s: n, e: n, n: [de, en], note: note || null }); }
        add(dn(y, 2, 14), 'Valentinstag', 'Valentine’s Day');
        var carn = cc === 'AT' ? ['Unsinniger Donnerstag', 'Unsinniger Donnerstag (carnival)'] : cc === 'CH' ? ['Schmutziger Donnerstag', 'Schmutziger Donnerstag (carnival)'] : ['Weiberfastnacht', 'Women’s Carnival Day'];
        add(e - 52, carn[0], carn[1]);
        add(e - 48, 'Rosenmontag', 'Rose Monday');
        add(e - 46, 'Aschermittwoch', 'Ash Wednesday');
        var dst = cc === 'DE' || cc === 'AT' || cc === 'CH' ? dstEU(y) : dstFromZone(y, zone);
        dst.forEach(function (n) {
          var spring = ymd(n)[1] < 7;
          add(n, 'Zeitumstellung', 'Clock change', spring
            ? ['Uhr wird vorgestellt (Sommerzeit beginnt).', 'Clocks go forward (summer time begins).']
            : ['Uhr wird zurückgestellt (Sommerzeit endet).', 'Clocks go back (summer time ends).']);
        });
        add(nthWd(y, 5, 6, 2), 'Muttertag', 'Mother’s Day');
        if (cc === 'DE') add(e + 39, 'Vatertag', 'Father’s Day');
        if (cc === 'AT') add(nthWd(y, 6, 6, 2), 'Vatertag', 'Father’s Day');
        if (cc === 'CH') add(nthWd(y, 6, 6, 1), 'Vatertag', 'Father’s Day');
        add(dn(y, 10, 31), 'Halloween', 'Halloween');
        var a4 = SPECIAL.advent4(y);
        [3, 2, 1, 0].forEach(function (k, i) { add(a4 - 7 * k, (i + 1) + '. Advent', (i + 1) + (i === 0 ? 'st' : i === 1 ? 'nd' : i === 2 ? 'rd' : 'th') + ' Sunday of Advent'); });
        add(dn(y, 12, 6), 'Nikolaus', 'St Nicholas’ Day');
        add(dn(y, 12, 24), 'Heiligabend', 'Christmas Eve');
        add(dn(y, 12, 31), 'Silvester', 'New Year’s Eve');
        // Geburtstage der eigenen Projekte (erster Commit), ab dem Jahr der Veröffentlichung
        [['Zeitrechner', 11, 29, '29.11.2026', '29 November 2026'], ['Epochalypse', 11, 29, '29.11.2026', '29 November 2026'],
         ['repo2social', 12, 2, '02.12.2026', '2 December 2026'], ['Dokumentensuche', 12, 3, '3.12.2026', '3 December 2026']].forEach(function (p) {
          var age = y - 2026, n = dn(y, p[1], p[2]);
          if (age < 0) return;
          out.push({ k: 'spec', s: n, e: n,
            n: age ? ['🎂 ' + p[0] + ' wird ' + age, '🎂 ' + p[0] + ' turns ' + age] : ['🎂 ' + p[0] + ' erscheint', '🎂 ' + p[0] + ' released'],
            note: ['Geburtstag des Projekts, erster Commit am ' + p[3], 'Project birthday, first commit on ' + p[4]],
            src: 'https://github.com/schelter87/' + p[0], lk: ['Projekt auf GitHub', 'Project on GitHub'] });
        });
        return out;
      }

      // Schulferien aus dem Datenblock (OpenHolidays, ODbL). Zeilen: Start.Länge.Name.Gruppen.Flag (Basis 36)
      function schoolInfo(data, region) {
        var r = data && data.r[region];
        if (!r) return null;
        return { from: r.y[0], to: r.y[1], variants: r.v || [] };
      }
      function school(data, region, variant, from, to) {
        var r = data && data.r[region];
        if (!r) return [];
        var rows = r.d.split(' ').map(function (s) {
          var f = s.split('.'), st = parseInt(f[0], 36);
          return { s: st, e: st + parseInt(f[1], 36) - 1, name: parseInt(f[2], 36), g: f[3] ? f[3].split('+') : [], p: f[4] === 'p' };
        });
        var mine = rows.filter(function (x) { return x.g.length && x.g.indexOf(variant) >= 0; });
        var out = [];
        rows.forEach(function (x) {
          if (x.e < from || x.s > to) return;
          if (x.g.length && x.g.indexOf(variant) < 0) return;
          // Allgemeine Zeile entfällt, wenn die gewählte Gruppe für dieselben Ferien eigene Termine hat
          if (!x.g.length && mine.some(function (m) { return m.name === x.name && Math.abs(m.s - x.s) < 200; })) return;
          var nm = data.n[x.name].split('|');
          out.push({ k: 'school', s: x.s, e: x.e, n: nm, note: null, p: x.p });
        });
        return out;
      }
      return { dn: dn, ymd: ymd, wd: wd, easter: easter, isoWeek: isoWeek, holidays: holidays, specials: specials, school: school, schoolInfo: schoolInfo,
        RULES: RULES, ONCE: ONCE, FIRST_YEAR: FIRST_YEAR, LAST_YEAR: LAST_YEAR, scope: scope };
    })();
    // CALENGINE:END

    // OWNENGINE:BEGIN – eigene Einträge: Zeitzonen, Wiederholungen, iCalendar (RFC 5545) lesen und schreiben
    var ZROwn = (function () {
      'use strict';
      var CATS = { standard: ['Standard', 'Standard'], work: ['Arbeit', 'Work'], private: ['Privat', 'Private'],
        birthday: ['Geburtstag', 'Birthday'], vacation: ['Urlaub', 'Vacation'], important: ['Wichtig', 'Important'] };
      var FREQS = ['DAILY', 'WEEKLY', 'MONTHLY', 'YEARLY'];
      var MAX_EVENTS = 5000, MAX_BYTES = 5 * 1024 * 1024;
      function pad(n, w) { return String(n).padStart(w || 2, '0'); }
      function isoDate(y, m, d) { return pad(y, 4) + '-' + pad(m) + '-' + pad(d); }
      function parseDate(s) { var r = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || ''); if (!r) return null; var y = +r[1], m = +r[2], d = +r[3]; return validYmd(y, m, d) ? [y, m, d] : null; }
      function parseDT(s) { var r = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})$/.exec(s || ''); if (!r) return null; var a = [+r[1], +r[2], +r[3], +r[4], +r[5]]; return validYmd(a[0], a[1], a[2]) && a[3] < 24 && a[4] < 60 ? a : null; }
      function daysIn(y, m) { return new Date(Date.UTC(y, m, 0)).getUTCDate(); }
      function validYmd(y, m, d) { return y >= 1 && y <= 9999 && m >= 1 && m <= 12 && d >= 1 && d <= daysIn(y, m); }
      function dnOf(a) { return ZRCal.dn(a[0], a[1], a[2]); }

      // ---- Zeitzonen über Intl (ohne Daten von außen) ----
      var fmtCache = {};
      function zoneFmt(zone) {
        if (!fmtCache[zone]) fmtCache[zone] = new Intl.DateTimeFormat('en-US', { timeZone: zone, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric' });
        return fmtCache[zone];
      }
      function validZone(z) { try { zoneFmt(z); return !!z; } catch (e) { return false; } }
      function wallOf(zone, ms) { // UTC-Millisekunden → Wanduhr [J, M, T, h, min, s] in der Zone
        var p = {}; zoneFmt(zone).formatToParts(new Date(ms)).forEach(function (x) { p[x.type] = +x.value; });
        return [p.year, p.month, p.day, p.hour % 24, p.minute, p.second];
      }
      function offsetMin(zone, ms) { var w = wallOf(zone, ms); return Math.round((Date.UTC(w[0], w[1] - 1, w[2], w[3], w[4], w[5]) - Math.floor(ms / 1000) * 1000) / 60000); }
      // Wanduhr → UTC. Lücke (Uhr wird vorgestellt): Abstand vor der Umstellung (RFC 5545); doppelte Stunde: die erste
      function wallToUtc(zone, y, m, d, h, mi) {
        var guess = Date.UTC(y, m - 1, d, h, mi), cands = [];
        [offsetMin(zone, guess - 864e5), offsetMin(zone, guess), offsetMin(zone, guess + 864e5)].forEach(function (o) {
          var t = guess - o * 60000, w = wallOf(zone, t);
          if (w[0] === y && w[1] === m && w[2] === d && w[3] === h && w[4] === mi && cands.indexOf(t) < 0) cands.push(t);
        });
        if (cands.length) return Math.min.apply(null, cands);
        return guess - offsetMin(zone, guess - 864e5) * 60000;
      }

      // ---- Eintrag prüfen und vereinheitlichen ----
      function clean(ev) {
        if (!ev || typeof ev !== 'object') return null;
        var o = { uid: String(ev.uid || ''), title: String(ev.title || '').slice(0, 200).trim(), note: String(ev.note || '').slice(0, 2000),
          cat: CATS[ev.cat] ? ev.cat : 'standard', allDay: !!ev.allDay, start: String(ev.start || ''), end: String(ev.end || ev.start || ''),
          tz: ev.allDay ? null : String(ev.tz || 'UTC'), rrule: null, exdates: [], created: ev.created || null, modified: ev.modified || null,
          seq: Math.max(0, parseInt(ev.seq, 10) || 0), x: {} };
        if (!o.uid || !o.title) return null;
        if (o.allDay) { if (!parseDate(o.start) || !parseDate(o.end) || o.end < o.start) return null; }
        else if (!parseDT(o.start) || !parseDT(o.end) || o.end < o.start || !validZone(o.tz)) return null;
        if (ev.rrule && FREQS.indexOf(ev.rrule.freq) >= 0) {
          o.rrule = { freq: ev.rrule.freq, interval: Math.min(99, Math.max(1, parseInt(ev.rrule.interval, 10) || 1)), until: parseDate(ev.rrule.until) ? ev.rrule.until : null };
          if (o.rrule.until && o.rrule.until < o.start.slice(0, 10)) return null;
        }
        if (Array.isArray(ev.exdates)) o.exdates = ev.exdates.filter(function (d) { return !!parseDate(d); }).slice(0, 1000);
        if (ev.x && typeof ev.x === 'object') ['LOCATION', 'URL'].forEach(function (k) { if (typeof ev.x[k] === 'string') o.x[k] = ev.x[k].slice(0, 2000); });
        return o;
      }

      // ---- Vorkommen im Zeitraum [von, bis] (Tagesnummern der Anzeige-Zone) ----
      function nth(freq, step, s, k) { // k-tes Vorkommen ab Start s = [J, M, T]; null, wenn es den Tag nicht gibt (31., 29.02.)
        if (freq === 'DAILY' || freq === 'WEEKLY') return ZRCal.ymd(dnOf(s) + k * step * (freq === 'WEEKLY' ? 7 : 1));
        var mm = freq === 'MONTHLY' ? (s[1] - 1) + k * step : s[1] - 1, yy = s[0] + (freq === 'YEARLY' ? k * step : Math.floor(mm / 12));
        mm = ((mm % 12) + 12) % 12 + 1;
        return s[2] <= daysIn(yy, mm) ? [yy, mm, s[2]] : null;
      }
      function expand(ev, from, to, zone, limit) {
        var out = [], allDay = ev.allDay, s = allDay ? parseDate(ev.start) : parseDT(ev.start), e = allDay ? parseDate(ev.end) : parseDT(ev.end);
        if (!s || !e) return out;
        var durDays = allDay ? dnOf(e) - dnOf(s) : 0, durMs = allDay ? 0 : wallToUtc(ev.tz, e[0], e[1], e[2], e[3], e[4]) - wallToUtc(ev.tz, s[0], s[1], s[2], s[3], s[4]);
        var r = ev.rrule, step = r ? r.interval : 1, freq = r ? r.freq : null, until = r && r.until ? dnOf(parseDate(r.until)) : Infinity;
        var spanDays = Math.ceil(allDay ? durDays : durMs / 864e5) + 2, k0 = 0;
        if (freq === 'DAILY') k0 = Math.floor((from - spanDays - dnOf(s)) / step);
        if (freq === 'WEEKLY') k0 = Math.floor((from - spanDays - dnOf(s)) / (7 * step));
        if (freq === 'MONTHLY') { var f = ZRCal.ymd(from - spanDays); k0 = Math.floor(((f[0] - s[0]) * 12 + f[1] - s[1] - 1) / step); }
        if (freq === 'YEARLY') k0 = Math.floor((ZRCal.ymd(from - spanDays)[0] - s[0] - 1) / step);
        k0 = Math.max(0, k0);
        for (var k = k0, guard = 0; guard < (limit || 5000); k++, guard++) {
          var o = freq ? nth(freq, step, s, k) : (k === 0 ? s : null);
          if (!freq && k > 0) break;
          if (!o) continue;
          var od = dnOf(o);
          if (od > until || od > to + 2) break;
          var occ = isoDate(o[0], o[1], o[2]);
          if (ev.exdates.indexOf(occ) >= 0) continue;
          var item = { uid: ev.uid, occ: occ, allDay: allDay };
          if (allDay) { item.s = od; item.e = od + durDays; }
          else {
            item.t0 = wallToUtc(ev.tz, o[0], o[1], o[2], s[3], s[4]); item.t1 = item.t0 + durMs;
            var a = wallOf(zone, item.t0), b = wallOf(zone, Math.max(item.t0, item.t1 - 1));
            item.s = ZRCal.dn(a[0], a[1], a[2]); item.e = ZRCal.dn(b[0], b[1], b[2]);
          }
          if (item.e < from || item.s > to) continue;
          out.push(item);
        }
        return out;
      }

      // ---- iCalendar schreiben ----
      function esc(t) { return String(t).replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r\n|\r|\n/g, '\\n'); }
      function fold(line) { // höchstens 75 Byte je Zeile, UTF-8-Zeichen bleiben ganz
        var out = [], cur = '', bytes = 0, max = 75;
        for (var ch of line) {
          var b = new TextEncoder().encode(ch).length;
          if (bytes + b > max) { out.push(cur); cur = ' '; bytes = 1; max = 75; }
          cur += ch; bytes += b;
        }
        out.push(cur);
        return out.join('\r\n');
      }
      function utcStamp(ms) { var d = new Date(ms); return pad(d.getUTCFullYear(), 4) + pad(d.getUTCMonth() + 1) + pad(d.getUTCDate()) + 'T' + pad(d.getUTCHours()) + pad(d.getUTCMinutes()) + pad(d.getUTCSeconds()) + 'Z'; }
      function icsDate(s) { return s.replace(/-/g, ''); }
      function icsLocal(s) { return s.replace(/-/g, '').replace(':', '') + '00'; }
      function offStr(min) { var a = Math.abs(min); return (min < 0 ? '-' : '+') + pad(Math.floor(a / 60)) + pad(a % 60); }
      function tzName(zone, ms) { try { var p = new Intl.DateTimeFormat('en-GB', { timeZone: zone, timeZoneName: 'short' }).formatToParts(new Date(ms)).find(function (x) { return x.type === 'timeZoneName'; }); return p ? p.value : ''; } catch (e) { return ''; } }
      // VTIMEZONE aus den Umstellungen der Zone: als Jahresregel, wenn sie jedes Jahr gleich ist, sonst einzeln aufgezählt
      function vtimezone(zone, y0, y1) {
        var tr = [];
        for (var n = ZRCal.dn(y0, 1, 1); n <= ZRCal.dn(y1, 12, 31); n++) {
          var t = n * 864e5 + 12 * 36e5, prev = offsetMin(zone, t - 864e5), cur = offsetMin(zone, t);
          if (prev === cur) continue;
          var h = t - 864e5;
          while (offsetMin(zone, h + 36e5) === prev) h += 36e5;
          var at = h + 36e5;
          while (offsetMin(zone, at - 60000) !== prev) at -= 60000; // auf die Minute genau
          tr.push({ t: at, from: prev, to: cur });
        }
        var L = ['BEGIN:VTIMEZONE', 'TZID:' + zone];
        if (!tr.length) {
          var o = offsetMin(zone, Date.UTC(y0, 0, 1));
          L.push('BEGIN:STANDARD', 'TZOFFSETFROM:' + offStr(o), 'TZOFFSETTO:' + offStr(o), 'DTSTART:19700101T000000', 'END:STANDARD', 'END:VTIMEZONE');
          return L;
        }
        function local(x) { var d = new Date(x.t + x.from * 60000); return { y: d.getUTCFullYear(), m: d.getUTCMonth() + 1, d: d.getUTCDate(), wd: d.getUTCDay(), hm: pad(d.getUTCHours()) + pad(d.getUTCMinutes()),
          str: pad(d.getUTCFullYear(), 4) + pad(d.getUTCMonth() + 1) + pad(d.getUTCDate()) + 'T' + pad(d.getUTCHours()) + pad(d.getUTCMinutes()) + '00' }; }
        var groups = { DAYLIGHT: tr.filter(function (x) { return x.to > x.from; }), STANDARD: tr.filter(function (x) { return x.to < x.from; }) };
        var DAYS = ['SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA'];
        Object.keys(groups).forEach(function (kind) {
          var g = groups[kind];
          if (!g.length) return;
          var ls = g.map(local), f = ls[0];
          var last = ls.every(function (x) { return x.d + 7 > daysIn(x.y, x.m); }), nthW = Math.ceil(f.d / 7);
          var same = ls.every(function (x, i) { return x.m === f.m && x.hm === f.hm && x.wd === f.wd && g[i].from === g[0].from && g[i].to === g[0].to; });
          var rule = same && (last ? 'RRULE:FREQ=YEARLY;BYMONTH=' + f.m + ';BYDAY=-1' + DAYS[f.wd] : ls.every(function (x) { return Math.ceil(x.d / 7) === nthW; }) ? 'RRULE:FREQ=YEARLY;BYMONTH=' + f.m + ';BYDAY=' + nthW + DAYS[f.wd] : null);
          (rule ? [0] : g.map(function (x, i) { return i; })).forEach(function (i) {
            L.push('BEGIN:' + kind, 'TZOFFSETFROM:' + offStr(g[i].from), 'TZOFFSETTO:' + offStr(g[i].to));
            var nm = tzName(zone, g[i].t + 60000); if (nm) L.push('TZNAME:' + esc(nm));
            L.push('DTSTART:' + ls[i].str);
            if (rule) L.push(rule);
            L.push('END:' + kind);
          });
        });
        L.push('END:VTIMEZONE');
        return L;
      }
      function toIcs(events, opts) {
        opts = opts || {};
        var now = opts.now || Date.now(), L = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//schelter87//Zeitrechner//' + (opts.lang || 'DE'), 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH'];
        if (opts.name) L.push('X-WR-CALNAME:' + esc(opts.name));
        var zones = {}, thisYear = new Date(now).getUTCFullYear();
        events.forEach(function (ev) { if (!ev.allDay) { var y = +ev.start.slice(0, 4), z = zones[ev.tz] || [y, y]; zones[ev.tz] = [Math.min(z[0], y), Math.max(z[1], y)]; } });
        Object.keys(zones).sort().forEach(function (z) { L = L.concat(vtimezone(z, zones[z][0] - 1, Math.max(zones[z][1], thisYear) + 1)); }); // ein Jahr früher, damit jeder Termin nach dem ersten DTSTART liegt
        events.forEach(function (ev) {
          L.push('BEGIN:VEVENT', 'UID:' + esc(ev.uid), 'DTSTAMP:' + utcStamp(now));
          if (ev.created) L.push('CREATED:' + utcStamp(Date.parse(ev.created)));
          if (ev.modified) L.push('LAST-MODIFIED:' + utcStamp(Date.parse(ev.modified)));
          if (ev.seq) L.push('SEQUENCE:' + ev.seq);
          L.push('SUMMARY:' + esc(ev.title));
          if (ev.allDay) {
            var e = parseDate(ev.end), nx = ZRCal.ymd(dnOf(e) + 1);
            L.push('DTSTART;VALUE=DATE:' + icsDate(ev.start), 'DTEND;VALUE=DATE:' + icsDate(isoDate(nx[0], nx[1], nx[2])));
          } else {
            L.push('DTSTART;TZID=' + ev.tz + ':' + icsLocal(ev.start), 'DTEND;TZID=' + ev.tz + ':' + icsLocal(ev.end));
          }
          if (ev.rrule) {
            var rr = 'RRULE:FREQ=' + ev.rrule.freq + (ev.rrule.interval > 1 ? ';INTERVAL=' + ev.rrule.interval : '');
            if (ev.rrule.until) {
              if (ev.allDay) rr += ';UNTIL=' + icsDate(ev.rrule.until);
              else { var u = parseDate(ev.rrule.until), st = parseDT(ev.start); rr += ';UNTIL=' + utcStamp(wallToUtc(ev.tz, u[0], u[1], u[2], st[3], st[4])); }
            }
            L.push(rr);
          }
          ev.exdates.forEach(function (d) { L.push(ev.allDay ? 'EXDATE;VALUE=DATE:' + icsDate(d) : 'EXDATE;TZID=' + ev.tz + ':' + icsDate(d) + 'T' + icsLocal(ev.start).slice(9)); });
          if (ev.note) L.push('DESCRIPTION:' + esc(ev.note));
          if (ev.x.LOCATION) L.push('LOCATION:' + esc(ev.x.LOCATION));
          if (ev.x.URL) L.push('URL:' + ev.x.URL.replace(/[\r\n]/g, ''));
          L.push('CATEGORIES:' + esc(CATS[ev.cat][opts.lang === 'EN' ? 1 : 0]));
          if (ev.allDay) L.push('TRANSP:TRANSPARENT');
          L.push('END:VEVENT');
        });
        L.push('END:VCALENDAR');
        return L.map(fold).join('\r\n') + '\r\n';
      }

      // ---- iCalendar lesen ----
      // Windows-Zonennamen (Outlook) → IANA
      var WIN = { 'W. Europe': 'Europe/Berlin', 'Central Europe': 'Europe/Budapest', 'Central European': 'Europe/Warsaw', 'Romance': 'Europe/Paris',
        'GMT': 'Europe/London', 'Greenwich': 'Atlantic/Reykjavik', 'E. Europe': 'Europe/Chisinau', 'FLE': 'Europe/Kyiv', 'GTB': 'Europe/Bucharest',
        'Russian': 'Europe/Moscow', 'Turkey': 'Europe/Istanbul', 'Israel': 'Asia/Jerusalem', 'Egypt': 'Africa/Cairo', 'South Africa': 'Africa/Johannesburg',
        'Arabian': 'Asia/Dubai', 'Pakistan': 'Asia/Karachi', 'India': 'Asia/Kolkata', 'SE Asia': 'Asia/Bangkok', 'China': 'Asia/Shanghai', 'Singapore': 'Asia/Singapore',
        'Taipei': 'Asia/Taipei', 'Tokyo': 'Asia/Tokyo', 'Korea': 'Asia/Seoul', 'W. Australia': 'Australia/Perth', 'E. Australia': 'Australia/Brisbane',
        'AUS Eastern': 'Australia/Sydney', 'New Zealand': 'Pacific/Auckland', 'Hawaiian': 'Pacific/Honolulu', 'Alaskan': 'America/Anchorage',
        'Pacific': 'America/Los_Angeles', 'US Mountain': 'America/Phoenix', 'Mountain': 'America/Denver', 'Central': 'America/Chicago',
        'Central Standard Time (Mexico)': 'America/Mexico_City', 'Canada Central': 'America/Regina', 'Eastern': 'America/New_York', 'Atlantic': 'America/Halifax',
        'SA Pacific': 'America/Bogota', 'Argentina': 'America/Argentina/Buenos_Aires', 'E. South America': 'America/Sao_Paulo', 'UTC': 'UTC', 'Coordinated Universal': 'UTC' };
      function winZone(id) { var k = id.replace(/ Standard Time$/, '').replace(/ Time$/, ''); return WIN[id] || WIN[k] || null; }
      function unfold(text) { return text.replace(/^\uFEFF/, '').replace(/\r\n|\r/g, '\n').replace(/\n[ \t]/g, '').split('\n'); }
      function parseLine(line) { // NAME;PARAM=WERT;PARAM="WE:RT":WERT
        var i = 0, name = '', params = {}, inQ = false;
        while (i < line.length && /[A-Za-z0-9-]/.test(line[i])) name += line[i++];
        while (line[i] === ';') {
          i++; var pn = '', pv = '';
          while (i < line.length && line[i] !== '=' && line[i] !== ':' && line[i] !== ';') pn += line[i++];
          if (line[i] === '=') { i++; while (i < line.length && (inQ || (line[i] !== ':' && line[i] !== ';'))) { if (line[i] === '"') inQ = !inQ; else pv += line[i]; i++; } }
          params[pn.toUpperCase()] = pv;
        }
        if (line[i] !== ':' || !name) return null;
        return { name: name.toUpperCase(), params: params, value: line.slice(i + 1) };
      }
      function unesc(t) { return t.replace(/\\([\\;,nN])/g, function (m, c) { return c === 'n' || c === 'N' ? '\n' : c; }); }
      // Zeitangabe → { date: [J,M,T], time: [h,min] | null, utc: bool, tzid }
      function parseIcsTime(p) {
        var r = /^(\d{4})(\d{2})(\d{2})(?:T(\d{2})(\d{2})(\d{2})(Z)?)?$/.exec(p.value.trim());
        if (!r || !validYmd(+r[1], +r[2], +r[3])) return null;
        var dateOnly = !r[4] || p.params.VALUE === 'DATE';
        return { date: [+r[1], +r[2], +r[3]], time: dateOnly ? null : [+r[4], +r[5]], utc: !!r[7], tzid: p.params.TZID || null };
      }
      function parseVtz(lines) { // Fremde VTIMEZONE (z. B. Outlook mit Anzeigenamen) auf eine passende IANA-Zone abbilden
        var std = null, dst = null, cur = null;
        lines.forEach(function (l) {
          if (l === 'BEGIN:STANDARD') cur = std = {}; else if (l === 'BEGIN:DAYLIGHT') cur = dst = {};
          else if (/^END:(STANDARD|DAYLIGHT)/.test(l)) cur = null;
          else if (cur) { var p = parseLine(l); if (p) cur[p.name] = p.value; }
        });
        if (!std || !std.TZOFFSETTO) return null;
        var m = /^([+-])(\d{2})(\d{2})$/.exec(std.TZOFFSETTO); if (!m) return null;
        var off = (m[1] === '-' ? -1 : 1) * (+m[2] * 60 + +m[3]);
        var rule = dst && dst.RRULE ? dst.RRULE.replace(/;?WKST=[A-Z]+/, '') : '';
        if (!dst) { var h = off / 60; return Number.isInteger(h) && Math.abs(h) <= 12 ? (h === 0 ? 'UTC' : 'Etc/GMT' + (h > 0 ? '-' : '+') + Math.abs(h)) : null; }
        var eu = /BYMONTH=3/.test(rule) && /BYDAY=-1SU/.test(rule), us = /BYMONTH=3/.test(rule) && /BYDAY=2SU/.test(rule);
        if (eu) return { 0: 'Europe/London', 60: 'Europe/Berlin', 120: 'Europe/Helsinki' }[off] || null;
        if (us) return { '-300': 'America/New_York', '-360': 'America/Chicago', '-420': 'America/Denver', '-480': 'America/Los_Angeles' }[off] || null;
        return null;
      }
      function fromIcs(text, zone, newUid) {
        var res = { events: [], errors: [], warnings: [], skipped: 0 };
        if (typeof text !== 'string' || text.length > MAX_BYTES) { res.fatal = 'size'; return res; }
        var lines = unfold(text);
        if (!lines.some(function (l) { return /^BEGIN:VCALENDAR\s*$/i.test(l); })) { res.fatal = 'format'; return res; }
        var tzmap = {}, i, cur = null, inner = 0, vtz = null, overrides = [];
        for (i = 0; i < lines.length; i++) {
          var l = lines[i].replace(/\s+$/, '');
          if (l === 'BEGIN:VTIMEZONE') { vtz = []; continue; }
          if (vtz) { if (l === 'END:VTIMEZONE') { var id = (vtz.map(parseLine).find(function (p) { return p && p.name === 'TZID'; }) || {}).value; if (id) tzmap[id] = parseVtz(vtz); vtz = null; } else vtz.push(l); continue; }
          if (l === 'BEGIN:VEVENT') { cur = { props: [], line: i + 1 }; inner = 0; continue; }
          if (!cur) continue;
          if (/^BEGIN:/.test(l)) { inner++; continue; }               // z. B. VALARM: wird nicht übernommen
          if (/^END:/.test(l) && l !== 'END:VEVENT') { inner--; continue; }
          if (l === 'END:VEVENT') { if (res.events.length + overrides.length >= MAX_EVENTS) { res.skipped++; cur = null; continue; } handle(cur); cur = null; continue; }
          if (inner === 0) { var p = parseLine(l); if (p) cur.props.push(p); }
        }
        function zoneFor(t, w) {
          if (t.utc) return { utc: true };
          if (!t.tzid) return { zone: zone };                         // schwebende Ortszeit → Gerätezone
          var z = validZone(t.tzid) ? t.tzid : winZone(t.tzid) || tzmap[t.tzid];
          if (z && validZone(z)) return { zone: z };
          w.push('tz'); return { zone: zone };
        }
        function toLocal(t, w) { // → { zone, wall: [J,M,T,h,min] }
          var z = zoneFor(t, w);
          if (z.utc) { var ms = Date.UTC(t.date[0], t.date[1] - 1, t.date[2], t.time[0], t.time[1]), a = wallOf(zone, ms); return { zone: zone, wall: [a[0], a[1], a[2], a[3], a[4]] }; }
          return { zone: z.zone, wall: [t.date[0], t.date[1], t.date[2], t.time[0], t.time[1]] };
        }
        function handle(c) {
          var P = {}, ex = [], w = [];
          c.props.forEach(function (p) { if (p.name === 'EXDATE') ex.push(p); else if (!P[p.name]) P[p.name] = p; });
          if (P.STATUS && /CANCELLED/i.test(P.STATUS.value)) { res.skipped++; return; }
          var st = P.DTSTART && parseIcsTime(P.DTSTART);
          if (!st) { res.errors.push({ line: c.line, why: 'dtstart' }); return; }
          var ev = { uid: P.UID ? unesc(P.UID.value).trim() : '', title: P.SUMMARY ? unesc(P.SUMMARY.value).trim() : '', note: P.DESCRIPTION ? unesc(P.DESCRIPTION.value) : '',
            seq: P.SEQUENCE ? parseInt(P.SEQUENCE.value, 10) || 0 : 0, x: {}, exdates: [] };
          if (!ev.title) ev.title = '–';
          ev.noUid = !ev.uid;
          if (!ev.uid) ev.uid = newUid();
          var lm = P['LAST-MODIFIED'] || P.DTSTAMP;
          if (lm) { var t = parseIcsTime(lm); if (t && t.time) ev.modified = new Date(Date.UTC(t.date[0], t.date[1] - 1, t.date[2], t.time[0], t.time[1])).toISOString(); }
          if (P.CREATED) { var tc = parseIcsTime(P.CREATED); if (tc && tc.time) ev.created = new Date(Date.UTC(tc.date[0], tc.date[1] - 1, tc.date[2], tc.time[0], tc.time[1])).toISOString(); }
          if (P.CATEGORIES) {
            var names = unesc(P.CATEGORIES.value).split(',').map(function (s) { return s.trim().toLowerCase(); });
            ev.cat = Object.keys(CATS).find(function (k) { return names.indexOf(CATS[k][0].toLowerCase()) >= 0 || names.indexOf(CATS[k][1].toLowerCase()) >= 0 || names.indexOf(k) >= 0; }) || 'standard';
          }
          if (P.LOCATION) ev.x.LOCATION = unesc(P.LOCATION.value);
          if (P.URL) ev.x.URL = P.URL.value;
          var en = P.DTEND && parseIcsTime(P.DTEND);
          if (!st.time) {
            ev.allDay = true; ev.start = isoDate(st.date[0], st.date[1], st.date[2]);
            var last = en && !en.time ? dnOf(en.date) - 1 : dnOf(st.date);
            if (!en && P.DURATION) { var dd = /P(\d+)D/.exec(P.DURATION.value); if (dd) last = dnOf(st.date) + Math.max(1, +dd[1]) - 1; }
            var ye = ZRCal.ymd(Math.max(last, dnOf(st.date))); ev.end = isoDate(ye[0], ye[1], ye[2]);
          } else {
            var a = toLocal(st, w); ev.allDay = false; ev.tz = a.zone;
            ev.start = isoDate(a.wall[0], a.wall[1], a.wall[2]) + 'T' + pad(a.wall[3]) + ':' + pad(a.wall[4]);
            var endMs;
            var t0 = wallToUtc(a.zone, a.wall[0], a.wall[1], a.wall[2], a.wall[3], a.wall[4]);
            if (en && en.time) { var b = toLocal(en, w); endMs = wallToUtc(b.zone, b.wall[0], b.wall[1], b.wall[2], b.wall[3], b.wall[4]); }
            else if (P.DURATION) { var du = /^P(?:(\d+)W)?(?:(\d+)D)?(?:T(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?)?$/.exec(P.DURATION.value.trim()); endMs = t0 + (du ? (((+du[1] || 0) * 7 + (+du[2] || 0)) * 1440 + (+du[3] || 0) * 60 + (+du[4] || 0)) * 60000 : 0); }
            else endMs = t0;
            if (endMs < t0) endMs = t0;
            var ew = wallOf(a.zone, endMs); ev.end = isoDate(ew[0], ew[1], ew[2]) + 'T' + pad(ew[3]) + ':' + pad(ew[4]);
          }
          if (P.RRULE) {
            var rr = {}; P.RRULE.value.split(';').forEach(function (kv) { var q = kv.split('='); rr[(q[0] || '').toUpperCase()] = q[1] || ''; });
            var sd = parseDate(ev.start.slice(0, 10)), DAYS = ['SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA'], wdS = DAYS[new Date(Date.UTC(sd[0], sd[1] - 1, sd[2])).getUTCDay()];
            var ok = FREQS.indexOf(rr.FREQ) >= 0;
            Object.keys(rr).forEach(function (k) {
              if (['FREQ', 'INTERVAL', 'UNTIL', 'COUNT', 'WKST'].indexOf(k) >= 0) return;
              if (k === 'BYDAY' && rr.FREQ === 'WEEKLY' && rr.BYDAY === wdS) return;
              if (k === 'BYMONTHDAY' && (rr.FREQ === 'MONTHLY' || rr.FREQ === 'YEARLY') && +rr.BYMONTHDAY === sd[2]) return;
              if (k === 'BYMONTH' && rr.FREQ === 'YEARLY' && +rr.BYMONTH === sd[1]) return;
              ok = false;
            });
            if (ok) {
              ev.rrule = { freq: rr.FREQ, interval: Math.max(1, parseInt(rr.INTERVAL, 10) || 1), until: null };
              if (rr.UNTIL) {
                var ut = parseIcsTime({ value: rr.UNTIL, params: {} });
                if (ut) { var ud = ut.date; if (ut.time && ut.utc && !ev.allDay) { var uw = wallOf(ev.tz, Date.UTC(ud[0], ud[1] - 1, ud[2], ut.time[0], ut.time[1])); ud = [uw[0], uw[1], uw[2]]; } ev.rrule.until = isoDate(ud[0], ud[1], ud[2]); }
              }
              if (rr.COUNT && !ev.rrule.until) { // Anzahl → Enddatum
                var n = Math.max(1, Math.min(5000, parseInt(rr.COUNT, 10) || 1)), got = 0, kk = 0, lastO = sd;
                while (got < n && kk < 20000) { var o = nth(rr.FREQ, ev.rrule.interval, sd, kk++); if (o) { got++; lastO = o; } }
                ev.rrule.until = isoDate(lastO[0], lastO[1], lastO[2]);
              }
            } else w.push('rrule');
          }
          ex.forEach(function (p) {
            p.value.split(',').forEach(function (v) {
              var t = parseIcsTime({ value: v, params: p.params });
              if (!t) return;
              var d = t.date;
              if (t.time && !ev.allDay) { var lt = toLocal(t, w); if (t.utc || lt.zone !== ev.tz) { var ms = wallToUtc(lt.zone, lt.wall[0], lt.wall[1], lt.wall[2], lt.wall[3], lt.wall[4]), ww = wallOf(ev.tz, ms); d = [ww[0], ww[1], ww[2]]; } }
              ev.exdates.push(isoDate(d[0], d[1], d[2]));
            });
          });
          if (P['RECURRENCE-ID']) { // geänderter Einzeltermin einer Serie: als eigener Termin, in der Serie ausgelassen
            var rid = parseIcsTime(P['RECURRENCE-ID']);
            if (rid) overrides.push({ uid: ev.uid, date: isoDate(rid.date[0], rid.date[1], rid.date[2]) });
            ev.uid = ev.uid + '-' + (rid ? isoDate(rid.date[0], rid.date[1], rid.date[2]) : 'x');
            ev.rrule = null;
          }
          var cl = clean(ev);
          if (!cl) { res.errors.push({ line: c.line, why: 'invalid' }); return; }
          cl.noUid = ev.noUid;
          w.forEach(function (x) { res.warnings.push({ line: c.line, why: x, title: cl.title }); });
          res.events.push(cl);
        }
        overrides.forEach(function (o) { var m = res.events.find(function (e) { return e.uid === o.uid; }); if (m && m.exdates.indexOf(o.date) < 0) m.exdates.push(o.date); });
        return res;
      }

      // ---- Import zusammenführen: gleiche UID → aktualisieren, wenn neuer (SEQUENCE, dann LAST-MODIFIED) ----
      function merge(list, incoming) {
        var out = list.slice(), r = { added: 0, updated: 0, dup: 0 };
        incoming.forEach(function (ev) {
          var i = out.findIndex(function (e) { return e.uid === ev.uid; });
          if (i < 0 && ev.noUid) i = out.findIndex(function (e) { return e.title === ev.title && e.start === ev.start && e.end === ev.end && e.allDay === ev.allDay; });
          var clean_ = Object.assign({}, ev); delete clean_.noUid;
          if (i < 0) { out.push(clean_); r.added++; return; }
          var old = out[i], newer = ev.seq !== old.seq ? ev.seq > old.seq : (ev.modified || '') > (old.modified || '');
          if (ev.noUid || !newer) { r.dup++; return; }
          clean_.uid = old.uid; out[i] = clean_; r.updated++;
        });
        r.events = out;
        return r;
      }

      // ---- Hinweis für iPhone/iPad/Safari: nur im Browser, nicht als installierte App, nicht in Datei oder Exe ----
      function appleHint(env) {
        if (!/^https?:$/.test(env.protocol || '') || env.standalone) return false;
        var ua = env.ua || '';
        var ios = /iPhone|iPad|iPod/.test(ua) || (env.platform === 'MacIntel' && (env.touch || 0) > 1);
        var macSafari = /Macintosh/.test(ua) && /Safari\//.test(ua) && !/Chrome|Chromium|CriOS|FxiOS|Edg|OPR|Firefox|Electron/.test(ua);
        return ios ? 'ios' : macSafari ? 'mac' : false;
      }
      return { CATS: CATS, FREQS: FREQS, MAX_EVENTS: MAX_EVENTS, MAX_BYTES: MAX_BYTES, clean: clean, expand: expand, toIcs: toIcs, fromIcs: fromIcs, merge: merge,
        wallToUtc: wallToUtc, wallOf: wallOf, offsetMin: offsetMin, validZone: validZone, vtimezone: vtimezone, fold: fold, appleHint: appleHint,
        parseDate: parseDate, parseDT: parseDT, isoDate: isoDate };
    })();
    // OWNENGINE:END

    // ---- Oberfläche: Monatsansicht im Fenster (wie der Rechner: PC mittig, Handy von unten) ----
    var L = STR.li; // 0 = Deutsch, 1 = Englisch (Index in den zweisprachigen Namen)
    var KEY_REGION = 'zeitrechner-cal-region', KEY_VARIANT = 'zeitrechner-cal-variant', KEY_KINDS = 'zeitrechner-cal-kinds';
    var KINDS = ['hol', 'once', 'school', 'spec', 'own'];
    var SYM = { hol: '■', part: '◧', state: '▲', once: '★', school: '▬', spec: '◆', own: '●' };
    function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
    function put(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
    function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
    var zone = 'UTC';
    try { zone = Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC'; } catch (e) { /* UTC */ }
    // Vorauswahl ohne GPS und ohne Internet: nur aus der Zeitzone des Geräts
    var TZ_COUNTRY = { 'Europe/Berlin': 'DE', 'Europe/Busingen': 'DE', 'Europe/Vienna': 'AT', 'Europe/Zurich': 'CH' };
    // Region, Schulart/Gebiet und eingeschaltete Arten aus dem Speicher lesen
    function readRegion() {
      var r = get(KEY_REGION) || TZ_COUNTRY[zone] || 'none';
      return r !== 'none' && !STR.countries[r.split('-')[0]] ? 'none' : r;
    }
    function readKinds() { try { var a = JSON.parse(get(KEY_KINDS)); if (a && Array.isArray(a.k)) a = a.k; else if (Array.isArray(a)) a = a.concat('own'); if (Array.isArray(a)) return KINDS.filter(function (k) { return a.indexOf(k) >= 0; }); } catch (e) {} return KINDS.slice(); }
    var region = readRegion();
    var variant = get(KEY_VARIANT);
    var kinds = readKinds();
    var DATA = null;
    function data() {
      if (DATA) return DATA;
      DATA = window.ZR_CALDATA || null; // aus caldata.js
      return DATA;
    }
    var today = function () { var t = new Date(); return ZRCal.dn(t.getFullYear(), t.getMonth() + 1, t.getDate()); };
    var sel = today(), view = ZRCal.ymd(sel).slice(0, 2), opener = null;
    var fFull = new Intl.DateTimeFormat(STR.locale, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
    var fShort = new Intl.DateTimeFormat(STR.locale, { day: '2-digit', month: '2-digit', year: 'numeric', timeZone: 'UTC' });
    var fMonth = new Intl.DateTimeFormat(STR.locale, { month: 'long', timeZone: 'UTC' });
    var fWd = new Intl.DateTimeFormat(STR.locale, { weekday: 'short', timeZone: 'UTC' }), fWdLong = new Intl.DateTimeFormat(STR.locale, { weekday: 'long', timeZone: 'UTC' });
    var date = function (n) { return new Date(n * 864e5); };
    var MIN_Y = 1900, MAX_Y = 2100;

    // Einbau: als Fenster (dialog) in Zeitrechner.html/TimeConverter.html oder als eigene Seite (kalender.html, <main id="zrCalPage">)
    var HOST = document.getElementById('zrCalPage'), PAGE = !!HOST;
    var KEY_BIG = 'zeitrechner-cal-big', big = !PAGE && get(KEY_BIG) === '1'; // Fenster „Groß“ (nur ab 900 px wirksam)
    var dlg = document.createElement(PAGE ? 'section' : 'dialog');
    dlg.className = PAGE ? 'cal cal-page' : 'cal no-print';
    dlg.setAttribute('aria-labelledby', 'calTitle');
    var months = '', years = '';
    for (var m = 1; m <= 12; m++) months += '<option value="' + m + '">' + esc(fMonth.format(date(ZRCal.dn(2000, m, 1)))) + '</option>';
    for (var y = MIN_Y; y <= MAX_Y; y++) years += '<option value="' + y + '">' + y + '</option>';
    var head = '<th scope="col" class="cal-kw-h"><abbr title="' + esc(STR.weekLong) + '">' + esc(STR.week) + '</abbr></th>';
    for (var w = 0; w < 7; w++) { var dd = date(ZRCal.dn(2024, 1, 1 + w)); head += '<th scope="col"><abbr title="' + esc(fWdLong.format(dd)) + '">' + esc(fWd.format(dd).replace('.', '')) + '</abbr></th>'; }
    var kindBoxes = KINDS.map(function (k) { return '<label><input type="checkbox" data-kind="' + k + '"> ' + esc(STR.kind[k]) + '</label>'; }).join('');
    dlg.innerHTML =
      '<div class="cal-box">'
      + '<div class="cal-head">'
      + (PAGE ? '<h1 class="cal-title" id="calTitle"><span aria-hidden="true">📅 </span><span class="cal-title-txt">' + esc(STR.title) + '</span></h1>'
        : '<h2 class="cal-title" id="calTitle"><span aria-hidden="true">📅 </span><span class="cal-title-txt">' + esc(STR.title) + '</span></h2>'
        + '<button type="button" class="ghost cal-big-btn" data-act="big" aria-pressed="false" title="' + esc(STR.bigTitle) + '" hidden><span aria-hidden="true">⛶ </span>' + esc(STR.big) + '</button>')
      + '<button type="button" class="ghost cal-set-btn" data-act="settings" aria-expanded="false" aria-controls="calSet"><span aria-hidden="true">⚙ </span>' + esc(STR.settings) + '</button>'
      + '<button type="button" class="ghost cal-add-top" data-act="new" title="' + esc(STR.addTitle) + '">' + esc(STR.add) + '</button>'
      + (PAGE ? '<button type="button" class="ghost cal-print-btn" data-act="print" title="' + esc(STR.printTitle) + '"><span aria-hidden="true">🖨 </span>' + esc(STR.print) + '</button>'
        : '<button type="button" class="cal-x" data-act="close" aria-label="' + esc(STR.close) + '" title="' + esc(STR.closeTitle) + '">×</button>')
      + '</div>'
      + '<div class="cal-scroll">'
      + '<div class="cal-main">'
      + '<div class="cal-set" id="calSet" hidden>'
      + '<label>' + esc(STR.country) + ' <select data-f="country"><option value="DE">' + esc(STR.countries.DE) + '</option><option value="AT">' + esc(STR.countries.AT) + '</option><option value="CH">' + esc(STR.countries.CH) + '</option><option value="none">' + esc(STR.noRegion) + '</option></select></label>'
      + '<label data-w="sub"><span data-f="subLabel"></span> <select data-f="sub"></select></label>'
      + '<label data-w="variant"><span>' + esc(STR.variant) + '</span> <select data-f="variant"></select></label>'
      + '<fieldset><legend>' + esc(STR.show) + '</legend>' + kindBoxes + '</fieldset>'
      + '</div>'
      + '<div class="cal-ios" role="note" hidden></div>'
      + '<div class="cal-nav">'
      + '<button type="button" class="ghost" data-act="prev" aria-label="' + esc(STR.prev) + '" title="' + esc(STR.prev) + '">‹</button>'
      + '<select data-f="month" aria-label="' + esc(STR.month) + '">' + months + '</select>'
      + '<select data-f="year" aria-label="' + esc(STR.year) + '">' + years + '</select>'
      + '<button type="button" class="ghost" data-act="next" aria-label="' + esc(STR.next) + '" title="' + esc(STR.next) + '">›</button>'
      + '<button type="button" class="ghost cal-today" data-act="today">' + esc(STR.today) + '</button>'
      + '</div>'
      + '<div class="cal-hint"></div>'
      + '<table class="cal-grid" role="grid" aria-labelledby="calCaption"><caption id="calCaption" class="cal-sr"></caption>'
      + '<thead><tr>' + head + '</tr></thead><tbody></tbody></table>'
      + '<ul class="cal-legend" aria-label="' + esc(STR.legend) + '"></ul>'
      + '<div class="cal-detail"></div>'
      + '<div class="cal-own"></div>'
      + '</div>' + formHtml()
      + '</div></div>';
    (PAGE ? HOST : document.body).appendChild(dlg);
    function q(s) { return dlg.querySelector(s); }
    function isOpen() { return PAGE || dlg.open; } // Kalender sichtbar (Seite oder geöffnetes Fenster)
    var tbody = q('tbody'), setPanel = q('#calSet'), setBtn = q('[data-act="settings"]');
    var fCountry = q('[data-f="country"]'), fSub = q('[data-f="sub"]'), fVariant = q('[data-f="variant"]'), fMonthSel = q('[data-f="month"]'), fYearSel = q('[data-f="year"]');

    // Breite Ansicht (Seite ab 900 px, Fenster „Groß“ ab 900 px): links der Monat mit Text in den Tageszellen,
    // rechts Tag, eigene Einträge und Formular. Gemessen wird in CSS-Pixeln nach dem Zoom der Anzeige-Einstellungen.
    var WIDE_MIN = 900, wide = false;
    function roomy() { var z = parseFloat(getComputedStyle(document.documentElement).zoom); return window.innerWidth / (z > 0 ? z : 1) >= WIDE_MIN; }
    function layout() {
      var r = roomy(), w = r && (PAGE || big);
      if (!PAGE) {
        var bb = q('[data-act="big"]');
        bb.hidden = !r; bb.setAttribute('aria-pressed', String(big));
        dlg.classList.toggle('is-big', w);
      }
      dlg.classList.toggle('cal-wide', w);
      if (w === wide) return false;
      wide = w;
      var main = q('.cal-main');
      if (w) {
        var left = document.createElement('div'), side = document.createElement('div');
        left.className = 'cal-left'; side.className = 'cal-side';
        ['.cal-set', '.cal-ios', '.cal-nav', '.cal-hint', '.cal-grid', '.cal-legend'].forEach(function (x) { left.appendChild(q(x)); });
        side.appendChild(q('.cal-detail')); side.appendChild(q('.cal-own')); side.appendChild(form);
        main.appendChild(left); main.appendChild(side);
      } else {
        var l = q('.cal-left'), sd = q('.cal-side');
        while (l.firstChild) main.appendChild(l.firstChild);
        main.appendChild(q('.cal-detail')); main.appendChild(q('.cal-own'));
        main.parentNode.appendChild(form);
        l.remove(); sd.remove();
      }
      if (!form.hidden) formView(true);
      return true;
    }
    // Formular zeigen (true) oder Monatsansicht (false); in der breiten Ansicht bleibt der Monat sichtbar
    function formView(on) {
      q('.cal-main').hidden = on && !wide;
      q('.cal-detail').hidden = on && wide; q('.cal-own').hidden = on && wide;
      q('[data-act="new"]').hidden = on; form.hidden = !on;
    }
    function cc() { return region === 'none' ? null : region.split('-')[0]; }
    function sub() { return region.split('-')[1] || ''; }
    function variants() { var i = ZRCal.schoolInfo(data(), region); return i ? i.variants : []; }
    function currentVariant() {
      var d = data(), r = d && d.r[region];
      if (!r) return '';
      var keys = r.v.map(function (v) { return v[0]; });
      return variant !== null && (variant === '' ? r.d.split(' ').some(function (x) { return !x.split('.')[3]; }) : keys.indexOf(variant) >= 0) ? variant : r.def;
    }
    // Einträge im sichtbaren Zeitraum, je Tag
    function collect(from, to) {
      var map = {}, c = cc();
      function add(e) { for (var n = Math.max(e.s, from); n <= Math.min(e.e, to); n++) (map[n] = map[n] || []).push(e); }
      var y1 = ZRCal.ymd(from)[0], y2 = ZRCal.ymd(to)[0];
      for (var yy = y1; yy <= y2; yy++) {
        if (c && (kinds.indexOf('hol') >= 0 || kinds.indexOf('once') >= 0)) ZRCal.holidays(yy, region).forEach(function (e) {
          if (kinds.indexOf(e.k === 'once' ? 'once' : 'hol') >= 0) add(e);
        });
        if (kinds.indexOf('spec') >= 0) ZRCal.specials(yy, c, zone).forEach(add);
      }
      if (kinds.indexOf('school') >= 0 && sub()) ZRCal.school(data(), region, currentVariant(), from, to).forEach(add);
      if (kinds.indexOf('own') >= 0) ownOccurrences(from, to).forEach(add);
      return map;
    }
    var ORDER = { once: 0, hol: 1, part: 2, state: 3, own: 4, school: 5, spec: 6 };
    function sortEv(list) { return (list || []).slice().sort(function (a, b) { return ORDER[a.k] - ORDER[b.k]; }); }
    function regionName() { var c = cc(); return c ? (sub() ? STR.subs[c][sub()] : STR.countries[c]) : ''; }

    function renderSettings() {
      var c = cc();
      fCountry.value = c || 'none';
      var subW = q('[data-w="sub"]'), varW = q('[data-w="variant"]');
      subW.hidden = !c;
      if (c) {
        q('[data-f="subLabel"]').textContent = STR.subLabel[c];
        var names = STR.subs[c], keys = Object.keys(names).sort(function (a, b) { return names[a].localeCompare(names[b], STR.locale); });
        fSub.innerHTML = '<option value="">' + esc(STR.choose) + '</option>' + keys.map(function (k) { return '<option value="' + k + '">' + esc(names[k]) + '</option>'; }).join('');
        fSub.value = sub();
      }
      var vs = variants(), d = data(), r = d && d.r[region];
      varW.hidden = !vs.length;
      if (vs.length) {
        var hasGeneral = r.d.split(' ').some(function (x) { return !x.split('.')[3]; });
        fVariant.innerHTML = (hasGeneral ? '<option value="">' + esc(STR.variantGeneral) + '</option>' : '')
          + vs.map(function (v) { return '<option value="' + esc(v[0]) + '">' + esc(v[1].split('|')[L]) + '</option>'; }).join('');
        fVariant.value = currentVariant();
      }
      dlg.querySelectorAll('[data-kind]').forEach(function (b) { b.checked = kinds.indexOf(b.dataset.kind) >= 0; });
    }
    function hints(y, from, to) {
      var out = [], c = cc(), info = ZRCal.schoolInfo(data(), region);
      if (!c) out.push(STR.hintNone);
      else if (!sub()) out.push(STR.hintSub[c]);
      if (c && y < ZRCal.FIRST_YEAR) out.push(STR.hintOld);
      if (c === 'CH') out.push(STR.hintCH);
      if (sub() && kinds.indexOf('school') >= 0) {
        if (!info) out.push(STR.hintNoSchoolData);
        else if (from > info.to || to < info.from) out.push(STR.hintNoSchool(fShort.format(date(info.from)), fShort.format(date(info.to)), fShort.format(date(ZRCal.dn.apply(null, data().stand.split('-').map(Number))))));
      }
      return out;
    }
    function cellLabel(n, list) {
      var s = fFull.format(date(n));
      if (n === today()) s += ', ' + STR.todayWord;
      (list || []).forEach(function (e) { s += ', ' + e.n[L] + (e.k === 'part' ? ' (' + STR.partShort + ')' : e.k === 'state' ? ' (' + STR.stateShort + ')' : e.k === 'own' ? ' (' + ownTime(e) + ')' : ''); });
      return s;
    }
    function render(focus) {
      var y = view[0], m = view[1], first = ZRCal.dn(y, m, 1), start = first - ZRCal.wd(first), end = start + 41;
      var map = collect(start, end), t = today(), html = '', provisional = false, withItems = PAGE || wide, withMarks = PAGE || !wide;
      for (var r = 0; r < 6; r++) {
        var rowStart = start + 7 * r;
        html += '<tr><th scope="row" class="cal-kw">' + ZRCal.isoWeek(rowStart).w + '</th>';
        for (var c = 0; c < 7; c++) {
          var n = rowStart + c, d = ZRCal.ymd(n), list = sortEv(map[n]), cls = ['cal-day'];
          var ks = {}; list.forEach(function (e) { ks[e.k] = 1; if (e.p && d[1] === m) provisional = true; });
          if (d[1] !== m) cls.push('out');
          if (c >= 5) cls.push('we');
          if (ks.hol || ks.once) cls.push('is-hol'); else if (ks.part || ks.state) cls.push('is-part');
          if (ks.school) cls.push('is-school');
          if (ks.own) { cls.push('is-own'); if (list.some(function (e) { return e.k === 'own' && e.s !== e.e; })) cls.push('is-ownbar'); }
          if (n === t) cls.push('is-today');
          var marks = (ks.once ? SYM.once : '') + (ks.part && !ks.hol ? SYM.part : '') + (ks.state ? SYM.state : '') + (ks.spec ? SYM.spec : '');
          html += '<td role="gridcell" class="' + cls.join(' ') + '" data-n="' + n + '" tabindex="' + (n === sel ? 0 : -1) + '" aria-selected="' + (n === sel) + '"'
            + (n === t ? ' aria-current="date"' : '') + ' aria-label="' + esc(cellLabel(n, list)) + '">'
            + '<span class="cal-num" aria-hidden="true">' + d[2] + '</span>' + (withMarks ? (marks ? '<span class="cal-mk" aria-hidden="true">' + marks + '</span>' : '') + ownMark(list) : '')
            + (withItems ? cellItems(n, list) : '') + '</td>';
        }
        html += '</tr>';
      }
      tbody.innerHTML = html;
      fMonthSel.value = String(m);
      fYearSel.value = String(y);
      q('#calCaption').textContent = fMonth.format(date(first)) + ' ' + y + (regionName() ? ' – ' + regionName() : '');
      var h = hints(y, first, ZRCal.dn(y, m + 1, 1) - 1);
      if (provisional) h.push(STR.hintProv);
      q('.cal-hint').innerHTML = h.map(function (x) { return '<p>' + esc(x) + '</p>'; }).join('');
      // Legende: nur eingeschaltete Arten
      var leg = [];
      if (cc() && kinds.indexOf('hol') >= 0) { leg.push(['hol', STR.legendHol], ['part', STR.legendPart]); if (cc() === 'AT') leg.push(['state', STR.legendState]); }
      if (cc() && kinds.indexOf('once') >= 0) leg.push(['once', STR.legendOnce]);
      if (sub() && kinds.indexOf('school') >= 0) leg.push(['school', STR.legendSchool]);
      if (kinds.indexOf('spec') >= 0) leg.push(['spec', STR.legendSpec]);
      if (kinds.indexOf('own') >= 0) leg.push(['own', STR.legendOwn]);
      q('.cal-legend').innerHTML = leg.map(function (l) { return '<li class="lg-' + l[0] + '"><span class="sym" aria-hidden="true">' + SYM[l[0]] + '</span> ' + esc(l[1]) + '</li>'; }).join('');
      renderDetail(map);
      renderOwn();
      if (focus) { var cell = tbody.querySelector('[data-n="' + sel + '"]'); if (cell) cell.focus(); }
    }
    // Einträge als kurze Zeilen in der Tageszelle (breite Ansicht und Druck); vorgelesen wird die Beschriftung der Zelle
    function cellItems(n, list) {
      var out = [];
      list.forEach(function (e) {
        var t, sym = SYM[e.k], cls = 'ci lg-' + e.k;
        if (e.k === 'school') { if (n !== e.s && ZRCal.wd(n) !== 0) return; t = e.n[L]; } // Ferienname am ersten Tag und montags
        else if (e.k === 'own') { t = (!e.ev.allDay && e.o.s === n ? fHM(zone).format(new Date(e.o.t0)) + ' ' : '') + e.n[L]; sym = catSym(e.ev.cat); cls += ' c-' + e.ev.cat; }
        else t = e.n[L] + (e.k === 'part' ? ' (' + STR.partShort + ')' : '');
        out.push([cls, sym, t]);
      });
      if (!out.length) return '';
      // Druck: höchstens 6 Zeilen je Tag (6 Einträge oder 5 und „+n“), damit ein Monat mit 6 Wochenzeilen auf eine A4-Querformat-Seite passt
      var np = out.length > 6 ? 5 : out.length;
      var h = out.slice(0, np).map(function (x, i) { return '<span class="' + x[0] + (i >= 3 ? ' ci-x' : '') + '"><span class="sym">' + x[1] + '</span>' + esc(x[2]) + '</span>'; }).join('');
      if (out.length > 3) h += '<span class="ci-more ci-more-s">' + esc(STR.more(out.length - 3)) + '</span>'; // Bildschirm: 3 Zeilen
      if (out.length > np) h += '<span class="ci-more ci-more-p">' + esc(STR.more(out.length - np)) + '</span>';
      return '<span class="ci-list" aria-hidden="true">' + h + '</span>';
    }
    function renderDetail(map) {
      var list = sortEv(map[sel]), wk = ZRCal.isoWeek(sel);
      var html = '<div class="cal-dhead"><h3' + (PAGE ? ' tabindex="-1"' : '') + '>' + esc(fFull.format(date(sel))) + ' <small>· ' + esc(STR.week) + ' ' + wk.w + '</small></h3>'
        + '<button type="button" class="ghost cal-add" data-act="new">' + esc(STR.addHere) + '</button></div>';
      if (!list.length) html += '<p class="cal-none">' + esc(STR.nothing) + '</p>';
      else html += '<ul>' + list.map(function (e) {
        if (e.k === 'own') return ownItem(e);
        var extra = '';
        if (e.k === 'hol') extra = STR.typeHol;
        if (e.k === 'part') extra = STR.typePart + (e.note ? ' ' + e.note[L] : '');
        if (e.k === 'state') extra = STR.typeState;
        if (e.k === 'once') extra = STR.typeOnce;
        if (e.k === 'spec') extra = e.note ? e.note[L] : STR.typeSpec;
        if (e.k === 'school') extra = regionName() + ': ' + fShort.format(date(e.s)) + ' – ' + fShort.format(date(e.e)) + (e.p ? ' (' + STR.provisional + ')' : '');
        if (e.k === 'hol' && e.note) extra += ' ' + e.note[L];
        return '<li class="lg-' + e.k + '"><span class="sym" aria-hidden="true">' + SYM[e.k] + '</span> <b>' + esc(e.n[L]) + '</b>'
          + (extra ? ' <small>– ' + esc(extra) + '</small>' : '')
          + (e.src ? ' <a href="' + esc(e.src) + '" target="_blank" rel="noopener noreferrer">' + esc(e.lk ? e.lk[L] : STR.source) + '</a>' : '') + '</li>';
      }).join('') + '</ul>';
      q('.cal-detail').innerHTML = html;
    }
    function go(n, focus) { // Tag wählen; Monat wechselt mit
      n = Math.max(ZRCal.dn(MIN_Y, 1, 1), Math.min(ZRCal.dn(MAX_Y, 12, 31), n));
      sel = n;
      view = ZRCal.ymd(n).slice(0, 2);
      render(focus);
    }
    function addMonths(n, k) {
      var d = ZRCal.ymd(n), y = d[0], m = d[1] + k;
      y += Math.floor((m - 1) / 12); m = ((m - 1) % 12 + 12) % 12 + 1;
      var last = ZRCal.ymd(ZRCal.dn(y, m + 1, 1) - 1)[2];
      return ZRCal.dn(y, m, Math.min(d[2], last));
    }

    // ---- Eigene Einträge: Speicher im Browser, Formular, Sicherung als .ics ----
    var KEY_EVENTS = 'zeitrechner-cal-events', KEY_BACKUP = 'zeitrechner-cal-backup', KEY_APPLE = 'zeitrechner-cal-applehint', KEY_PERSIST = 'zeitrechner-cal-persist';
    var storeOk = (function () { try { var k = 'zeitrechner-cal-test'; localStorage.setItem(k, '1'); var r = localStorage.getItem(k) === '1'; localStorage.removeItem(k); return r; } catch (e) { return false; } })();
    var own = loadOwn(), ownMsg = null, undoList = null, delAsk = null, delAllAsk = false, formUid = null, formDelAsk = false;
    var apple = ZROwn.appleHint({ ua: navigator.userAgent, platform: navigator.platform, touch: navigator.maxTouchPoints,
      standalone: (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true, protocol: location.protocol });
    function loadOwn() {
      try { var d = JSON.parse(get(KEY_EVENTS)); if (d && Array.isArray(d.events)) return d.events.map(ZROwn.clean).filter(Boolean); } catch (e) {}
      return [];
    }
    function backupInfo() { try { var b = JSON.parse(get(KEY_BACKUP)); if (b && typeof b === 'object') return { at: b.at || null, changes: +b.changes || 0 }; } catch (e) {} return { at: null, changes: 0 }; }
    function newUid() { var r = window.crypto && crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36) + '-' + Math.random().toString(36).slice(2); return r + '@zeitrechner'; }
    // Änderung anwenden: vorher neu einlesen (anderer Tab), dann als Ganzes speichern; false bei vollem Speicher
    function change(fn, count) {
      var base = storeOk ? loadOwn() : own.slice(), next = fn(base);
      if (storeOk) { try { localStorage.setItem(KEY_EVENTS, JSON.stringify({ v: 1, events: next })); } catch (e) { own = base; return false; } }
      own = next;
      deskSave();
      if (count) { var b = backupInfo(); b.changes += count; put(KEY_BACKUP, JSON.stringify(b)); }
      return true;
    }
    var fHM = function (z) { return new Intl.DateTimeFormat(STR.locale, { hour: '2-digit', minute: '2-digit', hourCycle: 'h23', timeZone: z }); };
    var fDayHM = function (z) { return new Intl.DateTimeFormat(STR.locale, { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23', timeZone: z }); };
    function ownOccurrences(from, to) {
      var out = [];
      own.forEach(function (ev) {
        ZROwn.expand(ev, from, to, zone).forEach(function (o) {
          var t = ev.title, y = +o.occ.slice(0, 4), y0 = +ev.start.slice(0, 4);
          if (ev.cat === 'birthday' && ev.allDay && ev.rrule && ev.rrule.freq === 'YEARLY' && y > y0) t += STR.age(y - y0);
          out.push({ k: 'own', s: o.s, e: o.e, n: [t, t], ev: ev, o: o });
        });
      });
      return out;
    }
    function ownTime(e) {
      var o = e.o, ev = e.ev;
      if (ev.allDay) return o.s === o.e ? STR.allDay : fShort.format(date(o.s)) + ' – ' + fShort.format(date(o.e));
      var f = o.s === o.e ? fHM(zone) : fDayHM(zone), s = f.format(new Date(o.t0)) + '–' + f.format(new Date(o.t1));
      if (ev.tz !== zone) s += ' (' + fHM(ev.tz).format(new Date(o.t0)) + ' ' + ev.tz + ')';
      return s;
    }
    function recText(r) {
      if (!r) return '';
      var u = STR.unit[r.freq];
      return '↻ ' + (r.interval > 1 ? STR.every + ' ' + r.interval + ' ' + u[1] : STR.rep[r.freq]) + (r.until ? ' ' + STR.until + ' ' + fShort.format(date(ZRCal.dn.apply(null, r.until.split('-').map(Number)))) : '');
    }
    // Zeichen je Kategorie: normal ●, bei hohem Kontrast eigene Formen (siehe display.js)
    function catSym(cat) { return window.zrDisplay ? window.zrDisplay.catSym(cat) : '●'; }
    function ownMark(list) {
      var mine = list.filter(function (e) { return e.k === 'own'; });
      return mine.length ? '<span class="cal-own-mk c-' + mine[0].ev.cat + '" aria-hidden="true">' + catSym(mine[0].ev.cat) + (mine.length > 1 ? mine.length : '') + '</span>' : '';
    }
    function ownItem(e) {
      var ev = e.ev, ask = delAsk && delAsk.uid === ev.uid && delAsk.occ === e.o.occ;
      var info = [ownTime(e), ZROwn.CATS[ev.cat][L], recText(ev.rrule)].filter(Boolean).join(' · ');
      var h = '<li class="lg-own c-' + ev.cat + '"><span class="sym" aria-hidden="true">' + catSym(ev.cat) + '</span> <b>' + esc(e.n[L]) + '</b> <small>– ' + esc(info) + '</small>'
        + ' <span class="cal-acts"><button type="button" class="ghost cal-mini" data-act="edit" data-uid="' + esc(ev.uid) + '" aria-label="' + esc(STR.edit + ': ' + ev.title) + '" title="' + esc(STR.edit) + '">✎</button>'
        + '<button type="button" class="ghost cal-mini" data-act="del" data-uid="' + esc(ev.uid) + '" data-occ="' + esc(e.o.occ) + '" aria-label="' + esc(STR.del + ': ' + ev.title) + '" title="' + esc(STR.del) + '">🗑</button></span>';
      if (ev.note) h += '<div class="cal-note">' + esc(ev.note) + '</div>';
      if (ask) h += '<div class="cal-confirm" role="group" aria-label="' + esc(STR.del) + '"><p>' + esc(ev.rrule ? STR.delSeriesQ(ev.title) : STR.delSingleQ(ev.title)) + '</p>'
        + (ev.rrule ? '<button type="button" class="danger" data-act="delone">' + esc(STR.delOne) + '</button><button type="button" class="danger" data-act="delevent">' + esc(STR.delSeries) + '</button>'
          : '<button type="button" class="danger" data-act="delevent">' + esc(STR.yesDel) + '</button>')
        + '<button type="button" class="ghost" data-act="delno">' + esc(STR.cancel) + '</button></div>';
      return h + '</li>';
    }
    function renderOwn() {
      var b = backupInfo(), due = own.length && b.changes > 0 && (!b.at || Date.now() - Date.parse(b.at) > 30 * 864e5);
      var h = '<p class="cal-own-stat">' + esc(STR.ownCount(own.length)) + ' · ' + esc(STR.lastBackup(b.at ? fShort.format(new Date(b.at)) : STR.never)) + '</p>';
      if (!storeOk) h += '<p class="cal-warn">' + esc(STR.storeOff) + '</p>';
      else if (desk && deskErr) h += '<p class="cal-warn">' + esc(STR.deskErr) + '</p>';
      else if (due) h += '<p class="cal-warn">' + esc(STR.backupDue) + '</p>';
      else if (desk) h += '<p class="cal-own-info">' + esc(STR.deskInfo) + '</p>';
      else h += '<p class="cal-own-info">' + esc(STR.backupInfo) + '</p>';
      h += deskHtml();
      if (own.length >= ZROwn.MAX_EVENTS) h += '<p class="cal-warn">' + esc(STR.limit) + '</p>';
      if (apple) h += '<p class="cal-own-info cal-apple-short">' + esc(apple === 'mac' ? STR.appleShortMac : STR.appleShort) + '</p>';
      h += '<div class="cal-msg" role="status">' + (ownMsg ? '<p class="' + (ownMsg.err ? 'cal-warn' : 'cal-ok') + '">' + esc(ownMsg.text)
        + (ownMsg.undo ? ' <button type="button" class="ghost cal-mini" data-act="undo">' + esc(STR.undo) + '</button>' : '') + '</p>'
        + (ownMsg.list && ownMsg.list.length ? '<ul class="cal-msg-list">' + ownMsg.list.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' : '') : '') + '</div>';
      h += '<div class="cal-own-btns"><button type="button" class="ghost" data-act="export">' + esc(STR.exportBtn) + '</button>'
        + '<button type="button" class="ghost" data-act="import">' + esc(STR.importBtn) + '</button>'
        + (desk ? '<button type="button" class="ghost" data-act="bkfolder" title="' + esc(STR.folderTitle) + '">' + esc(STR.folderBtn) + '</button>' : '')
        + '<button type="button" class="danger" data-act="delall"' + (own.length ? '' : ' disabled') + '>' + esc(STR.delAllBtn) + '</button>'
        + '<input type="file" accept=".ics,text/calendar" data-f="icsFile" hidden tabindex="-1" aria-hidden="true"></div>';
      if (delAllAsk) h += '<div class="cal-confirm" role="group" aria-label="' + esc(STR.delAllBtn) + '"><p>' + esc(STR.delAllQ(own.length)) + '</p>'
        + '<button type="button" class="ghost" data-act="export">' + esc(STR.exportFirst) + '</button><button type="button" class="ghost" data-act="delallno">' + esc(STR.cancel) + '</button>'
        + '<button type="button" class="danger" data-act="delallyes">' + esc(STR.delAllYes(own.length)) + '</button></div>';
      q('.cal-own').innerHTML = h;
      var hint = q('.cal-ios'), show = apple && own.length && get(KEY_APPLE) !== '1';
      hint.hidden = !show;
      hint.innerHTML = show ? '<p>' + esc(apple === 'mac' ? STR.appleHintMac : STR.appleHint) + '</p><button type="button" class="ghost cal-mini" data-act="appleok">' + esc(STR.gotIt) + '</button>' : '';
    }

    // Formular (Ansicht im Kalenderfenster)
    function formHtml() {
      var reps = ['', 'DAILY', 'WEEKLY', 'MONTHLY', 'YEARLY'].map(function (r) { return '<option value="' + r + '">' + esc(STR.rep[r]) + '</option>'; }).join('');
      var cats = Object.keys(ZROwn.CATS).map(function (c) { return '<option value="' + c + '">' + esc(ZROwn.CATS[c][L]) + '</option>'; }).join('');
      return '<form class="cal-form" hidden novalidate aria-labelledby="calFormTitle">'
        + '<div class="cal-fhead"><button type="button" class="ghost cal-mini" data-act="back">' + esc(STR.back) + '</button><h3 id="calFormTitle"></h3></div>'
        + '<p class="hint cal-series-note" hidden>' + esc(STR.seriesNote) + '</p>'
        + '<div class="field"><label for="calFTitle">' + esc(STR.fTitle) + ' *</label><input id="calFTitle" type="text" data-f="title" maxlength="200" required aria-describedby="calETitle"><p class="cal-err" id="calETitle"></p></div>'
        + '<label class="cal-chk"><input type="checkbox" data-f="allDay"> ' + esc(STR.fAllDay) + '</label>'
        + '<div class="cal-frow"><span class="cal-fl" id="calLFrom">' + esc(STR.fFrom) + '</span><input type="date" data-f="sd" aria-labelledby="calLFrom" aria-describedby="calEDate"><input type="time" data-f="st" aria-label="' + esc(STR.fFrom + ' – ' + STR.fTime) + '" aria-describedby="calEDate"></div>'
        + '<div class="cal-frow"><span class="cal-fl" id="calLTo">' + esc(STR.fTo) + '</span><input type="date" data-f="ed" aria-labelledby="calLTo" aria-describedby="calEDate"><input type="time" data-f="et" aria-label="' + esc(STR.fTo + ' – ' + STR.fTime) + '" aria-describedby="calEDate"></div>'
        + '<p class="cal-err" id="calEDate"></p>'
        + '<div class="field"><label for="calFRep">' + esc(STR.fRep) + '</label><select id="calFRep" data-f="rep">' + reps + '</select></div>'
        + '<div class="cal-rep" hidden><div class="cal-frow"><label class="cal-fl" for="calFInt">' + esc(STR.every) + '</label><input id="calFInt" type="number" data-f="interval" min="1" max="99" value="1" inputmode="numeric"><span data-f="unit"></span></div>'
        + '<div class="cal-frow"><label class="cal-chk"><input type="checkbox" data-f="hasUntil"> ' + esc(STR.fUntil) + '</label><input type="date" data-f="until" aria-label="' + esc(STR.fUntil) + '" aria-describedby="calEUntil"></div>'
        + '<p class="cal-err" id="calEUntil"></p><p class="hint cal-rep-hint"></p></div>'
        + '<div class="field"><label for="calFCat">' + esc(STR.fCat) + '</label><select id="calFCat" data-f="cat">' + cats + '</select></div>'
        + '<div class="field"><label for="calFNote">' + esc(STR.fNote) + '</label><textarea id="calFNote" data-f="note" maxlength="2000" rows="3"></textarea></div>'
        + '<p class="cal-err cal-save-err" role="alert"></p>'
        + '<div class="cal-factions"></div>'
        + '</form>';
    }
    var form = null;
    function ff(n) { return form.querySelector('[data-f="' + n + '"]'); }
    function isoOf(n) { var d = ZRCal.ymd(n); return ZROwn.isoDate(d[0], d[1], d[2]); }
    function formActions() {
      var ev = formUid && own.find(function (x) { return x.uid === formUid; });
      form.querySelector('.cal-factions').innerHTML = formDelAsk
        ? '<p>' + esc(ev && ev.rrule ? STR.formDelSeriesQ : STR.formDelQ) + '</p><button type="button" class="ghost" data-act="fdelno">' + esc(STR.cancel) + '</button><button type="button" class="danger" data-act="fdelyes">' + esc(STR.yesDel) + '</button>'
        : (formUid ? '<button type="button" class="danger" data-act="fdel">🗑 ' + esc(STR.del) + '</button>' : '') + '<span class="cal-sp"></span>'
          + '<button type="button" class="ghost" data-act="back">' + esc(STR.cancel) + '</button><button type="submit">' + esc(STR.save) + '</button>';
    }
    function syncForm() {
      var all = ff('allDay').checked, rep = ff('rep').value, sd = ZROwn.parseDate(ff('sd').value);
      ff('st').hidden = ff('et').hidden = all;
      form.querySelector('.cal-rep').hidden = !rep;
      ff('until').disabled = !ff('hasUntil').checked;
      if (rep) ff('unit').textContent = STR.unit[rep][+ff('interval').value > 1 ? 1 : 0];
      form.querySelector('.cal-rep-hint').textContent = rep === 'MONTHLY' && sd && sd[2] > 28 ? STR.hint31 : rep === 'YEARLY' && sd && sd[1] === 2 && sd[2] === 29 ? STR.hint29 : '';
    }
    function showForm(ev, dayN) {
      formUid = ev ? ev.uid : null; formDelAsk = false;
      form.querySelector('#calFormTitle').textContent = ev ? STR.formEdit : STR.formNew;
      form.querySelector('.cal-series-note').hidden = !(ev && ev.rrule);
      var hr = new Date().getHours(), d = isoOf(dayN);
      ff('title').value = ev ? ev.title : '';
      ff('allDay').checked = ev ? ev.allDay : false;
      ff('sd').value = ev ? ev.start.slice(0, 10) : d;
      ff('ed').value = ev ? ev.end.slice(0, 10) : d;
      ff('st').value = ev && !ev.allDay ? ev.start.slice(11) : String(Math.min(22, hr + 1)).padStart(2, '0') + ':00';
      ff('et').value = ev && !ev.allDay ? ev.end.slice(11) : String(Math.min(23, hr + 2)).padStart(2, '0') + ':00';
      ff('rep').value = ev && ev.rrule ? ev.rrule.freq : '';
      ff('interval').value = ev && ev.rrule ? ev.rrule.interval : 1;
      ff('hasUntil').checked = !!(ev && ev.rrule && ev.rrule.until);
      ff('until').value = ev && ev.rrule && ev.rrule.until ? ev.rrule.until : '';
      ff('cat').value = ev ? ev.cat : 'standard';
      ff('note').value = ev ? ev.note : '';
      form.querySelectorAll('.cal-err').forEach(function (p) { p.textContent = ''; });
      form.querySelectorAll('[aria-invalid]').forEach(function (x) { x.removeAttribute('aria-invalid'); });
      formActions(); syncForm();
      formView(true);
      ff('title').focus();
    }
    function showMain() { if (!form) return; formView(false); formUid = null; formDelAsk = false; }
    function readForm() {
      var errs = {}, all = ff('allDay').checked, t = ff('title').value.trim(), sd = ff('sd').value, ed = ff('ed').value, st = ff('st').value, et = ff('et').value;
      var hm = /^([01]\d|2[0-3]):[0-5]\d$/;
      if (!t) errs.title = STR.eTitle;
      if (!ZROwn.parseDate(sd) || !ZROwn.parseDate(ed)) errs.date = STR.eDate;
      else if (!all && (!hm.test(st) || !hm.test(et))) errs.date = STR.eTime;
      else if ((all ? ed : ed + 'T' + et) < (all ? sd : sd + 'T' + st)) errs.date = STR.eOrder;
      var rep = ff('rep').value, until = ff('hasUntil').checked ? ff('until').value : null;
      if (rep && until !== null && !ZROwn.parseDate(until)) errs.until = STR.eDate;
      else if (rep && until && until < sd) errs.until = STR.eUntil;
      [['title', ['title']], ['date', ['sd', 'ed', 'st', 'et']], ['until', ['until']]].forEach(function (p) {
        p[1].forEach(function (n) { if (errs[p[0]]) ff(n).setAttribute('aria-invalid', 'true'); else ff(n).removeAttribute('aria-invalid'); });
      });
      form.querySelector('#calETitle').textContent = errs.title || '';
      form.querySelector('#calEDate').textContent = errs.date || '';
      form.querySelector('#calEUntil').textContent = errs.until || '';
      if (Object.keys(errs).length) return null;
      return { title: t, note: ff('note').value, cat: ff('cat').value, allDay: all, start: all ? sd : sd + 'T' + st, end: all ? ed : ed + 'T' + et,
        rrule: rep ? { freq: rep, interval: +ff('interval').value || 1, until: until || null } : null };
    }
    function saveForm() {
      var v = readForm(), errEl = form.querySelector('.cal-save-err');
      errEl.textContent = '';
      if (!v) { var bad = form.querySelector('[aria-invalid="true"]'); if (bad) bad.focus(); return; }
      var now = new Date().toISOString(), wasEmpty = !own.length, uid = formUid || newUid(), saved = null;
      var ok = change(function (list) {
        var old = list.find(function (x) { return x.uid === uid; });
        saved = ZROwn.clean(Object.assign({}, v, {
          uid: uid, created: old ? old.created : now, modified: now, seq: old ? old.seq + 1 : 0,
          tz: v.allDay ? null : (old && !old.allDay ? old.tz : zone), exdates: old ? old.exdates : [], x: old ? old.x : {}
        }));
        if (!saved) return list;
        return old ? list.map(function (x) { return x.uid === uid ? saved : x; }) : list.concat(saved);
      }, 1);
      if (!ok) { errEl.textContent = STR.full; return; }
      if (!saved) { errEl.textContent = STR.eDate; return; }
      ownMsg = null;
      if (wasEmpty) firstEntry();
      showMain();
      go(ZRCal.dn.apply(null, v.start.slice(0, 10).split('-').map(Number)), true);
    }
    function firstEntry() { // beim ersten eigenen Eintrag: Browser um dauerhaften Speicher bitten
      if (get(KEY_PERSIST) === '1') return;
      put(KEY_PERSIST, '1');
      try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(function () {}); } catch (e) { /* nicht verfügbar */ }
    }
    function deleteEvent(uid, occ) {
      var title = '';
      var ok = change(function (list) {
        return list.map(function (x) {
          if (x.uid !== uid) return x;
          title = x.title;
          if (!occ) return null;
          return Object.assign({}, x, { exdates: x.exdates.concat(occ), modified: new Date().toISOString(), seq: x.seq + 1 });
        }).filter(Boolean);
      }, 1);
      ownMsg = ok ? { text: STR.deleted(title) } : { text: STR.full, err: true };
    }
    function doExport() {
      if (!own.length) { ownMsg = { text: STR.nothingToExport, err: true }; render(false); return; }
      var text = ZROwn.toIcs(own, { lang: STR.icsLang, name: STR.calName }), a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([text], { type: 'text/calendar;charset=utf-8' }));
      a.download = STR.fileName(isoOf(today()));
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
      put(KEY_BACKUP, JSON.stringify({ at: new Date().toISOString(), changes: 0 }));
      ownMsg = { text: STR.exported(own.length) }; delAllAsk = false;
      render(false);
      var btn = q('[data-act="export"]'); if (btn) btn.focus();
    }
    // ---- Windows-Programm (Exe): automatische Sicherung nach Dokumente\Zeitrechner\Sicherung ----
    // window.zrDesktop gibt es nur in der Exe (desktop/preload.js). Im Browser, als App und auf GitHub Pages bleibt alles wie bisher.
    // localStorage bleibt die Hauptablage; die .ics-Datei ist nur eine zusätzliche Sicherung (gleiches Format wie der Export).
    var desk = window.zrDesktop && window.zrDesktop.backup ? window.zrDesktop : null, deskErr = false, deskTimer = null, deskOffer = null;
    function deskSave(now) {
      if (!desk || !storeOk) return;
      clearTimeout(deskTimer);
      deskTimer = setTimeout(function () {
        var before = backupInfo().at, wasErr = deskErr;
        desk.backup.write(ZROwn.toIcs(own, { lang: STR.icsLang, name: STR.calName })).then(function (r) {
          deskErr = !(r && r.ok);
          if (!deskErr) put(KEY_BACKUP, JSON.stringify({ at: r.at || new Date().toISOString(), changes: 0 }));
          var after = backupInfo().at;
          if (isOpen() && form.hidden && (wasErr !== deskErr || String(before).slice(0, 10) !== String(after).slice(0, 10))) render(false);
        }, function () { deskErr = true; if (isOpen() && form.hidden && !wasErr) render(false); });
      }, now ? 0 : 800);
    }
    // Sind keine eigenen Einträge gespeichert, aber eine Sicherung vorhanden: Wiederherstellen anbieten (nie automatisch)
    function deskCheck() {
      if (!desk || !storeOk) return;
      if (own.length) { deskSave(true); return; } // erster Start mit vorhandenen Einträgen: einmal sichern (unverändert = nichts geschrieben)
      desk.backup.read().then(function (r) {
        if (!r || !r.ok || !r.text || own.length) return;
        var p = ZROwn.fromIcs(r.text, zone, newUid);
        if (p.fatal || !p.events.length) return;
        deskOffer = { events: p.events, at: r.at };
        if (isOpen() && form.hidden) render(false);
      }, function () {});
    }
    function deskRestore() {
      var offer = deskOffer, res = null; deskOffer = null;
      if (!offer) return;
      var ok = change(function (list) { res = ZROwn.merge(list, offer.events); return res.events; }, 0);
      ownMsg = ok ? { text: STR.restoredBk(res.added + res.updated) } : { text: STR.full, err: true };
      if (ok && res.added && own.length === res.added) firstEntry();
      render(false);
    }
    function deskHtml() {
      if (!desk) return '';
      var h = '';
      if (deskOffer && !own.length) h += '<div class="cal-confirm" role="group" aria-label="' + esc(STR.restoreYes) + '"><p>'
        + esc(STR.restoreQ(deskOffer.events.length, deskOffer.at ? fShort.format(new Date(deskOffer.at)) : '?')) + '</p>'
        + '<button type="button" data-act="bkrestore">' + esc(STR.restoreYes) + '</button><button type="button" class="ghost" data-act="bkno">' + esc(STR.restoreNo) + '</button></div>';
      return h;
    }
    deskCheck();
    function doImport(file) {
      if (!file) return;
      if (file.size > ZROwn.MAX_BYTES) { ownMsg = { text: STR.fatalSize, err: true }; render(false); return; }
      file.text().then(function (text) {
        var r = ZROwn.fromIcs(text, zone, newUid), res = null;
        if (r.fatal) { ownMsg = { text: r.fatal === 'size' ? STR.fatalSize : STR.fatalFormat, err: true }; render(false); return; }
        var ok = change(function (list) { res = ZROwn.merge(list, r.events); return res.events; }, 0);
        if (!ok) { ownMsg = { text: STR.full, err: true }; render(false); return; }
        if (res.added + res.updated) { var b = backupInfo(); b.changes += res.added + res.updated; put(KEY_BACKUP, JSON.stringify(b)); }
        if (res.added && own.length === res.added) firstEntry();
        var list = r.errors.map(function (x) { return STR.errLine(x.line) + ': ' + (x.why === 'dtstart' ? STR.errDtstart : STR.errInvalid); })
          .concat(r.warnings.map(function (x) { return STR.errLine(x.line) + ' (' + x.title + '): ' + (x.why === 'tz' ? STR.warnTz : STR.warnRrule); }));
        ownMsg = { text: STR.imported(res.added, res.updated, res.dup, r.errors.length, r.skipped), list: list.slice(0, 8).concat(list.length > 8 ? ['…'] : []), err: !!r.errors.length };
        render(false);
      }, function () { ownMsg = { text: STR.readErr, err: true }; render(false); });
    }
    form = q('.cal-form');
    form.addEventListener('submit', function (e) { e.preventDefault(); saveForm(); });
    form.addEventListener('change', syncForm);
    form.addEventListener('input', function (e) { if (e.target.dataset.f === 'interval' || e.target.dataset.f === 'sd') syncForm(); });
    dlg.addEventListener('click', function (e) {
      var a = e.target.closest('[data-act]');
      if (!a) return;
      var act = a.dataset.act;
      if (act === 'new') showForm(null, sel);
      if (act === 'edit') { var ev = own.find(function (x) { return x.uid === a.dataset.uid; }); if (ev) showForm(ev, sel); }
      if (act === 'back') { showMain(); render(true); }
      if (act === 'fdel') { formDelAsk = true; formActions(); form.querySelector('[data-act="fdelyes"]').focus(); }
      if (act === 'fdelno') { formDelAsk = false; formActions(); form.querySelector('[data-act="fdel"]').focus(); }
      if (act === 'fdelyes') { deleteEvent(formUid, null); showMain(); render(true); }
      if (act === 'del') { delAsk = { uid: a.dataset.uid, occ: a.dataset.occ }; render(false); var c = q('.cal-detail .cal-confirm button'); if (c) c.focus(); }
      if (act === 'delno') { delAsk = null; render(true); }
      if (act === 'delone' || act === 'delevent') { deleteEvent(delAsk.uid, act === 'delone' ? delAsk.occ : null); delAsk = null; render(true); }
      if (act === 'export') doExport();
      if (act === 'import') q('[data-f="icsFile"]').click();
      if (act === 'delall') { delAllAsk = true; render(false); q('[data-act="delallyes"]').focus(); }
      if (act === 'delallno') { delAllAsk = false; render(false); q('[data-act="delall"]').focus(); }
      if (act === 'delallyes') {
        var n = own.length; undoList = own.slice(); delAllAsk = false;
        ownMsg = change(function () { return []; }, n) ? { text: STR.allDeleted(n), undo: true } : { text: STR.full, err: true };
        render(false); var u = q('[data-act="undo"]'); if (u) u.focus();
      }
      if (act === 'undo' && undoList) {
        var back = undoList; undoList = null;
        change(function (list) { return list.concat(back.filter(function (x) { return !list.some(function (y) { return y.uid === x.uid; }); })); }, back.length);
        ownMsg = { text: STR.restored(back.length) }; render(false);
      }
      if (act === 'bkrestore') deskRestore();
      if (act === 'bkno') { deskOffer = null; render(false); var nb2 = q('[data-act="new"]'); if (nb2) nb2.focus(); }
      if (act === 'bkfolder' && desk) desk.backup.openFolder().then(function (r) { if (!r || !r.ok) { ownMsg = { text: STR.folderErr, err: true }; render(false); } }, function () { ownMsg = { text: STR.folderErr, err: true }; render(false); });
      if (act === 'appleok') { put(KEY_APPLE, '1'); render(false); var nb = q('[data-act="new"]'); if (nb) nb.focus(); }
    });
    dlg.addEventListener('change', function (e) { if (e.target.dataset.f === 'icsFile') { doImport(e.target.files[0]); e.target.value = ''; } });
    // Esc im Formular: zurück zur Monatsansicht statt das Fenster zu schließen
    dlg.addEventListener('cancel', function (e) { if (!form.hidden) { e.preventDefault(); showMain(); render(true); } });
    dlg.addEventListener('close', function () { showMain(); delAsk = null; delAllAsk = false; });
    document.addEventListener('zr-display', function (e) { if (e.detail && e.detail.changedShapes && isOpen() && form.hidden) render(false); });
    window.addEventListener('storage', function (e) {
      if (e.key === KEY_EVENTS) { own = loadOwn(); if (isOpen() && form.hidden) render(false); }
      // Region, Schulart/Gebiet, Arten und Sicherungsstand aus einem anderen Tab (Fenster oder Kalender-Seite) übernehmen
      if (e.key === KEY_REGION || e.key === KEY_VARIANT || e.key === KEY_KINDS) { region = readRegion(); variant = get(KEY_VARIANT); kinds = readKinds(); renderSettings(); if (isOpen() && form.hidden) render(false); }
      if (e.key === KEY_BACKUP && isOpen() && form.hidden) render(false);
    });
    // Fenstergröße oder Zoom geändert: Aufteilung anpassen
    function relayout() { if (isOpen() && layout()) render(false); }
    window.addEventListener('resize', relayout);
    document.addEventListener('zr-display', relayout);

    // Bedienung (Monatsansicht)
    tbody.addEventListener('click', function (e) { var td = e.target.closest('td[data-n]'); if (td) go(+td.dataset.n, true); });
    tbody.addEventListener('keydown', function (e) {
      var k = e.key, n = sel;
      if (k === 'ArrowLeft') n -= 1; else if (k === 'ArrowRight') n += 1;
      else if (k === 'ArrowUp') n -= 7; else if (k === 'ArrowDown') n += 7;
      else if (k === 'PageUp') n = addMonths(n, e.shiftKey ? -12 : -1); else if (k === 'PageDown') n = addMonths(n, e.shiftKey ? 12 : 1);
      else if (k === 'Home') n -= ZRCal.wd(n); else if (k === 'End') n += 6 - ZRCal.wd(n);
      else if (k === 'Enter' || k === ' ') {
        e.preventDefault();
        if (PAGE && wide) { go(n, false); var h3 = q('.cal-detail h3'); if (h3) h3.focus(); } else go(n, true); // Seite: Enter öffnet den Tag rechts
        return;
      }
      else return;
      e.preventDefault();
      go(n, true);
    });
    dlg.addEventListener('click', function (e) {
      var a = e.target.closest('[data-act]');
      if (!a) return;
      var act = a.dataset.act;
      if (act === 'close') dlg.close();
      if (act === 'big') { big = !big; if (big) put(KEY_BIG, '1'); else { try { localStorage.removeItem(KEY_BIG); } catch (x) { /* egal */ } } layout(); render(false); a.focus(); }
      if (act === 'print') window.print();
      if (act === 'prev') { sel = addMonths(sel, -1); view = ZRCal.ymd(sel).slice(0, 2); render(false); }
      if (act === 'next') { sel = addMonths(sel, 1); view = ZRCal.ymd(sel).slice(0, 2); render(false); }
      if (act === 'today') go(today(), true);
      if (act === 'settings') { setPanel.hidden = !setPanel.hidden; setBtn.setAttribute('aria-expanded', String(!setPanel.hidden)); }
    });
    function jumpTo(y, m) { var d = ZRCal.ymd(sel)[2], last = ZRCal.ymd(ZRCal.dn(y, m + 1, 1) - 1)[2]; sel = ZRCal.dn(y, m, Math.min(d, last)); view = [y, m]; render(false); }
    fMonthSel.addEventListener('change', function () { jumpTo(view[0], +fMonthSel.value); });
    fYearSel.addEventListener('change', function () { jumpTo(+fYearSel.value, view[1]); });
    fCountry.addEventListener('change', function () { region = fCountry.value; variant = null; put(KEY_REGION, region); renderSettings(); render(false); });
    fSub.addEventListener('change', function () { region = cc() + (fSub.value ? '-' + fSub.value : ''); variant = null; put(KEY_REGION, region); renderSettings(); render(false); });
    fVariant.addEventListener('change', function () { variant = fVariant.value; put(KEY_VARIANT, variant); render(false); });
    dlg.addEventListener('change', function (e) {
      var b = e.target.closest('[data-kind]');
      if (!b) return;
      kinds = KINDS.filter(function (k) { return k === b.dataset.kind ? b.checked : kinds.indexOf(k) >= 0; });
      put(KEY_KINDS, JSON.stringify({ v: 2, k: kinds }));
      render(false);
    });
    // ---- Nur auf der Seite: Esc im Formular zurück zum Tag, Esc rechts zurück zum gewählten Tag im Monat ----
    if (PAGE) {
      dlg.addEventListener('keydown', function (e) {
        if (e.key !== 'Escape') return;
        if (!form.hidden) { e.preventDefault(); showMain(); render(true); return; }
        var sd = q('.cal-side');
        if (sd && sd.contains(document.activeElement)) { e.preventDefault(); var c = tbody.querySelector('[data-n="' + sel + '"]'); if (c) c.focus(); }
      });
      renderSettings();
      setPanel.hidden = !(get(KEY_REGION) === null || (cc() && !sub())); // Einstellungen zeigen, solange die Region unvollständig ist
      setBtn.setAttribute('aria-expanded', String(!setPanel.hidden));
      layout();
      render(false);
      return;
    }
    // ---- Nur im Fenster (dialog): Fokus halten, Öffnen und Schließen ----
    // Fokus im Fenster halten
    dlg.addEventListener('keydown', function (e) {
      if (e.key !== 'Tab') return;
      var list = Array.prototype.filter.call(dlg.querySelectorAll('button, select, input, textarea, a[href], td[tabindex="0"]'), function (el) {
        return !el.disabled && el.getClientRects().length && el.tabIndex >= 0;
      });
      var i = list.indexOf(document.activeElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); list[list.length - 1].focus(); }
      else if (!e.shiftKey && i === list.length - 1) { e.preventDefault(); list[0].focus(); }
    });
    // Öffnen / Schließen
    dlg.addEventListener('close', function () {
      document.documentElement.classList.remove('calc-lock');
      if (opener && document.contains(opener)) opener.focus();
    });
    var downOutside = false;
    dlg.addEventListener('pointerdown', function (e) { downOutside = e.target === dlg; });
    dlg.addEventListener('click', function (e) { if (e.target === dlg && downOutside) dlg.close(); downOutside = false; });
    document.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('.cal-open');
      if (!b) return;
      opener = b;
      sel = today();
      view = ZRCal.ymd(sel).slice(0, 2);
      renderSettings();
      setPanel.hidden = !(get(KEY_REGION) === null || (cc() && !sub())); // Einstellungen zeigen, solange die Region unvollständig ist
      setBtn.setAttribute('aria-expanded', String(!setPanel.hidden));
      document.documentElement.classList.add('calc-lock');
      layout();
      dlg.showModal();
      render(true);
    });
  })();
