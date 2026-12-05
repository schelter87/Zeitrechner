/*
 * Zeitrechner · Anzeige-Einstellungen (Barrierefreiheit) · MIT-Lizenz
 * Nach dem Vorbild von repo2social (static/display.js), für den Zeitrechner angepasst.
 *
 * - Wird synchron im <head> geladen: Farben, Schrift, Rahmen und Zoom gelten schon vor dem ersten Zeichnen.
 * - Speicher: localStorage "zeitrechner-display" (JSON). Der Farbmodus (Automatisch/Hell/Dunkel) bleibt allein
 *   in "zeitrechner-theme" – derselbe Schlüssel wie beim Schnellschalter oben auf der Seite.
 * - Alle Werte stehen in @media screen: Druck/PDF bleiben immer Standard (schwarz auf weiß, 100 %).
 *   Excel und CSV werden aus den Daten erzeugt und sind davon ohnehin nicht betroffen.
 * - Standardwerte = keine Variable, keine Klasse: Die Seite sieht dann genau so aus wie ohne diese Datei.
 * - Schriften liegen in fonts/ (SIL OFL 1.1, siehe Lizenzdateien dort). Keine Anfragen an fremde Server.
 * - Keine Tastenkürzel auf Seitenebene (insbesondere nichts mit Alt+Umschalt).
 * - Windows-Programm: Dort zoomt das Programmfenster selbst (Strg+Plus/Minus). Ab Exe 1.5.0 stellt preload.js
 *   window.zrDesktop.zoom = { get(): Promise<number>, set(z), onChange(cb) } bereit; dann steuert der Dialog
 *   denselben Fenster-Zoom. Ältere Exe (ohne zoom): nur ein Hinweis, kein zusätzlicher CSS-Zoom.
 */
(function () {
  'use strict';
  var KEY = 'zeitrechner-display', THEME_KEY = 'zeitrechner-theme';
  var root = document.documentElement;
  var SCRIPT = document.currentScript;
  var BASE = SCRIPT && SCRIPT.src ? SCRIPT.src.replace(/[^\/]*(?:[?#].*)?$/, '') : '';

  // Farbmodus wie bisher sofort setzen (auch wenn das kleine Skript im <head> der Seite schon lief)
  try {
    var t0 = localStorage.getItem(THEME_KEY);
    if (t0 === 'light' || t0 === 'dark') root.setAttribute('data-theme', t0);
  } catch (e) {}

  // ------------------------------------------------------------------ Werte
  var ZOOMS = [0.5, 0.67, 0.75, 0.8, 0.9, 1, 1.1, 1.25, 1.5, 1.75, 2, 2.5, 3];
  var LH = [0, 1.2, 1.4, 1.5, 1.6, 1.8, 2];
  var BS = ['solid', 'dashed', 'dotted', 'double'];
  var RADII = [0, 0.5, 1, 1.5];
  var FOCUS = [0, 2, 3, 4, 5, 6];
  var WEIGHTS = [400, 600, 700];
  var DEF = {
    v: 1, scheme: 'standard', colors: { light: {}, dark: {} }, contrast: false,
    font: 'system', customFont: '', fontScale: 1, fontWeight: 400, lineHeight: 0, letterSpacing: 0, wordSpacing: 0,
    borderWidth: 1, borderStyle: 'solid', radius: 1, strongBorders: false, focusWidth: 0,
    zoom: 1, underlineLinks: false, bigTargets: false, noMotion: false
  };
  var SLOTS = ['bg', 'text', 'accent', 'border', 'focus'];

  // [id, Schriftstapel, eigene Datei in fonts/]
  var FONTS = [
    ['system', null],
    ['atkinson', '"Atkinson Hyperlegible", system-ui, sans-serif', 'atkinson-hyperlegible'],
    ['lexend', 'Lexend, system-ui, sans-serif', 'lexend'],
    ['opendyslexic', 'OpenDyslexic, system-ui, sans-serif', 'opendyslexic'],
    ['verdana', 'Verdana, Geneva, sans-serif'],
    ['arial', 'Arial, Helvetica, sans-serif'],
    ['tahoma', 'Tahoma, Verdana, sans-serif'],
    ['georgia', 'Georgia, "Times New Roman", serif'],
    ['custom', null]
  ];
  var FACES = [['Atkinson Hyperlegible', 'atkinson-hyperlegible'], ['Lexend', 'lexend'], ['OpenDyslexic', 'opendyslexic']];

  // Standardfarben der Seiten (gleich in index.html, Zeitrechner.html, TimeConverter.html, about.html)
  // Urlaub: hell #c36b05 (mind. 3:1 auch auf Feiertagszellen), dunkel #d97706
  var CATS_STD = { standard: '#6b7280', work: '#2563eb', private: '#16a34a', birthday: '#db2777', vacation: '#c36b05', important: '#dc2626' };
  var CATS_STD_DARK = { standard: '#6b7280', work: '#2563eb', private: '#16a34a', birthday: '#db2777', vacation: '#d97706', important: '#dc2626' };
  var STD = {
    light: { bg: '#f4f5f7', card: '#ffffff', text: '#1d2330', muted: '#636a76', accent: '#2563eb', 'accent-dark': '#1d4ed8', border: '#e2e5ea', hl: '#eef4ff',
      'on-accent': '#ffffff', 'input-bg': '#ffffff', 'input-border': '#858c98', shadow: 'rgba(0,0,0,.04)', danger: '#dc2626', 'danger-bg': '#fef2f2',
      warn: '#c2410c', 'warn-bg': '#fff7ed', 'warn-border': '#fdba74', special: '#ea580c', mark: '#fde68a', 'mark-text': '#1d2330', 'cal-hol': '#d82525' },
    dark: { bg: '#0f1318', card: '#181d25', text: '#e5e7eb', muted: '#9ca3af', accent: '#7aa7ff', 'accent-dark': '#a3c2ff', border: '#2c3440', hl: '#1d2a40',
      'on-accent': '#0b1220', 'input-bg': '#11161d', 'input-border': '#6b7585', shadow: 'rgba(0,0,0,.4)', danger: '#f87171', 'danger-bg': '#3b1c20',
      warn: '#fdba74', 'warn-bg': '#3a2314', 'warn-border': '#9a5523', special: '#f97316', mark: '#a16207', 'mark-text': '#ffffff', 'cal-hol': '#f87171' }
  };
  // Farbschemas: Jedes ist hell oder dunkel und hat einen Partner für den anderen Farbmodus.
  // Alle Paare sind auf WCAG AA geprüft (Text 4,5:1, Bedienelemente/Rahmen/Markierungen 3:1).
  var SCHEMES = {
    standard: { mode: null },
    hcl: { mode: 'light', partner: 'hcd', focus: '#c00000', v: {
      bg: '#ffffff', card: '#ffffff', text: '#000000', muted: '#262626', accent: '#0000c8', 'accent-dark': '#00007a', border: '#000000', hl: '#e3e3ff',
      'on-accent': '#ffffff', 'input-bg': '#ffffff', 'input-border': '#000000', shadow: 'transparent', danger: '#a80000', 'danger-bg': '#ffe3e3',
      warn: '#7a3300', 'warn-bg': '#fff0dc', 'warn-border': '#7a3300', special: '#a14800', mark: '#ffff00', 'mark-text': '#000000' },
      cats: { standard: '#3a3a3a', work: '#0000c8', private: '#006100', birthday: '#a3005c', vacation: '#7a4a00', important: '#a80000' } },
    hcd: { mode: 'dark', partner: 'hcl', focus: '#00e5ff', v: {
      bg: '#000000', card: '#000000', text: '#ffffff', muted: '#e6e6e6', accent: '#ffd60a', 'accent-dark': '#ffe866', border: '#ffffff', hl: '#2b2600',
      'on-accent': '#000000', 'input-bg': '#000000', 'input-border': '#ffffff', shadow: 'transparent', danger: '#ff8a8a', 'danger-bg': '#3d0000',
      warn: '#ffb84d', 'warn-bg': '#2e1a00', 'warn-border': '#ffb84d', special: '#ff9d3a', mark: '#ffd60a', 'mark-text': '#000000' },
      cats: { standard: '#d9d9d9', work: '#8ab4ff', private: '#6ee06e', birthday: '#ff8ad0', vacation: '#ffc04d', important: '#ff7070' } },
    yellow: { mode: 'dark', partner: 'hcl', focus: '#ff66ff', v: {
      bg: '#000000', card: '#000000', text: '#ffff00', muted: '#f0f000', accent: '#00ffff', 'accent-dark': '#99ffff', border: '#ffff00', hl: '#262600',
      'on-accent': '#000000', 'input-bg': '#000000', 'input-border': '#ffff00', shadow: 'transparent', danger: '#ff8a8a', 'danger-bg': '#3d0000',
      warn: '#ffb84d', 'warn-bg': '#2e1a00', 'warn-border': '#ffb84d', special: '#ff9d3a', mark: '#ffff00', 'mark-text': '#000000' },
      cats: { standard: '#e6e6e6', work: '#00ffff', private: '#6ee06e', birthday: '#ff8ad0', vacation: '#ffc04d', important: '#ff7070' } },
    blue: { mode: 'dark', partner: 'creme', focus: '#ffd166', v: {
      bg: '#002a5c', card: '#00336e', text: '#ffffff', muted: '#d2e2ff', accent: '#ffd166', 'accent-dark': '#ffe2a3', border: '#5f8fd0', hl: '#0b4689',
      'on-accent': '#000000', 'input-bg': '#00224b', 'input-border': '#9cc3ff', shadow: 'rgba(0,0,0,.3)', danger: '#ffb0b0', 'danger-bg': '#4d1030',
      warn: '#ffd166', 'warn-bg': '#3a3010', 'warn-border': '#c9a240', special: '#ffb366', mark: '#ffd166', 'mark-text': '#000000' },
      cats: { standard: '#e0e0e0', work: '#9cc3ff', private: '#8ee08e', birthday: '#ff9ed8', vacation: '#ffc966', important: '#ff9090' } },
    sepia: { mode: 'light', partner: 'soft', focus: '#0050c8', v: {
      bg: '#f4ecd8', card: '#fbf6ea', text: '#3b2f1e', muted: '#5c4a30', accent: '#8a4b08', 'accent-dark': '#6b3a06', border: '#d9c9a6', hl: '#efe2c2',
      'on-accent': '#ffffff', 'input-bg': '#fffaf0', 'input-border': '#8b7650', shadow: 'rgba(59,47,30,.08)', danger: '#a1260d', 'danger-bg': '#f7dccb',
      warn: '#8a4300', 'warn-bg': '#f6e3c4', 'warn-border': '#c99a5a', special: '#a85400', mark: '#f0d27a', 'mark-text': '#3b2f1e' },
      cats: { standard: '#6b5d48', work: '#1f5fbf', private: '#2e7d32', birthday: '#ad1457', vacation: '#9a5800', important: '#b71c1c' } },
    creme: { mode: 'light', partner: 'blue', focus: '#c2185b', v: {
      bg: '#fdf6e3', card: '#fffdf5', text: '#1f2a44', muted: '#44506b', accent: '#1f5fbf', 'accent-dark': '#174a96', border: '#e3d8bc', hl: '#f3ead0',
      'on-accent': '#ffffff', 'input-bg': '#fffef8', 'input-border': '#7d7560', shadow: 'rgba(31,42,68,.06)', danger: '#b3261e', 'danger-bg': '#fbe0d8',
      warn: '#9a4600', 'warn-bg': '#fbecd2', 'warn-border': '#d9a45f', special: '#b85600', mark: '#ffe08a', 'mark-text': '#1f2a44' },
      cats: { standard: '#5f6672', work: '#1f5fbf', private: '#2e7d32', birthday: '#ad1457', vacation: '#9a5800', important: '#b3261e' } },
    soft: { mode: 'dark', partner: 'sepia', focus: '#ffb86c', v: {
      bg: '#1e1e1e', card: '#252526', text: '#d4d4d4', muted: '#a9a9a9', accent: '#6cb6ff', 'accent-dark': '#9ccfff', border: '#3c3c3c', hl: '#2d3a4a',
      'on-accent': '#0b1220', 'input-bg': '#1b1b1b', 'input-border': '#7a7a7a', shadow: 'rgba(0,0,0,.4)', danger: '#f48771', 'danger-bg': '#3d2222',
      warn: '#e5b567', 'warn-bg': '#3a2f1a', 'warn-border': '#8a6a2a', special: '#e8964a', mark: '#8a6a00', 'mark-text': '#ffffff' },
      cats: { standard: '#b0b0b0', work: '#6cb6ff', private: '#7fd18b', birthday: '#f28bc7', vacation: '#e5b567', important: '#f48771' } }
  };
  var SCHEME_ORDER = ['standard', 'hcl', 'hcd', 'yellow', 'blue', 'sepia', 'creme', 'soft'];
  // Eigene Kalendereinträge: Zeichen je Kategorie (bei hohem Kontrast und „Kontrast erhöhen“)
  var CAT_SYM = { standard: '●', work: '▲', private: '■', birthday: '◆', vacation: '★', important: '✚' };

  // ------------------------------------------------------------------ Texte
  var TXT = {
    de: {
      open: 'Anzeige-Einstellungen', title: 'Anzeige', close: 'Anzeige-Einstellungen schließen', closeTitle: 'Schließen (Esc)',
      intro: 'Änderungen wirken sofort und werden nur in diesem Browser gespeichert. Druck, PDF, Excel und CSV bleiben immer im Standard (schwarz auf weiß, 100 %).',
      secMode: 'Farbmodus', auto: 'Automatisch', light: 'Hell', dark: 'Dunkel', autoHint: '„Automatisch“ folgt der Systemeinstellung. Gleiche Einstellung wie der Schalter oben auf der Seite.',
      secScheme: 'Farbschema', tagLight: 'hell', tagDark: 'dunkel', tagBoth: 'hell und dunkel',
      schemes: { standard: 'Standard', hcl: 'Hoher Kontrast hell', hcd: 'Hoher Kontrast dunkel', yellow: 'Gelb auf Schwarz', blue: 'Weiß auf Blau', sepia: 'Sepia (augenschonend)', creme: 'Creme (Legasthenie)', soft: 'Dunkelgrau sanft' },
      partner: function (mode, chosen, shown) { return 'Im Farbmodus „' + mode + '“ wird statt „' + chosen + '“ das passende Schema „' + shown + '“ gezeigt.'; },
      contrastUp: 'Kontrast erhöhen', contrastUpHint: 'Gedämpfte Texte und Rahmen in voller Textfarbe; eigene Kalendereinträge mit eigenem Zeichen je Kategorie.',
      secColors: 'Eigene Farben', colorsFor: function (m) { return 'Gelten für den Farbmodus „' + m + '“. Für den anderen Farbmodus kannst du eigene Farben getrennt wählen.'; },
      slots: { bg: 'Hintergrund', text: 'Text', accent: 'Akzent (Knöpfe, Links, Auswahl)', border: 'Rahmen', focus: 'Fokusrahmen (Tastatur)' },
      std: 'Standard', change: 'Ändern', toStd: 'Standard', toStdLabel: function (s) { return s + ' auf Standard'; }, done: 'Fertig',
      sv: 'Sättigung und Helligkeit', svText: function (s, v) { return 'Sättigung ' + s + ' %, Helligkeit ' + v + ' %'; }, hue: 'Farbton',
      hex: 'HEX', rgb: 'RGB', hsl: 'HSL', name: 'Farbname', near: 'nächster Farbname', bad: 'Unbekannte Farbe – bitte z. B. #1a2b3c, rgb(26, 43, 60), hsl(210, 40%, 17%) oder navy eingeben.', swatches: 'Schnellauswahl',
      pickerFor: function (s) { return 'Farbwähler: ' + s; }, svKeys: 'Pfeiltasten: Sättigung (links/rechts) und Helligkeit (hoch/runter), mit Umschalt in größeren Schritten.',
      secCheck: 'Kontrastprüfung (WCAG 2.2)', aaa: 'AAA ✓', aa: 'AA ✓', fail: 'zu schwach ✗', fix: 'Verbessern', fixLabel: function (r) { return 'Verbessern: ' + r; }, need: 'mindestens',
      allOk: 'Alle Prüfungen bestanden.', nFail: function (n) { return n === 1 ? '1 Prüfung ist zu schwach.' : n + ' Prüfungen sind zu schwach.'; },
      failHint: 'Tipp: „Verbessern“ passt die betroffene eigene Farbe an. Sonst hilft „Kontrast erhöhen“ oder ein Schema mit hohem Kontrast.',
      rows: { text: 'Text auf Hintergrund', textCard: 'Text auf Karten und Fenstern', muted: 'Gedämpfter Text', link: 'Links und Akzent', btn: 'Text auf Knöpfen', field: 'Rahmen der Eingabefelder', focus: 'Fokusrahmen', hol: 'Kalender: Feiertag', school: 'Kalender: Ferienbalken', warn: 'Hinweise' },
      secFont: 'Schrift', font: 'Schriftart',
      fonts: { system: 'Systemschrift (Standard)', atkinson: 'Atkinson Hyperlegible – für Sehbehinderung entwickelt', lexend: 'Lexend – ruhiges, gut lesbares Schriftbild', opendyslexic: 'OpenDyslexic – für Legasthenie', verdana: 'Verdana', arial: 'Arial', tahoma: 'Tahoma', georgia: 'Georgia (mit Serifen)', custom: 'Eigene installierte Schrift …' },
      customName: 'Name der installierten Schrift', customPh: 'z. B. Calibri', found: 'Schrift gefunden.', notFound: 'Nicht gefunden – es wird die Systemschrift verwendet.', missing: 'Auf diesem Gerät nicht installiert – es wird eine Ersatzschrift verwendet.',
      size: 'Schriftgröße', weight: 'Schriftstärke', w400: 'Normal', w600: 'Halbfett', w700: 'Fett',
      weightNote: 'Atkinson Hyperlegible, Lexend und OpenDyslexic gibt es nur normal und fett; „Halbfett“ erscheint dort fett.',
      lh: 'Zeilenabstand', lhStd: 'Standard', ls: 'Buchstabenabstand', ws: 'Wortabstand',
      secBorder: 'Rahmen', bw: 'Rahmenstärke', bs: 'Rahmenart', bsNames: { solid: 'durchgezogen', dashed: 'gestrichelt', dotted: 'gepunktet', double: 'doppelt' },
      radius: 'Rundung', radii: ['eckig', 'wenig', 'Standard', 'stark'], fw: 'Fokusrahmen (Tastatur)', fwStd: 'Standard', strong: 'Kräftige Rahmen',
      secZoom: 'Zoom', zoomHint: 'Vergrößert oder verkleinert die ganze Seite. Der Zoom des Browsers (Strg + Plus/Minus, am Handy mit zwei Fingern) wirkt zusätzlich.',
      zoomExe: 'Gleiche Einstellung wie Strg + Plus, Strg + Minus und Strg + 0 im Programmfenster.',
      zoomExeOld: 'Im Windows-Programm: Strg + Plus, Strg + Minus, Strg + 0 oder Strg + Mausrad. Ab Programmversion 1.5.0 auch hier.',
      zoomLabel: function (p) { return 'Zoom ' + p + ' %'; },
      zoomCapped: function (w, e) { return 'Auf diesem Bildschirm wirken höchstens ' + e + ' %, damit die Seite nicht seitlich verrutscht. Für mehr: Schriftgröße erhöhen oder (am Handy) mit zwei Fingern zoomen.'; },
      secUse: 'Bedienung', ul: 'Links unterstreichen', big: 'Große Klickflächen (mindestens 44 × 44 Pixel)', motion: 'Animationen ausschalten',
      secReset: 'Zurücksetzen', resetSec: 'Abschnitt zurücksetzen', resetSecLabel: function (s) { return s + ': zurücksetzen'; }, resetAll: 'Alles zurücksetzen',
      resetQ: 'Alle Anzeige-Einstellungen auf Standard zurücksetzen? Auch der Farbmodus wird wieder „Automatisch“ (folgt der Systemeinstellung).', yes: 'Ja, zurücksetzen', no: 'Abbrechen',
      resetDone: 'Alle Anzeige-Einstellungen sind zurückgesetzt, Farbmodus „Automatisch“.', secDone: function (s) { return s + ' zurückgesetzt.'; },
      store: 'Gespeichert unter „zeitrechner-display“ im Speicher dieses Browsers. Nichts wird gesendet.',
      set: function (l, v) { return l + ': ' + v; }, on: 'ein', off: 'aus', pct: ' %', dec: ','
    },
    en: {
      open: 'Display settings', title: 'Display', close: 'Close display settings', closeTitle: 'Close (Esc)',
      intro: 'Changes take effect immediately and are stored in this browser only. Print, PDF, Excel and CSV always stay standard (black on white, 100 %).',
      secMode: 'Colour mode', auto: 'Automatic', light: 'Light', dark: 'Dark', autoHint: '“Automatic” follows the system setting. Same setting as the switch at the top of the page.',
      secScheme: 'Colour scheme', tagLight: 'light', tagDark: 'dark', tagBoth: 'light and dark',
      schemes: { standard: 'Standard', hcl: 'High contrast light', hcd: 'High contrast dark', yellow: 'Yellow on black', blue: 'White on blue', sepia: 'Sepia (easy on the eyes)', creme: 'Cream (dyslexia)', soft: 'Soft dark grey' },
      partner: function (mode, chosen, shown) { return 'In “' + mode + '” mode the matching scheme “' + shown + '” is shown instead of “' + chosen + '”.'; },
      contrastUp: 'Increase contrast', contrastUpHint: 'Muted text and borders in full text colour; own calendar entries get a symbol per category.',
      secColors: 'Custom colours', colorsFor: function (m) { return 'Apply to “' + m + '” mode. You can choose separate colours for the other mode.'; },
      slots: { bg: 'Background', text: 'Text', accent: 'Accent (buttons, links, selection)', border: 'Borders', focus: 'Focus ring (keyboard)' },
      std: 'Standard', change: 'Change', toStd: 'Standard', toStdLabel: function (s) { return s + ' to standard'; }, done: 'Done',
      sv: 'Saturation and brightness', svText: function (s, v) { return 'Saturation ' + s + ' %, brightness ' + v + ' %'; }, hue: 'Hue',
      hex: 'HEX', rgb: 'RGB', hsl: 'HSL', name: 'Colour name', near: 'nearest colour name', bad: 'Unknown colour – please enter e.g. #1a2b3c, rgb(26, 43, 60), hsl(210, 40%, 17%) or navy.', swatches: 'Quick picks',
      pickerFor: function (s) { return 'Colour picker: ' + s; }, svKeys: 'Arrow keys: saturation (left/right) and brightness (up/down); hold Shift for bigger steps.',
      secCheck: 'Contrast check (WCAG 2.2)', aaa: 'AAA ✓', aa: 'AA ✓', fail: 'too weak ✗', fix: 'Improve', fixLabel: function (r) { return 'Improve: ' + r; }, need: 'at least',
      allOk: 'All checks passed.', nFail: function (n) { return n === 1 ? '1 check is too weak.' : n + ' checks are too weak.'; },
      failHint: 'Tip: “Improve” adjusts the custom colour concerned. Otherwise try “Increase contrast” or a high-contrast scheme.',
      rows: { text: 'Text on background', textCard: 'Text on cards and windows', muted: 'Muted text', link: 'Links and accent', btn: 'Text on buttons', field: 'Input field borders', focus: 'Focus ring', hol: 'Calendar: public holiday', school: 'Calendar: school holiday bar', warn: 'Notices' },
      secFont: 'Font', font: 'Typeface',
      fonts: { system: 'System font (standard)', atkinson: 'Atkinson Hyperlegible – designed for low vision', lexend: 'Lexend – calm, easy to read', opendyslexic: 'OpenDyslexic – for dyslexia', verdana: 'Verdana', arial: 'Arial', tahoma: 'Tahoma', georgia: 'Georgia (serif)', custom: 'Installed font of your choice …' },
      customName: 'Name of the installed font', customPh: 'e.g. Calibri', found: 'Font found.', notFound: 'Not found – the system font is used.', missing: 'Not installed on this device – a fallback font is used.',
      size: 'Font size', weight: 'Font weight', w400: 'Normal', w600: 'Semibold', w700: 'Bold',
      weightNote: 'Atkinson Hyperlegible, Lexend and OpenDyslexic only come in normal and bold; “Semibold” is shown bold there.',
      lh: 'Line spacing', lhStd: 'Standard', ls: 'Letter spacing', ws: 'Word spacing',
      secBorder: 'Borders', bw: 'Border width', bs: 'Border style', bsNames: { solid: 'solid', dashed: 'dashed', dotted: 'dotted', double: 'double' },
      radius: 'Corner rounding', radii: ['square', 'slight', 'standard', 'strong'], fw: 'Focus ring (keyboard)', fwStd: 'Standard', strong: 'Strong borders',
      secZoom: 'Zoom', zoomHint: 'Enlarges or reduces the whole page. The browser zoom (Ctrl + plus/minus, pinch on phones) applies on top.',
      zoomExe: 'Same setting as Ctrl + plus, Ctrl + minus and Ctrl + 0 in the program window.',
      zoomExeOld: 'In the Windows program: Ctrl + plus, Ctrl + minus, Ctrl + 0 or Ctrl + mouse wheel. From program version 1.5.0 also here.',
      zoomLabel: function (p) { return 'Zoom ' + p + ' %'; },
      zoomCapped: function (w, e) { return 'On this screen at most ' + e + ' % takes effect so that the page does not need sideways scrolling. For more: increase the font size or (on phones) pinch to zoom.'; },
      secUse: 'Interaction', ul: 'Underline links', big: 'Large click targets (at least 44 × 44 pixels)', motion: 'Turn off animations',
      secReset: 'Reset', resetSec: 'Reset section', resetSecLabel: function (s) { return s + ': reset'; }, resetAll: 'Reset everything',
      resetQ: 'Reset all display settings to standard? The colour mode also goes back to “Automatic” (follows the system setting).', yes: 'Yes, reset', no: 'Cancel',
      resetDone: 'All display settings have been reset, colour mode “Automatic”.', secDone: function (s) { return s + ' reset.'; },
      store: 'Stored as “zeitrechner-display” in this browser’s storage. Nothing is sent.',
      set: function (l, v) { return l + ': ' + v; }, on: 'on', off: 'off', pct: ' %', dec: '.'
    }
  };
  function L() { return /^en/i.test(root.lang || '') ? TXT.en : TXT.de; }

  // ------------------------------------------------------------------ Speichern / Laden
  var S = load();
  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function pick(v, list, d) { return list.indexOf(v) >= 0 ? v : d; }
  function num(v, a, b, d) { v = +v; return isFinite(v) && v >= a && v <= b ? v : d; }
  function hexOk(x) { return typeof x === 'string' && /^#[0-9a-f]{6}$/.test(x) ? x : null; }
  function cleanColors(c) {
    var o = {};
    SLOTS.forEach(function (k) { var h = hexOk(c && c[k]); if (h) o[k] = h; });
    return o;
  }
  function sanitize(v) {
    var s = clone(DEF);
    if (!v || typeof v !== 'object') return s;
    s.scheme = SCHEMES[v.scheme] ? v.scheme : 'standard';
    s.colors = { light: cleanColors(v.colors && v.colors.light), dark: cleanColors(v.colors && v.colors.dark) };
    s.contrast = v.contrast === true;
    s.font = FONTS.some(function (f) { return f[0] === v.font; }) ? v.font : 'system';
    s.customFont = typeof v.customFont === 'string' ? v.customFont.replace(/[^\w \-.]/g, '').slice(0, 60) : '';
    s.fontScale = Math.round(num(v.fontScale, 0.8, 2, 1) * 10) / 10;
    s.fontWeight = pick(v.fontWeight, WEIGHTS, 400);
    s.lineHeight = pick(v.lineHeight, LH, 0);
    s.letterSpacing = Math.round(num(v.letterSpacing, 0, 0.12, 0) * 100) / 100;
    s.wordSpacing = Math.round(num(v.wordSpacing, 0, 0.16, 0) * 100) / 100;
    s.borderWidth = Math.round(num(v.borderWidth, 1, 4, 1));
    s.borderStyle = pick(v.borderStyle, BS, 'solid');
    s.radius = pick(v.radius, RADII, 1);
    s.strongBorders = v.strongBorders === true;
    s.focusWidth = pick(v.focusWidth, FOCUS, 0);
    s.zoom = pick(v.zoom, ZOOMS, 1);
    s.underlineLinks = v.underlineLinks === true;
    s.bigTargets = v.bigTargets === true;
    s.noMotion = v.noMotion === true;
    return s;
  }
  function load() { try { return sanitize(JSON.parse(localStorage.getItem(KEY))); } catch (e) { return clone(DEF); } }
  function isDefault() { return JSON.stringify(S) === JSON.stringify(DEF); }
  function save() {
    try { if (isDefault()) localStorage.removeItem(KEY); else localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {}
  }

  // ------------------------------------------------------------------ Farbrechnung
  function clamp(v, a, b) { return Math.min(b, Math.max(a, v)); }
  function hexToRgb(h) { var n = parseInt(h.slice(1), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; }
  function rgbToHex(r, g, b) { return '#' + [r, g, b].map(function (v) { return ('0' + clamp(Math.round(v), 0, 255).toString(16)).slice(-2); }).join(''); }
  function rgbToHsv(r, g, b) {
    r /= 255; g /= 255; b /= 255;
    var mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn, h = 0;
    if (d) h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
    return [(h * 60 + 360) % 360, mx ? d / mx : 0, mx];
  }
  function hsvToRgb(h, s, v) { function f(n) { var k = (n + h / 60) % 6; return (v - v * s * Math.max(0, Math.min(k, 4 - k, 1))) * 255; } return [f(5), f(3), f(1)]; }
  function rgbToHsl(r, g, b) {
    r /= 255; g /= 255; b /= 255;
    var mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, d = mx - mn, h = 0, s = 0;
    if (d) { s = d / (1 - Math.abs(2 * l - 1)); h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; }
    return [Math.round((h * 60 + 360) % 360), Math.round(s * 100), Math.round(l * 100)];
  }
  function lum(hex) {
    var c = hexToRgb(hex).map(function (v) { v /= 255; return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); });
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  }
  function contrast(a, b) { var x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); }
  function mix(a, b, t) { var A = hexToRgb(a), B = hexToRgb(b); return rgbToHex(A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t, A[2] + (B[2] - A[2]) * t); }
  function readable(bg) { return contrast(bg, '#ffffff') >= contrast(bg, '#000000') ? '#ffffff' : '#000000'; }
  // Vordergrund so lange Richtung Schwarz bzw. Weiß schieben, bis das Verhältnis erreicht ist
  function ensure(fg, bg, ratio) {
    if (contrast(fg, bg) >= ratio) return fg;
    var target = contrast('#000000', bg) >= contrast('#ffffff', bg) ? '#000000' : '#ffffff';
    for (var t = 0.05; t < 1; t += 0.05) { var c = mix(fg, target, t); if (contrast(c, bg) >= ratio) return c; }
    return target;
  }
  var ctx2d = null;
  // akzeptiert #hex, #abc, rgb(), hsl() und CSS-Farbnamen; Ergebnis #rrggbb oder null
  function parseAny(str) {
    str = String(str || '').trim().toLowerCase();
    if (!str) return null;
    if (/^#?[0-9a-f]{6}$/.test(str)) return '#' + str.replace('#', '');
    if (/^#?[0-9a-f]{3}$/.test(str)) return '#' + str.replace('#', '').split('').map(function (c) { return c + c; }).join('');
    if (!/^[a-z]+$/.test(str) && !/^(rgb|hsl)a?\(/.test(str)) {
      // „26, 43, 60“ als RGB verstehen
      var m3 = str.match(/^(\d{1,3})\s*[,; ]\s*(\d{1,3})\s*[,; ]\s*(\d{1,3})$/);
      if (m3) str = 'rgb(' + m3[1] + ',' + m3[2] + ',' + m3[3] + ')'; else return null;
    }
    if (!ctx2d) try { ctx2d = document.createElement('canvas').getContext('2d'); } catch (e) { return null; }
    if (!ctx2d) return null;
    ctx2d.fillStyle = '#010203'; ctx2d.fillStyle = str;
    var v = ctx2d.fillStyle;
    if (v === '#010203' && str !== 'rgb(1,2,3)') return null;
    if (v.charAt(0) === '#') return v;
    var m = v.match(/[\d.]+/g); return m ? rgbToHex(+m[0], +m[1], +m[2]) : null;
  }
  var NAMES = ('aliceblue antiquewhite aqua aquamarine azure beige bisque black blanchedalmond blue blueviolet brown burlywood cadetblue chartreuse chocolate coral ' +
    'cornflowerblue cornsilk crimson cyan darkblue darkcyan darkgoldenrod darkgray darkgreen darkkhaki darkmagenta darkolivegreen darkorange darkorchid darkred ' +
    'darksalmon darkseagreen darkslateblue darkslategray darkturquoise darkviolet deeppink deepskyblue dimgray dodgerblue firebrick floralwhite forestgreen fuchsia ' +
    'gainsboro ghostwhite gold goldenrod gray green greenyellow honeydew hotpink indianred indigo ivory khaki lavender lavenderblush lawngreen lemonchiffon lightblue ' +
    'lightcoral lightcyan lightgoldenrodyellow lightgray lightgreen lightpink lightsalmon lightseagreen lightskyblue lightslategray lightsteelblue lightyellow lime ' +
    'limegreen linen magenta maroon mediumaquamarine mediumblue mediumorchid mediumpurple mediumseagreen mediumslateblue mediumspringgreen mediumturquoise ' +
    'mediumvioletred midnightblue mintcream mistyrose moccasin navajowhite navy oldlace olive olivedrab orange orangered orchid palegoldenrod palegreen paleturquoise ' +
    'palevioletred papayawhip peachpuff peru pink plum powderblue purple rebeccapurple red rosybrown royalblue saddlebrown salmon sandybrown seagreen seashell sienna ' +
    'silver skyblue slateblue slategray snow springgreen steelblue tan teal thistle tomato turquoise violet wheat white whitesmoke yellow yellowgreen').split(' ');
  var nameHex = null;
  function nearestName(hex) {
    if (!nameHex) nameHex = NAMES.map(function (n) { return [n, parseAny(n)]; }).filter(function (x) { return x[1]; });
    var A = hexToRgb(hex), best = null, bd = 1e9;
    nameHex.forEach(function (x) {
      var B = hexToRgb(x[1]), d = Math.pow(A[0] - B[0], 2) * 0.3 + Math.pow(A[1] - B[1], 2) * 0.59 + Math.pow(A[2] - B[2], 2) * 0.11;
      if (d < bd) { bd = d; best = x; }
    });
    return best ? best[0] + (bd < 1 ? '' : ' (≈)') : '';
  }

  // ------------------------------------------------------------------ Farbmodus und Schema
  var mqDark = window.matchMedia ? matchMedia('(prefers-color-scheme: dark)') : { matches: false };
  var mqMotion = window.matchMedia ? matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
  function storedTheme() { try { var t = localStorage.getItem(THEME_KEY); return t === 'light' || t === 'dark' ? t : 'auto'; } catch (e) { return 'auto'; } }
  function effMode() { var t = root.getAttribute('data-theme'); return t === 'light' || t === 'dark' ? t : (mqDark.matches ? 'dark' : 'light'); }
  function effSchemeId(mode) {
    var id = S.scheme, sc = SCHEMES[id];
    if (sc.mode && sc.mode !== mode) id = sc.partner;
    return id;
  }
  // Farbmodus wie der Schnellschalter setzen (gleicher Speicher, gleiche Wirkung)
  function setTheme(t) {
    try { localStorage.setItem(THEME_KEY, t); } catch (e) {}
    if (t === 'auto') root.removeAttribute('data-theme'); else root.setAttribute('data-theme', t);
    document.querySelectorAll('input[name="theme"]').forEach(function (r) { r.checked = r.value === t; });
  }

  // Alle Farbvariablen für den aktuellen Zustand; null = Standard der Seite (nichts überschreiben)
  var EFF = null; // wirksame Werte (auch für Standard) für die Kontrastprüfung
  function computeVars(mode) {
    var id = effSchemeId(mode), sc = SCHEMES[id], cust = S.colors[mode] || {};
    var hasCust = SLOTS.some(function (k) { return cust[k]; });
    var o = {}, k;
    var base = sc.v || STD[mode];
    for (k in base) o[k] = base[k];
    var cats = sc.cats || (mode === 'dark' ? CATS_STD_DARK : CATS_STD);
    for (k in cats) o['cat-' + k] = cats[k];
    o['zr-focus'] = sc.focus || o.accent;
    var changed = id !== 'standard' || hasCust || S.contrast || S.strongBorders;
    if (!changed) { EFF = o; return null; }
    var dark = lum(o.bg) < 0.18;
    if (cust.bg || cust.text) {
      var bg = cust.bg || o.bg, text = cust.text || o.text;
      // hell oder dunkel nur nach dem Hintergrund selbst (nicht im Vergleich zum Text)
      dark = contrast(bg, '#ffffff') > contrast(bg, '#000000');
      o.bg = bg; o.text = text;
      if (cust.bg) {
        o.card = dark ? mix(bg, '#ffffff', 0.05) : mix(bg, '#ffffff', 0.6);
        o['input-bg'] = dark ? mix(bg, '#000000', 0.2) : mix(bg, '#ffffff', 0.85);
        o.shadow = dark ? 'rgba(0,0,0,.4)' : 'rgba(0,0,0,.06)';
        o['danger-bg'] = mix(o.card, o.danger, dark ? 0.22 : 0.12);
        o['warn-bg'] = mix(o.card, o.warn, dark ? 0.2 : 0.12);
        o['warn-border'] = mix(o.card, o.warn, 0.55);
        o.mark = mix(o.card, dark ? '#a16207' : '#fde047', 0.75);
      }
      o.muted = mix(text, o.card, 0.3);
      o.border = mix(o.card, text, 0.2);
      o['input-border'] = mix(text, o.card, 0.4);
      o.hl = mix(o.card, o.accent, dark ? 0.22 : 0.1);
    }
    if (cust.accent) {
      o.accent = cust.accent;
      o['accent-dark'] = mix(cust.accent, dark ? '#ffffff' : '#000000', 0.25);
      o.hl = mix(o.card, cust.accent, dark ? 0.22 : 0.1);
    }
    if (cust.accent || cust.bg) o['on-accent'] = readable(o.accent);
    if (cust.border) { o.border = cust.border; o['input-border'] = cust.border; }
    if (cust.focus) o['zr-focus'] = cust.focus;
    if (S.contrast) {
      o.muted = o.text; o.border = cust.border || o.text; o['input-border'] = cust.border || o.text;
      o.hl = mix(o.card, o.accent, dark ? 0.3 : 0.18); o.shadow = 'transparent';
    }
    if (S.strongBorders) { o.border = cust.border || mix(o.text, o.card, 0.1); o['input-border'] = cust.border || o.text; }
    // Abgeleitete Farben sicher lesbar halten (eigene Text-/Hintergrund-/Akzentfarben bleiben, wie gewählt)
    var T = S.contrast ? 7 : 4.5;
    o['mark-text'] = readable(o.mark);
    o.muted = ensure(o.muted, o.card, T);
    o['input-border'] = ensure(o['input-border'], o['input-bg'], 3);
    o.danger = ensure(o.danger, o['danger-bg'], T);
    o['cal-hol'] = sc.v || cust.bg ? o.danger : ensure(o['cal-hol'] || o.danger, o['danger-bg'], T);
    o.warn = ensure(o.warn, o['warn-bg'], T);
    o.special = ensure(o.special, o.card, 3);
    if (!cust.focus) o['zr-focus'] = ensure(o['zr-focus'], o.card, 3);
    for (k in cats) o['cat-' + k] = ensure(o['cat-' + k], o.card, 3);
    o['color-scheme'] = dark ? 'dark' : 'light';
    EFF = o;
    return o;
  }

  // ------------------------------------------------------------------ Anwenden
  function fontStack() {
    if (S.font === 'custom') return S.customFont ? '"' + S.customFont + '", system-ui, sans-serif' : null;
    var f = FONTS.filter(function (x) { return x[0] === S.font; })[0];
    return f && f[1];
  }
  var DESK = window.zrDesktop || null;
  function deskZoomApi() { return DESK && DESK.zoom && typeof DESK.zoom.set === 'function' ? DESK.zoom : null; }
  // Wirksamer Zoom im Browser: höchstens so groß, dass die Seite noch mindestens 320 CSS-Pixel breit ist (WCAG 1.4.10),
  // sonst müsste man am Handy seitlich scrollen. Im Programm zoomt das Fenster selbst.
  function zoomCap() { var w = window.innerWidth || root.clientWidth || 1280; return Math.max(1, Math.floor(w / 320 * 100) / 100); }
  function cssZoom() { return DESK ? 1 : (S.zoom > 1 ? Math.min(S.zoom, zoomCap()) : S.zoom); }

  var styleVars = document.createElement('style'); styleVars.id = 'zr-display';
  var styleBase = document.createElement('style'); styleBase.id = 'zr-display-base';
  styleBase.textContent = baseCss();
  (document.head || root).appendChild(styleBase);
  (document.head || root).appendChild(styleVars);

  function apply() {
    var mode = effMode(), v = computeVars(mode), rules = [], k;
    if (v) {
      var decl = [];
      for (k in v) if (k !== 'color-scheme') decl.push('--' + k + ':' + v[k]);
      decl.push('color-scheme:' + v['color-scheme']);
      rules.push(decl.join(';'));
    }
    var x = [], stack = fontStack(), z = cssZoom();
    if (stack) x.push('--zr-font:' + stack);
    if (S.fontScale !== 1) x.push('font-size:' + Math.round(S.fontScale * 100) + '%');
    if (S.fontWeight !== 400) x.push('--zr-fwb:' + S.fontWeight);
    if (S.lineHeight) x.push('--zr-lh:' + S.lineHeight);
    if (S.letterSpacing) x.push('--zr-ls:' + S.letterSpacing + 'em');
    if (S.wordSpacing) x.push('--zr-ws:' + S.wordSpacing + 'em');
    var bw = S.strongBorders ? Math.max(2, S.borderWidth) : S.borderWidth;
    if (bw !== 1) x.push('--zr-bw:' + bw + 'px');
    if (S.borderStyle !== 'solid') x.push('--zr-bs:' + S.borderStyle);
    if (S.radius !== 1) x.push('--zr-rf:' + S.radius);
    var focusOn = S.focusWidth || (v && (S.scheme !== 'standard' || S.contrast)) || (S.colors[mode] || {}).focus;
    if (focusOn) x.push('--zr-fw:' + (S.focusWidth || 3) + 'px');
    if (z !== 1) x.push('zoom:' + z, '--zr-zoom:' + z);
    if (x.length) rules.push(x.join(';'));
    styleVars.textContent = rules.length ? '@media screen{:root:root:root{' + rules.join(';') + '}}' : '';
    var cl = root.classList;
    cl.toggle('zr-font', !!stack);
    cl.toggle('zr-fw', S.fontWeight !== 400);
    cl.toggle('zr-lh', !!S.lineHeight);
    cl.toggle('zr-ls', !!S.letterSpacing);
    cl.toggle('zr-ws', !!S.wordSpacing);
    cl.toggle('zr-focus', !!focusOn);
    cl.toggle('zr-ul', S.underlineLinks);
    cl.toggle('zr-big', S.bigTargets);
    cl.toggle('zr-nomotion', S.noMotion);
    cl.toggle('zr-zoom', z !== 1);
    cl.toggle('zr-sz', z > 1 || S.fontScale > 1 || !!stack || S.fontWeight !== 400 || !!S.letterSpacing || !!S.wordSpacing || S.bigTargets);
    var shapes = shapesOn(mode);
    var changedShapes = cl.contains('zr-shapes') !== shapes;
    cl.toggle('zr-shapes', shapes);
    if (!root.classList.length) root.removeAttribute('class');
    try { document.dispatchEvent(new CustomEvent('zr-display', { detail: { shapes: shapes, changedShapes: changedShapes } })); } catch (e) {}
  }
  function shapesOn(mode) { var id = effSchemeId(mode || effMode()); return S.contrast || id === 'hcl' || id === 'hcd' || id === 'yellow'; }

  function baseCss() {
    var f = FACES.map(function (x) {
      return '@font-face{font-family:"' + x[0] + '";src:url("' + BASE + 'fonts/' + x[1] + '-latin-400-normal.woff2") format("woff2");font-weight:100 500;font-style:normal;font-display:swap}' +
        '@font-face{font-family:"' + x[0] + '";src:url("' + BASE + 'fonts/' + x[1] + '-latin-700-normal.woff2") format("woff2");font-weight:600 900;font-style:normal;font-display:swap}';
    }).join('');
    var D = 'dialog.zrd';
    return f + '@media screen{' +
      'html.zr-font body,html.zr-font button,html.zr-font input,html.zr-font select,html.zr-font textarea,html.zr-font dialog,html.zr-font .calc-res.err{font-family:var(--zr-font)!important}' +
      'html.zr-fw body{font-weight:var(--zr-fwb)}' +
      'html.zr-lh body,html.zr-lh p,html.zr-lh li,html.zr-lh td,html.zr-lh dd,html.zr-lh dt,html.zr-lh summary,html.zr-lh label,html.zr-lh .hint,html.zr-lh .sub,html.zr-lh .lead{line-height:var(--zr-lh)!important}' +
      'html.zr-ls body *{letter-spacing:var(--zr-ls)!important}' +
      'html.zr-ws body *{word-spacing:var(--zr-ws)!important}' +
      'html.zr-focus :focus-visible,html.zr-focus input:focus-visible+span{outline:var(--zr-fw,3px) solid var(--zr-focus,var(--accent))!important;outline-offset:2px!important}' +
      'html.zr-ul a,html.zr-ul button.fb-open,html.zr-ul button.link{text-decoration:underline!important;text-underline-offset:.15em}' +
      'html.zr-nomotion *,html.zr-nomotion *::before,html.zr-nomotion *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}' +
      'html.zr-big button,html.zr-big select,html.zr-big input:not([type=checkbox]):not([type=radio]):not([type=range]),html.zr-big summary{min-height:44px}' +
      'html.zr-big button.calc-open,html.zr-big button.cal-open,html.zr-big button.zr-disp-open,html.zr-big button.cal-x,html.zr-big button.calc-x,html.zr-big button.zrd-x{min-width:44px;min-height:44px;height:auto}' +
      'html.zr-big .theme-switch span,html.zr-big .switch label>span,html.zr-big .switch .sw-label,html.zr-big .switch .sw-btn{min-height:44px;display:flex;align-items:center;justify-content:center}' +
      'html.zr-big .top-nav a,html.zr-big button.fb-open,html.zr-big .license a{display:inline-flex;align-items:center;min-height:44px}' +
      'html.zr-big input[type=checkbox],html.zr-big input[type=radio]{min-width:22px;min-height:22px}' +
      'html.zr-big .cal-grid td.cal-day{height:2.75rem;min-height:44px}' +
      // Größere Schrift/Zoom: Umschalter und Kopfzeilen dürfen umbrechen statt über den Rand zu laufen
      'html.zr-sz .theme-switch,html.zr-sz .switch{flex-wrap:wrap;max-width:100%;border-radius:calc(14px * var(--zr-rf,1))}' +
      'html.zr-sz .theme-switch span,html.zr-sz .switch label>span,html.zr-sz .switch .sw-label,html.zr-sz .switch .sw-btn{white-space:normal;overflow-wrap:anywhere}' +
      'html.zr-sz .switch .sw-label{border-right:0}' +
      'html.zr-sz .top-bar,html.zr-sz .top-nav{min-width:0;max-width:100%}' +
      'html.zr-sz body{overflow-wrap:anywhere}html.zr-sz .wt-soll,html.zr-sz .radio{flex-wrap:wrap}html.zr-sz .sv-table-wrap{overflow-x:auto}' +
      'html.zr-sz th,html.zr-sz td{overflow-wrap:anywhere;hyphens:auto}html.zr-sz th{letter-spacing:0}' +
      'html.zr-sz .wt-extra{grid-template-columns:repeat(auto-fit,minmax(min(100%,14rem),1fr))}html.zr-sz .wt-mini,html.zr-sz .wt-box,html.zr-sz .field{min-width:0}html.zr-sz .val,html.zr-sz .wt-read{overflow-wrap:anywhere}' +
      // Zoom: Fenster dürfen nicht größer als der sichtbare Bereich werden
      'html.zr-zoom dialog{max-width:calc((100vw - 24px) / var(--zr-zoom))!important;max-height:calc((100dvh - 24px) / var(--zr-zoom))!important}' +
      'html.zr-zoom dialog>div{max-height:calc((100dvh - 26px) / var(--zr-zoom))!important}' +
      '}' +
      '@media print{html{zoom:1!important}button.zr-disp-open,' + D + '{display:none!important}}' +
      // Knopf in der Kopfzeile (Zeitrechner.html, TimeConverter.html)
      'button.zr-disp-open.zr-head{flex:none;align-self:stretch;display:inline-flex;align-items:center;gap:5px;margin:0;padding:0 12px;font:inherit;font-size:.8125rem;font-weight:max(600,var(--zr-fwb,400));line-height:1.2;' +
      'border:var(--zr-bw,1px) var(--zr-bs,solid) var(--input-border);border-radius:calc(999px * var(--zr-rf,1));background:var(--card);color:var(--text);cursor:pointer;white-space:nowrap}' +
      'button.zr-disp-open.zr-head:hover{background:var(--hl)}' +
      'button.zr-disp-open.zr-head:focus-visible{outline:2px solid var(--accent);outline-offset:2px}' +
      '.zr-sr{position:absolute!important;width:1px!important;height:1px!important;overflow:hidden!important;clip:rect(0 0 0 0)!important;white-space:nowrap!important;margin:0!important;padding:0!important}' +
      '@media (max-width:600px){button.zr-disp-open.zr-head{width:2rem;padding:0;justify-content:center;font-size:1rem}button.zr-disp-open.zr-head .zr-disp-txt{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}}' +
      // Dialog
      D + '{padding:0;border:var(--zr-bw,1px) var(--zr-bs,solid) var(--border);border-radius:calc(14px * var(--zr-rf,1));background:var(--card);color:var(--text);box-shadow:0 12px 40px rgba(0,0,0,.35);' +
      'width:36rem;max-width:calc(100vw - 24px);max-height:calc(100vh - 24px);max-height:calc(100dvh - 24px);overflow:hidden;overscroll-behavior:contain;' +
      'font-family:"Segoe UI",system-ui,-apple-system,sans-serif;font-size:.9375rem;line-height:1.45;text-align:left}' +
      D + '::backdrop{background:rgba(0,0,0,.45)}' +
      D + ' .zrd-box{display:flex;flex-direction:column;max-height:calc(100vh - 26px);max-height:calc(100dvh - 26px)}' +
      D + ' .zrd-head{display:flex;align-items:center;gap:8px;padding:10px 8px 8px 16px;flex:none;border-bottom:var(--zr-bw,1px) var(--zr-bs,solid) var(--border)}' +
      D + ' .zrd-head h2{flex:1 1 auto;min-width:0;margin:0;font-size:1.0625rem;line-height:1.3;border-radius:4px}' +
      D + ' .zrd-head h2:focus{outline:none}' + D + ' .zrd-head h2:focus-visible{outline:2px solid var(--accent);outline-offset:2px}' +
      D + ' button.zrd-x{flex:none;min-width:44px;min-height:44px;padding:0 10px;border:0;border-radius:calc(8px * var(--zr-rf,1));background:transparent;color:var(--muted);font:inherit;font-size:1.625rem;line-height:1;cursor:pointer}' +
      D + ' button.zrd-x:hover{background:var(--hl);color:var(--text)}' +
      D + ' .zrd-scroll{overflow-x:hidden;overflow-y:auto;overscroll-behavior:contain;padding:4px 16px 16px;min-height:0}' +
      D + ' .zrd-intro{margin:8px 0 4px;font-size:.8125rem;color:var(--muted)}' +
      D + ' section{border-top:var(--zr-bw,1px) var(--zr-bs,solid) var(--border);padding:12px 0 4px;margin-top:10px}' +
      D + ' section:first-of-type{border-top:0;margin-top:0}' +
      D + ' h3{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:0 0 8px;font-size:1rem;line-height:1.3}' +
      D + ' h3 .zrd-rs{margin-left:auto}' +
      D + ' fieldset{border:0;margin:0 0 8px;padding:0;min-width:0}' +
      D + ' legend{padding:0;margin:0 0 4px;font-size:.8125rem;font-weight:max(600,var(--zr-fwb,400));color:var(--muted)}' +
      D + ' label{display:flex;align-items:center;gap:8px;margin:0;font-size:.9375rem;font-weight:max(400,var(--zr-fwb,400));color:var(--text);cursor:pointer}' +
      D + ' .zrd-row{display:grid;grid-template-columns:minmax(0,1fr);gap:4px;margin:0 0 10px}' +
      D + ' .zrd-row>label,' + D + ' .zrd-lbl{font-size:.8125rem;font-weight:max(600,var(--zr-fwb,400));color:var(--muted);cursor:default}' +
      D + ' .zrd-rng{display:flex;align-items:center;gap:10px}' +
      D + ' .zrd-rng input{flex:1 1 auto;min-width:0;width:auto;margin:0;padding:0;accent-color:var(--accent)}' +
      D + ' output{flex:none;min-width:4.2em;text-align:right;font-variant-numeric:tabular-nums;font-weight:max(600,var(--zr-fwb,400))}' +
      D + ' select,' + D + ' input[type=text]{font:inherit;width:100%;padding:8px 10px;border:var(--zr-bw,1px) var(--zr-bs,solid) var(--input-border);border-radius:calc(8px * var(--zr-rf,1));background:var(--input-bg);color:var(--text);min-width:0}' +
      D + ' input[type=checkbox],' + D + ' input[type=radio]{width:auto;height:auto;margin:0;padding:0;flex:none;accent-color:var(--accent)}' +
      D + ' .zrd-opts{display:flex;flex-wrap:wrap;gap:6px 16px}' +
      D + ' .zrd-schemes{display:grid;grid-template-columns:repeat(auto-fill,minmax(14rem,1fr));gap:6px}' +
      D + ' .zrd-schemes label{padding:6px 8px;border:var(--zr-bw,1px) var(--zr-bs,solid) var(--border);border-radius:calc(8px * var(--zr-rf,1))}' +
      D + ' .zrd-schemes label:has(input:checked){border-color:var(--accent);box-shadow:inset 0 0 0 1px var(--accent)}' +
      D + ' .zrd-prev{flex:none;display:inline-flex;align-items:center;justify-content:center;width:2.4em;height:1.6em;border-radius:4px;border:1px solid;font-weight:700;font-size:.8125rem}' +
      D + ' .zrd-tag{color:var(--muted);font-size:.8125rem}' +
      D + ' .zrd-note{margin:4px 0 8px;font-size:.8125rem;color:var(--muted)}' +
      D + ' .zrd-note:empty{display:none}' +
      D + ' button.zrd-b{font:inherit;font-size:.8125rem;font-weight:max(600,var(--zr-fwb,400));line-height:1.25;margin:0;padding:6px 12px;min-height:2rem;border:var(--zr-bw,1px) var(--zr-bs,solid) var(--accent);border-radius:calc(8px * var(--zr-rf,1));background:var(--card);color:var(--accent);cursor:pointer}' +
      D + ' button.zrd-b:hover{background:var(--hl)}' +
      D + ' button.zrd-b.zrd-main{background:var(--accent);color:var(--on-accent)}' +
      D + ' button.zrd-b.zrd-danger{border-color:var(--danger);color:var(--danger)}' +
      D + ' button.zrd-b[aria-pressed=true]{background:var(--accent);color:var(--on-accent)}' +
      D + ' button:focus-visible,' + D + ' input:focus-visible,' + D + ' select:focus-visible,' + D + ' [tabindex]:focus-visible{outline:2px solid var(--accent);outline-offset:2px}' +
      D + ' .zrd-colors{list-style:none;margin:0;padding:0}' +
      D + ' .zrd-colors>li{border-bottom:1px dashed var(--border);padding:6px 0}' +
      D + ' .zrd-crow{display:flex;align-items:center;gap:8px;flex-wrap:wrap}' +
      D + ' .zrd-sw{flex:none;width:1.6em;height:1.6em;border-radius:6px;border:1px solid var(--input-border)}' +
      D + ' .zrd-cname{flex:1 1 10em;min-width:0}' +
      D + ' .zrd-crow code{font-family:Consolas,"Cascadia Mono",monospace;font-size:.8125rem;color:var(--muted)}' +
      D + ' .zrd-pick{margin:8px 0 4px;padding:10px;border:var(--zr-bw,1px) var(--zr-bs,solid) var(--border);border-radius:calc(10px * var(--zr-rf,1));background:var(--hl)}' +
      D + ' .zrd-svw{position:relative;height:150px;border-radius:8px;touch-action:none;cursor:crosshair;border:1px solid var(--input-border)}' +
      D + ' .zrd-svw .zrd-sv{position:absolute;inset:0;border-radius:7px;background:linear-gradient(to top,#000,rgba(0,0,0,0)),linear-gradient(to right,#fff,rgba(255,255,255,0))}' +
      D + ' .zrd-dot{position:absolute;width:18px;height:18px;margin:-9px 0 0 -9px;border-radius:50%;border:2px solid #fff;box-shadow:0 0 0 2px #000;pointer-events:none}' +
      D + ' .zrd-hue{width:100%;margin:10px 0 6px;accent-color:var(--accent)}' +
      D + ' .zrd-fields{display:grid;grid-template-columns:repeat(auto-fill,minmax(9rem,1fr));gap:6px 10px}' +
      D + ' .zrd-fields label{display:grid;gap:2px;font-size:.75rem;color:var(--muted);font-weight:max(600,var(--zr-fwb,400))}' +
      D + ' .zrd-fields input{padding:6px 8px;font-family:Consolas,"Cascadia Mono",monospace}' +
      D + ' .zrd-swl{display:flex;flex-wrap:wrap;gap:4px;margin:8px 0;padding:0;list-style:none}' +
      D + ' .zrd-swl button{width:30px;height:30px;min-height:0;padding:0;border-radius:6px;border:1px solid var(--input-border);cursor:pointer}' +
      D + ' .zrd-err{color:var(--danger);font-size:.8125rem;margin:4px 0 0}' +
      D + ' .zrd-err:empty{display:none}' +
      D + ' .zrd-check{list-style:none;margin:0;padding:0;font-size:.875rem}' +
      D + ' .zrd-check li{display:flex;flex-wrap:wrap;align-items:center;gap:4px 10px;padding:4px 0;border-bottom:1px dashed var(--border)}' +
      D + ' .zrd-check .zrd-cl{flex:1 1 12em;min-width:0}' +
      D + ' .zrd-check .zrd-r{font-variant-numeric:tabular-nums;min-width:4.5em;text-align:right}' +
      D + ' .zrd-check .zrd-st{font-weight:max(700,var(--zr-fwb,400));min-width:7em}' +
      D + ' .zrd-check .ok{color:var(--text)}' + D + ' .zrd-check .bad{color:var(--danger)}' +
      D + ' .zrd-sum{margin:6px 0 0;font-weight:max(600,var(--zr-fwb,400))}' +
      D + ' .zrd-zooms{display:flex;flex-wrap:wrap;gap:4px}' +
      D + ' .zrd-zooms button.zrd-b{min-width:3.6em;padding:6px 6px}' +
      D + ' .zrd-confirm{margin:8px 0 0;padding:10px;border:var(--zr-bw,1px) var(--zr-bs,solid) var(--danger);border-radius:calc(8px * var(--zr-rf,1));display:flex;flex-wrap:wrap;gap:8px}' +
      D + ' .zrd-confirm p{margin:0;flex-basis:100%}' +
      D + ' .zrd-store{font-size:.75rem;color:var(--muted);margin:14px 0 0}' +
      'html.zr-big ' + D + ' button.zrd-b,html.zr-big ' + D + ' .zrd-schemes label,html.zr-big ' + D + ' .zrd-opts label{min-height:44px}' +
      'html.zr-big ' + D + ' .zrd-swl button{width:44px;height:44px}' +
      '@media (max-width:600px){' + D + '{width:100%;max-width:100%;margin:auto 0 0;border-radius:16px 16px 0 0;border-bottom:none;max-height:calc(100vh - 12px);max-height:calc(100dvh - 12px);' +
      'padding-bottom:env(safe-area-inset-bottom);padding-left:env(safe-area-inset-left);padding-right:env(safe-area-inset-right)}' +
      D + ' .zrd-box{max-height:calc(100vh - 14px);max-height:calc(100dvh - 14px)}' + D + ' .zrd-scroll{padding:4px 12px 14px}' +
      D + ' .zrd-schemes{grid-template-columns:minmax(0,1fr)}}' +
      // Eingabefelder im Dialog am Handy/iPhone mindestens 16 px (sonst zoomt Safari hinein)
      '@media screen and (max-width:600px),screen and (hover:none) and (pointer:coarse){' + D + ' select,' + D + ' input[type=text]{font-size:max(calc(16px / var(--zr-zoom,1)),1rem)!important}}' +
      '@supports (-webkit-touch-callout:none){' + D + ' select,' + D + ' input[type=text]{font-size:max(calc(16px / var(--zr-zoom,1)),1rem)!important}}';
  }

  apply();

  // Änderungen von außen: Schnellschalter (data-theme), Systemfarbe, anderer Tab, Zurück-Taste
  try {
    new MutationObserver(function () { apply(); sync(); }).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
  } catch (e) {}
  function onMq() { apply(); sync(); }
  var rzT = null;
  window.addEventListener('resize', function () { if (S.zoom <= 1 || DESK) return; clearTimeout(rzT); rzT = setTimeout(function () { apply(); sync(); }, 120); });
  if (mqDark.addEventListener) mqDark.addEventListener('change', onMq); else if (mqDark.addListener) mqDark.addListener(onMq);
  window.addEventListener('storage', function (e) {
    if (e.key === KEY || e.key === null) { S = load(); apply(); sync(); }
    else if (e.key === THEME_KEY) { var t = storedTheme(); if (t === 'auto') root.removeAttribute('data-theme'); else root.setAttribute('data-theme', t); sync(); }
  });
  window.addEventListener('pageshow', function (e) { if (e.persisted) { S = load(); apply(); sync(); } });

  // ------------------------------------------------------------------ Dialog
  var dlg = null, opener = null, live = null, openPicker = null, lastFail = -1, liveTimer = null;
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function pct(v) { return Math.round(v * 100) + L().pct; }
  function fmtNum(v, d) { return v.toFixed(d).replace('.', L().dec); }
  function say(msg) {
    if (!live) return;
    clearTimeout(liveTimer);
    live.textContent = '';
    liveTimer = setTimeout(function () { live.textContent = msg; }, 60);
  }
  function $(sel) { return dlg ? dlg.querySelector(sel) : null; }
  function $$(sel) { return dlg ? Array.prototype.slice.call(dlg.querySelectorAll(sel)) : []; }

  function build() {
    var T = L(), mode = effMode();
    var rad = function (name, k, val, label, extra) {
      return '<label' + (extra || '') + '><input type="radio" name="' + name + '" data-k="' + k + '" value="' + val + '"> <span>' + label + '</span></label>';
    };
    var rng = function (id, label, k, min, max, step) {
      return '<div class="zrd-row"><label for="' + id + '">' + esc(label) + '</label><div class="zrd-rng"><input type="range" id="' + id + '" data-k="' + k +
        '" min="' + min + '" max="' + max + '" step="' + step + '"><output for="' + id + '" data-o="' + k + '"></output></div></div>';
    };
    var sel = function (id, label, k, opts) {
      return '<div class="zrd-row"><label for="' + id + '">' + esc(label) + '</label><select id="' + id + '" data-k="' + k + '">' +
        opts.map(function (o) { return '<option value="' + o[0] + '">' + esc(o[1]) + '</option>'; }).join('') + '</select></div>';
    };
    var chk = function (k, label, hint) {
      return '<label class="zrd-chk"><input type="checkbox" data-k="' + k + '"' + (hint ? ' aria-describedby="zrd-h-' + k + '"' : '') + '> <span>' + esc(label) + '</span></label>' +
        (hint ? '<p class="zrd-note" id="zrd-h-' + k + '">' + esc(hint) + '</p>' : '');
    };
    var rs = function (sec, label) { return '<button type="button" class="zrd-b zrd-rs" data-reset="' + sec + '" aria-label="' + esc(T.resetSecLabel(label)) + '">' + esc(T.resetSec) + '</button>'; };
    var h = '';
    h += '<div class="zrd-box"><div class="zrd-head"><h2 id="zrd-title" tabindex="-1"><span aria-hidden="true">🎨 </span>' + esc(T.open) + '</h2>' +
      '<button type="button" class="zrd-x" aria-label="' + esc(T.close) + '" title="' + esc(T.closeTitle) + '">×</button></div>' +
      '<div class="zrd-scroll"><p class="zrd-intro" id="zrd-intro">' + esc(T.intro) + '</p>';
    // Farbmodus + Schema
    h += '<section aria-labelledby="zrd-s-col"><h3 id="zrd-s-col">' + esc(T.secScheme) + rs('colors', T.secScheme) + '</h3>' +
      '<fieldset><legend>' + esc(T.secMode) + '</legend><div class="zrd-opts">' + rad('zrd-theme', 'theme', 'auto', esc(T.auto)) + rad('zrd-theme', 'theme', 'light', esc(T.light)) + rad('zrd-theme', 'theme', 'dark', esc(T.dark)) +
      '</div><p class="zrd-note">' + esc(T.autoHint) + '</p></fieldset>' +
      '<fieldset><legend>' + esc(T.secScheme) + '</legend><div class="zrd-schemes">' + SCHEME_ORDER.map(function (id) {
        var sc = SCHEMES[id], v = sc.v || STD[mode];
        var tag = sc.mode === 'light' ? T.tagLight : sc.mode === 'dark' ? T.tagDark : T.tagBoth;
        return '<label><input type="radio" name="zrd-scheme" data-k="scheme" value="' + id + '"> <span class="zrd-prev" aria-hidden="true" style="background:' + v.bg + ';color:' + v.text + ';border-color:' + (v['input-border']) +
          '">Aa</span> <span>' + esc(T.schemes[id]) + ' <span class="zrd-tag">(' + esc(tag) + ')</span></span></label>';
      }).join('') + '</div><p class="zrd-note" id="zrd-partner" aria-live="polite"></p></fieldset>' +
      chk('contrast', T.contrastUp, T.contrastUpHint) + '</section>';
    // Eigene Farben
    h += '<section aria-labelledby="zrd-s-own"><h3 id="zrd-s-own">' + esc(T.secColors) + '</h3><p class="zrd-note" id="zrd-own-for"></p><ul class="zrd-colors">' +
      SLOTS.map(function (k) {
        return '<li data-slot="' + k + '"><div class="zrd-crow"><span class="zrd-sw" aria-hidden="true"></span><span class="zrd-cname" id="zrd-c-' + k + '">' + esc(T.slots[k]) + ' <code></code></span>' +
          '<button type="button" class="zrd-b" data-pick="' + k + '" aria-expanded="false" aria-describedby="zrd-c-' + k + '">' + esc(T.change) + '</button>' +
          '<button type="button" class="zrd-b" data-clear="' + k + '" aria-label="' + esc(T.toStdLabel(T.slots[k])) + '">' + esc(T.toStd) + '</button></div></li>';
      }).join('') + '</ul></section>';
    // Kontrastprüfung
    h += '<section aria-labelledby="zrd-s-chk"><h3 id="zrd-s-chk">' + esc(T.secCheck) + '</h3><ul class="zrd-check" id="zrd-check"></ul><p class="zrd-sum" id="zrd-sum"></p><p class="zrd-note" id="zrd-fhint"></p></section>';
    // Schrift
    h += '<section aria-labelledby="zrd-s-font"><h3 id="zrd-s-font">' + esc(T.secFont) + rs('font', T.secFont) + '</h3>' +
      sel('zrd-font', T.font, 'font', FONTS.map(function (f) { return [f[0], T.fonts[f[0]]]; })) +
      '<div class="zrd-row" id="zrd-cust-row"><label for="zrd-cust">' + esc(T.customName) + '</label><input type="text" id="zrd-cust" data-k="customFont" autocomplete="off" spellcheck="false" placeholder="' + esc(T.customPh) + '" aria-describedby="zrd-font-st"></div>' +
      '<p class="zrd-note" id="zrd-font-st" aria-live="polite"></p>' +
      rng('zrd-fs', T.size, 'fontScale', 0.8, 2, 0.1) +
      '<fieldset><legend>' + esc(T.weight) + '</legend><div class="zrd-opts">' + rad('zrd-fw', 'fontWeight', 400, esc(T.w400)) + rad('zrd-fw', 'fontWeight', 600, esc(T.w600)) + rad('zrd-fw', 'fontWeight', 700, esc(T.w700)) +
      '</div><p class="zrd-note">' + esc(T.weightNote) + '</p></fieldset>' +
      sel('zrd-lh', T.lh, 'lineHeight', LH.map(function (v) { return [v, v ? fmtNum(v, 1) : T.lhStd]; })) +
      rng('zrd-ls', T.ls, 'letterSpacing', 0, 0.12, 0.02) + rng('zrd-ws', T.ws, 'wordSpacing', 0, 0.16, 0.04) + '</section>';
    // Rahmen
    h += '<section aria-labelledby="zrd-s-bd"><h3 id="zrd-s-bd">' + esc(T.secBorder) + rs('borders', T.secBorder) + '</h3>' +
      rng('zrd-bw', T.bw, 'borderWidth', 1, 4, 1) +
      sel('zrd-bs', T.bs, 'borderStyle', BS.map(function (b) { return [b, T.bsNames[b]]; })) +
      sel('zrd-rad', T.radius, 'radius', RADII.map(function (r, i) { return [r, T.radii[i]]; })) +
      sel('zrd-fwid', T.fw, 'focusWidth', FOCUS.map(function (f) { return [f, f ? f + ' px' : T.fwStd]; })) +
      chk('strongBorders', T.strong) + '</section>';
    // Zoom
    var dz = deskZoomApi();
    h += '<section aria-labelledby="zrd-s-zoom"><h3 id="zrd-s-zoom">' + esc(T.secZoom) + (DESK && !dz ? '' : rs('zoom', T.secZoom)) + '</h3>';
    if (DESK && !dz) h += '<p class="zrd-note">' + esc(T.zoomExeOld) + '</p>';
    else h += '<div class="zrd-zooms" role="group" aria-labelledby="zrd-s-zoom">' + ZOOMS.map(function (z) {
      return '<button type="button" class="zrd-b" data-zoom="' + z + '" aria-pressed="false" aria-label="' + esc(T.zoomLabel(Math.round(z * 100))) + '">' + Math.round(z * 100) + ' %</button>';
    }).join('') + '</div><p class="zrd-note">' + esc(dz ? T.zoomExe : T.zoomHint) + '</p><p class="zrd-note" id="zrd-zcap" aria-live="polite"></p>';
    h += '</section>';
    // Bedienung
    h += '<section aria-labelledby="zrd-s-use"><h3 id="zrd-s-use">' + esc(T.secUse) + rs('use', T.secUse) + '</h3>' +
      chk('underlineLinks', T.ul) + chk('bigTargets', T.big) + chk('noMotion', T.motion) + '</section>';
    // Zurücksetzen
    h += '<section aria-labelledby="zrd-s-rs"><h3 id="zrd-s-rs">' + esc(T.secReset) + '</h3>' +
      '<button type="button" class="zrd-b zrd-danger" id="zrd-all" aria-expanded="false" aria-controls="zrd-confirm">' + esc(T.resetAll) + '</button>' +
      '<div class="zrd-confirm" id="zrd-confirm" role="group" aria-labelledby="zrd-cq" hidden><p id="zrd-cq">' + esc(T.resetQ) + '</p>' +
      '<button type="button" class="zrd-b zrd-main" id="zrd-yes">' + esc(T.yes) + '</button><button type="button" class="zrd-b" id="zrd-no">' + esc(T.no) + '</button></div>' +
      '<p class="zrd-store">' + esc(T.store) + '</p></section>';
    h += '<div class="zr-sr" role="status" aria-live="polite" id="zrd-live"></div></div></div>';
    return h;
  }

  function create() {
    dlg = document.createElement('dialog');
    dlg.className = 'zrd';
    dlg.setAttribute('data-zr', '');
    dlg.setAttribute('aria-labelledby', 'zrd-title');
    dlg.setAttribute('aria-describedby', 'zrd-intro');
    document.body.appendChild(dlg);
    dlg.addEventListener('close', function () {
      closePicker(true);
      if (opener && document.contains(opener)) try { opener.focus(); } catch (e) {}
    });
    // Klick neben das Fenster (auf den abgedunkelten Hintergrund) schließt
    var downOut = false;
    dlg.addEventListener('pointerdown', function (e) { downOut = e.target === dlg && outside(e); });
    dlg.addEventListener('click', function (e) {
      if (e.target === dlg && downOut && outside(e)) dlg.close();
      downOut = false;
      onClick(e);
    });
    dlg.addEventListener('input', onInput);
    dlg.addEventListener('change', onInput);
  }
  function outside(e) { var r = dlg.getBoundingClientRect(); return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom; }

  function open(btn) {
    if (typeof HTMLDialogElement !== 'function') return;
    opener = btn || document.activeElement;
    if (!dlg) create();
    if (dlg.open) return;
    dlg.lang = L() === TXT.en ? 'en' : 'de';
    dlg.innerHTML = build();
    live = $('#zrd-live');
    lastFail = -1;
    sync();
    var dz = deskZoomApi();
    if (dz) try { Promise.resolve(dz.get()).then(function (z) { deskZoom = +z || 1; sync(); }); } catch (e) {}
    dlg.showModal();
    var t = $('#zrd-title'); if (t) t.focus();
    $('.zrd-scroll').scrollTop = 0;
  }
  var deskZoom = 1;
  (function () {
    var dz = deskZoomApi();
    if (dz && typeof dz.onChange === 'function') try { dz.onChange(function (z) { deskZoom = +z || 1; sync(); if (dlg && dlg.open) say(L().zoomLabel(Math.round(deskZoom * 100))); }); } catch (e) {}
  })();

  // Bedienelemente auf den gespeicherten Stand setzen (ohne neu aufzubauen: der Fokus bleibt, wo er ist)
  function sync() {
    if (!dlg || !dlg.open && !dlg.innerHTML) return;
    var T = L(), mode = effMode(), eff = effSchemeId(mode), th = storedTheme();
    $$('input[data-k]').forEach(function (el) {
      var k = el.getAttribute('data-k');
      if (el.type === 'radio') el.checked = k === 'theme' ? el.value === th : k === 'scheme' ? el.value === eff : String(S[k]) === el.value;
      else if (el.type === 'checkbox') el.checked = !!S[k];
      else if (el.type === 'range') el.value = S[k];
      else if (el.type === 'text' && document.activeElement !== el) el.value = S[k] || '';
    });
    $$('select[data-k]').forEach(function (el) { el.value = String(S[el.getAttribute('data-k')]); });
    $$('output[data-o]').forEach(function (o) {
      var k = o.getAttribute('data-o'), v = S[k];
      o.textContent = k === 'fontScale' ? pct(v) : k === 'borderWidth' ? v + ' px' : fmtNum(v, 2) + ' em';
      var r = dlg.querySelector('input[data-k="' + k + '"]'); if (r) r.setAttribute('aria-valuetext', o.textContent);
    });
    var p = $('#zrd-partner');
    if (p) p.textContent = eff !== S.scheme ? T.partner(mode === 'dark' ? T.dark : T.light, T.schemes[S.scheme], T.schemes[eff]) : '';
    var f = $('#zrd-own-for'); if (f) f.textContent = T.colorsFor(mode === 'dark' ? T.dark : T.light);
    var cust = S.colors[mode] || {};
    $$('li[data-slot]').forEach(function (li) {
      var k = li.getAttribute('data-slot'), val = cust[k];
      var shown = val || effColor(k);
      li.querySelector('.zrd-sw').style.background = shown;
      li.querySelector('code').textContent = val ? val : T.std + ' (' + shown + ')';
      li.querySelector('[data-clear]').hidden = !val;
    });
    var cr = $('#zrd-cust-row'); if (cr) cr.hidden = S.font !== 'custom';
    fontStatus();
    var z = deskZoomApi() ? deskZoom : S.zoom;
    $$('[data-zoom]').forEach(function (b) { b.setAttribute('aria-pressed', String(+b.getAttribute('data-zoom') === z)); });
    var zc = $('#zrd-zcap'); if (zc) { var ez = cssZoom(); zc.textContent = !deskZoomApi() && S.zoom > ez ? T.zoomCapped(window.innerWidth, Math.round(ez * 100)) : ''; }
    renderCheck();
  }
  function effColor(k) {
    var e = EFF || {};
    return { bg: e.bg, text: e.text, accent: e.accent, border: e['input-border'], focus: e['zr-focus'] }[k] || '#000000';
  }

  // Ist eine Schrift auf dem Gerät vorhanden? (Messung gegen zwei Ersatzschriften)
  function fontAvailable(name) {
    try {
      var c = document.createElement('canvas').getContext('2d'), t = 'mmmmmmmmmmlliWW@#ÄÖÜß0123';
      return ['monospace', 'serif'].some(function (fb) {
        c.font = '32px ' + fb; var w0 = c.measureText(t).width;
        c.font = '32px "' + name + '", ' + fb; return c.measureText(t).width !== w0;
      });
    } catch (e) { return true; }
  }
  function fontStatus() {
    var el = $('#zrd-font-st'); if (!el) return;
    var T = L(), msg = '';
    if (S.font === 'custom') msg = S.customFont ? (fontAvailable(S.customFont) ? T.found : T.notFound) : '';
    else if (/^(verdana|arial|tahoma|georgia)$/.test(S.font)) {
      var nm = { verdana: 'Verdana', arial: 'Arial', tahoma: 'Tahoma', georgia: 'Georgia' }[S.font];
      msg = fontAvailable(nm) ? '' : T.missing;
    }
    if (el.textContent !== msg) el.textContent = msg;
  }

  // Kontrastprüfung: [Schlüssel, Vordergrund, Hintergrund, Mindestwert, Farbe, die „Verbessern“ anpasst]
  function checks() {
    var e = EFF || {};
    return [
      ['text', e.text, e.bg, 4.5, 'text'], ['textCard', e.text, e.card, 4.5, 'text'], ['muted', e.muted, e.card, 4.5, null],
      ['link', e.accent, e.card, 4.5, 'accent'], ['btn', e['on-accent'], e.accent, 4.5, null], ['field', e['input-border'], e['input-bg'], 3, 'border'],
      ['focus', e['zr-focus'], e.card, 3, 'focus'], ['hol', e['cal-hol'] || e.danger, e['danger-bg'], 4.5, null], ['school', e.special, e.card, 3, null], ['warn', e.warn, e['warn-bg'], 4.5, null]
    ];
  }
  function renderCheck() {
    var ul = $('#zrd-check'); if (!ul) return;
    var T = L(), fails = 0;
    ul.innerHTML = checks().map(function (c) {
      if (!/^#/.test(c[1] || '') || !/^#/.test(c[2] || '')) return '';
      var r = contrast(c[1], c[2]), need = c[3], aaa = need === 4.5 ? 7 : 4.5;
      var ok = r >= need, st = r >= aaa ? T.aaa : ok ? T.aa : T.fail;
      if (!ok) fails++;
      var lbl = T.rows[c[0]];
      return '<li><span class="zrd-cl">' + esc(lbl) + ' <span class="zr-sr">(' + esc(T.need + ' ' + fmtNum(need, 1) + ':1') + ')</span></span>' +
        '<span class="zrd-r">' + fmtNum(Math.floor(r * 10) / 10, 1) + ':1</span><span class="zrd-st ' + (ok ? 'ok' : 'bad') + '">' + esc(st) + '</span>' +
        (!ok && c[4] ? '<button type="button" class="zrd-b" data-fix="' + c[0] + '" aria-label="' + esc(T.fixLabel(lbl)) + '">' + esc(T.fix) + '</button>' : '') + '</li>';
    }).join('');
    var sum = fails ? T.nFail(fails) : T.allOk;
    $('#zrd-sum').textContent = sum;
    $('#zrd-fhint').textContent = fails ? T.failHint : '';
    if (lastFail >= 0 && (lastFail === 0) !== (fails === 0)) say(sum);
    lastFail = fails;
  }
  function fix(key) {
    var c = checks().filter(function (x) { return x[0] === key; })[0]; if (!c || !c[4]) return;
    var mode = effMode(), cust = S.colors[mode] = S.colors[mode] || {};
    var fg = ensure(c[1], c[2], c[3] + 0.05);
    // Text steht auf Hintergrund und auf Karten: für beide Flächen ausreichend machen
    if (c[4] === 'text' && EFF) fg = ensure(ensure(fg, EFF.bg, c[3] + 0.05), EFF.card, c[3] + 0.05);
    cust[c[4]] = fg;
    commit();
    var btn = $('[data-pick="' + c[4] + '"]'); if (btn) btn.focus();
  }

  function commit(msg) { save(); apply(); sync(); if (openPicker) openPicker.refresh(); if (msg) say(msg); }

  function onInput(e) {
    var el = e.target, k = el.getAttribute && el.getAttribute('data-k');
    if (!k) return;
    if (el.type === 'range' && e.type === 'change') return; // „input“ reicht bei Reglern
    if (el.type === 'text' && e.type === 'input') { S[k] = sanitize({ customFont: el.value }).customFont; save(); apply(); fontStatus(); return; }
    if ((el.type === 'radio' || el.type === 'checkbox' || el.tagName === 'SELECT') && e.type === 'input') return; // nur „change“
    var T = L(), msg;
    if (k === 'theme') { setTheme(el.value); apply(); sync(); say(T.set(T.secMode, el.value === 'auto' ? T.auto : el.value === 'light' ? T.light : T.dark)); return; }
    if (k === 'scheme') {
      S.scheme = el.value;
      var sc = SCHEMES[el.value];
      if (sc.mode && sc.mode !== effMode()) setTheme(sc.mode);
      commit(T.set(T.secScheme, T.schemes[el.value]));
      return;
    }
    var v = el.type === 'checkbox' ? el.checked : el.type === 'range' || /^(fontWeight|lineHeight|radius|focusWidth)$/.test(k) ? +el.value : el.value;
    var next = clone(S); next[k] = v; S = sanitize(next);
    save(); apply(); sync();
    // Regler sagen ihren Wert selbst an (aria-valuetext, in sync gesetzt); Schalter und Listen über die Ansage
    if (el.type === 'range') return;
    if (el.type === 'checkbox') msg = T.set(el.parentNode.textContent.trim(), v ? T.on : T.off);
    else if (el.type === 'radio') msg = T.set(el.closest('fieldset').querySelector('legend').textContent, el.parentNode.textContent.trim());
    else msg = T.set(dlg.querySelector('label[for="' + el.id + '"]').textContent, el.options[el.selectedIndex].text);
    say(msg);
  }

  function onClick(e) {
    var b = e.target.closest && e.target.closest('button'); if (!b || !dlg.contains(b)) return;
    var T = L();
    if (b.classList.contains('zrd-x')) { dlg.close(); return; }
    if (b.hasAttribute('data-zoom')) {
      var z = +b.getAttribute('data-zoom'), dz = deskZoomApi();
      if (dz) { deskZoom = z; try { dz.set(z); } catch (err) {} sync(); }
      else { S.zoom = z; commit(); }
      say(T.zoomLabel(Math.round(z * 100)));
      return;
    }
    if (b.hasAttribute('data-pick')) { var k = b.getAttribute('data-pick'); if (openPicker && openPicker.slot === k) closePicker(); else showPicker(k, b); return; }
    if (b.hasAttribute('data-clear')) {
      var s = b.getAttribute('data-clear'), m = effMode();
      if (S.colors[m]) delete S.colors[m][s];
      if (openPicker && openPicker.slot === s) closePicker();
      commit(T.set(T.slots[s], T.std));
      var pb = $('[data-pick="' + s + '"]'); if (pb) pb.focus();
      return;
    }
    if (b.hasAttribute('data-fix')) { fix(b.getAttribute('data-fix')); say(T.set(T.rows[b.getAttribute('data-fix')], T.aa)); return; }
    if (b.hasAttribute('data-reset')) { resetSection(b.getAttribute('data-reset')); return; }
    if (b.id === 'zrd-all') { var c = $('#zrd-confirm'); c.hidden = !c.hidden; b.setAttribute('aria-expanded', String(!c.hidden)); if (!c.hidden) $('#zrd-yes').focus(); return; }
    if (b.id === 'zrd-no') { $('#zrd-confirm').hidden = true; $('#zrd-all').setAttribute('aria-expanded', 'false'); $('#zrd-all').focus(); return; }
    if (b.id === 'zrd-yes') {
      closePicker();
      S = clone(DEF);
      setTheme('auto'); // „Alles zurücksetzen“: auch Farbmodus Automatisch (einzelne Abschnitte lassen ihn)
      var dzz = deskZoomApi(); if (dzz) { deskZoom = 1; try { dzz.set(1); } catch (err) {} }
      $('#zrd-confirm').hidden = true; $('#zrd-all').setAttribute('aria-expanded', 'false');
      commit(T.resetDone);
      $('#zrd-all').focus();
    }
  }
  function resetSection(sec) {
    var T = L(), keys = {
      colors: ['scheme', 'colors', 'contrast'],
      font: ['font', 'customFont', 'fontScale', 'fontWeight', 'lineHeight', 'letterSpacing', 'wordSpacing'],
      borders: ['borderWidth', 'borderStyle', 'radius', 'focusWidth', 'strongBorders'],
      zoom: ['zoom'], use: ['underlineLinks', 'bigTargets', 'noMotion']
    }[sec];
    if (!keys) return;
    if (sec === 'colors') closePicker();
    keys.forEach(function (k) { S[k] = clone(DEF[k]); });
    if (sec === 'zoom') { var dz = deskZoomApi(); if (dz) { deskZoom = 1; try { dz.set(1); } catch (err) {} } }
    var name = { colors: T.secScheme, font: T.secFont, borders: T.secBorder, zoom: T.secZoom, use: T.secUse }[sec];
    commit(T.secDone(name));
  }

  // ------------------------------------------------------------------ Farbwähler
  function closePicker(silent) {
    if (!openPicker) return;
    var p = openPicker; openPicker = null;
    if (p.el.parentNode) p.el.parentNode.removeChild(p.el);
    if (p.btn) { p.btn.setAttribute('aria-expanded', 'false'); if (!silent) p.btn.focus(); }
  }
  function showPicker(slot, btn) {
    closePicker(true);
    var T = L(), li = btn.closest('li'), id = 'zrd-p-' + slot;
    var el = document.createElement('div');
    el.className = 'zrd-pick'; el.id = id; el.setAttribute('role', 'group'); el.setAttribute('aria-label', T.pickerFor(T.slots[slot]));
    var sws = ['#000000', '#ffffff', '#1d2330', '#f4f5f7', '#ffff00', '#ffd60a', '#00e5ff', '#0000c8', '#2563eb', '#c00000', '#116329', '#f4ecd8', '#fdf6e3', '#002a5c', '#c2185b', '#8a4b08'];
    el.innerHTML = '<div class="zrd-svw"><div class="zrd-sv"></div><div class="zrd-dot"></div></div>' +
      '<p class="zrd-note" id="' + id + '-k">' + esc(T.svKeys) + '</p>' +
      '<input type="range" class="zrd-hue" min="0" max="359" step="1" aria-label="' + esc(T.hue) + '">' +
      '<div class="zrd-fields">' +
      '<label>' + T.hex + '<input type="text" data-f="hex" maxlength="7" autocomplete="off" spellcheck="false"></label>' +
      '<label>' + T.rgb + '<input type="text" data-f="rgb" autocomplete="off" spellcheck="false"></label>' +
      '<label>' + T.hsl + '<input type="text" data-f="hsl" autocomplete="off" spellcheck="false"></label>' +
      '<label>' + esc(T.name) + '<input type="text" data-f="name" autocomplete="off" spellcheck="false" aria-describedby="' + id + '-n"></label></div>' +
      '<p class="zrd-note" id="' + id + '-n"></p><p class="zrd-err" id="' + id + '-e" role="alert"></p>' +
      '<p class="zrd-lbl" id="' + id + '-s">' + esc(T.swatches) + '</p><ul class="zrd-swl" aria-labelledby="' + id + '-s">' +
      sws.map(function (c) { return '<li><button type="button" data-sw="' + c + '" style="background:' + c + '" aria-label="' + c + ' (' + nearestName(c) + ')" title="' + c + '"></button></li>'; }).join('') +
      '</ul><button type="button" class="zrd-b zrd-main" data-done>' + esc(T.done) + '</button>';
    li.appendChild(el);
    btn.setAttribute('aria-expanded', 'true'); btn.setAttribute('aria-controls', id);
    var svw = el.querySelector('.zrd-svw'), sv = el.querySelector('.zrd-sv'), dot = el.querySelector('.zrd-dot'), hue = el.querySelector('.zrd-hue');
    svw.setAttribute('role', 'slider'); svw.setAttribute('tabindex', '0'); svw.setAttribute('aria-label', T.sv);
    svw.setAttribute('aria-describedby', id + '-k'); svw.setAttribute('aria-valuemin', '0'); svw.setAttribute('aria-valuemax', '100');
    var f = {}; el.querySelectorAll('[data-f]').forEach(function (i) { f[i.getAttribute('data-f')] = i; });
    var H = 0, Sa = 0, V = 0;
    function cur() { var m = effMode(); return (S.colors[m] || {})[slot] || effColor(slot); }
    function fromHex(x) { var hv = rgbToHsv.apply(null, hexToRgb(x)); if (hv[1] > 0.001 && hv[2] > 0.001) H = hv[0]; Sa = hv[1]; V = hv[2]; }
    function hex() { return rgbToHex.apply(null, hsvToRgb(H, Sa, V)); }
    function render(skip) {
      var x = hex(), rgb = hexToRgb(x), hsl = rgbToHsl(rgb[0], rgb[1], rgb[2]);
      svw.style.background = 'hsl(' + Math.round(H) + ',100%,50%)';
      dot.style.left = (Sa * 100) + '%'; dot.style.top = ((1 - V) * 100) + '%'; dot.style.background = x;
      hue.value = Math.round(H); hue.setAttribute('aria-valuetext', Math.round(H) + '°');
      var s = Math.round(Sa * 100), v = Math.round(V * 100);
      svw.setAttribute('aria-valuenow', String(s)); svw.setAttribute('aria-valuetext', T.svText(s, v) + ' – ' + x + ', ' + nearestName(x));
      if (skip !== 'hex') f.hex.value = x;
      if (skip !== 'rgb') f.rgb.value = rgb.join(', ');
      if (skip !== 'hsl') f.hsl.value = hsl[0] + ', ' + hsl[1] + '%, ' + hsl[2] + '%';
      if (skip !== 'name') f.name.value = '';
      el.querySelector('#' + id + '-n').textContent = T.near + ': ' + nearestName(x);
    }
    var pend = null;
    function emit(skip) {
      render(skip);
      var m = effMode(); S.colors[m] = S.colors[m] || {}; S.colors[m][slot] = hex();
      // Zeichnen sofort, Speichern und Kontrastprüfung gebündelt
      apply();
      clearTimeout(pend); pend = setTimeout(function () { save(); sync(); }, 120);
    }
    function setText(kind, val) {
      var txt = kind === 'rgb' && /^\s*\d/.test(val) ? 'rgb(' + val + ')' : kind === 'hsl' && /^\s*\d/.test(val) ? 'hsl(' + val.replace(/^(\s*\d+(?:\.\d+)?)\s*,/, '$1,') + ')' : val;
      var p = parseAny(txt), err = el.querySelector('#' + id + '-e');
      if (!p) { err.textContent = val.trim() ? T.bad : ''; return; }
      err.textContent = ''; fromHex(p); emit(kind);
    }
    fromHex(cur()); render();
    function fromPointer(ev) { var r = svw.getBoundingClientRect(); Sa = clamp((ev.clientX - r.left) / r.width, 0, 1); V = 1 - clamp((ev.clientY - r.top) / r.height, 0, 1); emit(); }
    svw.addEventListener('pointerdown', function (ev) { ev.preventDefault(); svw.focus(); try { svw.setPointerCapture(ev.pointerId); } catch (x) {} fromPointer(ev); });
    svw.addEventListener('pointermove', function (ev) { if (svw.hasPointerCapture && svw.hasPointerCapture(ev.pointerId)) fromPointer(ev); });
    svw.addEventListener('keydown', function (ev) {
      var st = ev.shiftKey ? 0.1 : 0.01, k = ev.key, d = { ArrowLeft: [-st, 0], ArrowRight: [st, 0], ArrowUp: [0, st], ArrowDown: [0, -st], PageUp: [0, 0.1], PageDown: [0, -0.1] }[k];
      if (k === 'Home') { Sa = 0; } else if (k === 'End') { Sa = 1; } else if (d) { Sa = clamp(Sa + d[0], 0, 1); V = clamp(V + d[1], 0, 1); } else return;
      ev.preventDefault(); emit();
    });
    hue.addEventListener('input', function () { H = +hue.value; emit(); });
    Object.keys(f).forEach(function (kind) {
      f[kind].addEventListener('change', function () { setText(kind, f[kind].value); });
      f[kind].addEventListener('keydown', function (ev) { if (ev.key === 'Enter') { ev.preventDefault(); setText(kind, f[kind].value); } });
    });
    el.addEventListener('click', function (ev) {
      var sb = ev.target.closest('[data-sw]');
      if (sb) { fromHex(sb.getAttribute('data-sw')); emit(); say(T.set(T.slots[slot], sb.getAttribute('data-sw') + ', ' + nearestName(sb.getAttribute('data-sw')))); }
      if (ev.target.closest('[data-done]')) { save(); sync(); closePicker(); }
    });
    openPicker = { slot: slot, el: el, btn: btn, refresh: function () { if (document.activeElement && el.contains(document.activeElement) && document.activeElement !== svw && document.activeElement !== hue) return; fromHex(cur()); render(); } };
    svw.focus();
  }

  // ------------------------------------------------------------------ Knöpfe auf der Seite
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.zr-disp-open');
    if (b) { e.preventDefault(); open(b); }
  });
  // Ohne <dialog> (sehr alte Browser): Knöpfe ausblenden; Einstellungen gelten trotzdem
  if (typeof HTMLDialogElement !== 'function') {
    document.addEventListener('DOMContentLoaded', function () { document.querySelectorAll('.zr-disp-open').forEach(function (b) { b.hidden = true; }); });
  }

  // Schnittstelle für die Seiten (Kalender: Zeichen je Kategorie)
  window.zrDisplay = {
    open: open,
    shapes: function () { return root.classList.contains('zr-shapes'); },
    catSym: function (cat) { return root.classList.contains('zr-shapes') ? (CAT_SYM[cat] || '●') : '●'; }
  };
})();
