#!/usr/bin/env node
/*
 * Baut die Schulferien-Daten für den Kalender aus OpenHolidays und schreibt sie in Zeitrechner.html und
 * TimeConverter.html – ausschließlich zwischen <!-- CALDATA:BEGIN --> und <!-- CALDATA:END -->.
 *
 * Quelle: OpenHolidays (https://www.openholidaysapi.org/), Daten-Repository
 *   https://github.com/openpotato/openholidaysapi.data – Lizenz: ODC Open Database License (ODbL),
 *   https://opendatacommons.org/licenses/odbl/1-0/
 * Der erzeugte Datenblock steht ebenfalls unter der ODbL (der übrige Programmcode unter MIT).
 *
 * Nur Node.js (ab 18), keine Bibliotheken, keine Netzwerkzugriffe. Vorher den Datenstand holen, z. B.:
 *   git clone --depth 1 -b develop https://github.com/openpotato/openholidaysapi.data
 * Aufruf (im Projektordner):
 *   node tools/build-calendar.mjs <pfad/zu/openholidaysapi.data/src> [--stand=JJJJ-MM-TT]
 *   node tools/build-calendar.mjs <…/src> --check     Feiertagsregeln der App mit OpenHolidays 2020–2030 vergleichen
 */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { execSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const args = process.argv.slice(2);
const opt = Object.fromEntries(args.filter(a => a.startsWith('--')).map(a => { const [k, v] = a.slice(2).split('='); return [k, v ?? true]; }));
const SRC = args.find(a => !a.startsWith('--'));
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const FILES = ['Zeitrechner.html', 'TimeConverter.html'];
if (!SRC || !fs.existsSync(path.join(SRC, 'de', 'holidays'))) {
  console.error('Aufruf: node tools/build-calendar.mjs <pfad/zu/openholidaysapi.data/src> [--stand=JJJJ-MM-TT] [--check]');
  process.exit(1);
}

function csv(file) {
  const lines = fs.readFileSync(file, 'utf8').replace(/^﻿/, '').split(/\r?\n/).filter(Boolean);
  const head = lines[0].split(';');
  return lines.slice(1).map(l => { const c = l.split(';'), o = {}; head.forEach((k, i) => { o[k] = c[i] || ''; }); return o; });
}
// „DE Winterferien,EN Winter holidays“ → { DE: …, EN: … } (%2C = Komma)
function names(s) {
  const o = {};
  s.split(',').forEach(p => { const m = /^([A-Z]{2}) (.*)$/.exec(p.trim()); if (m) o[m[1]] = decodeURIComponent(m[2].replace(/%(?![0-9A-F]{2})/gi, '%25')); });
  return o;
}
const deEn = s => { const n = names(s); return (n.DE || n.EN) + '|' + (n.EN || n.DE); };
const dn = iso => { const [y, m, d] = iso.split('-').map(Number); return Math.round(Date.UTC(y, m - 1, d) / 864e5); };
const iso = n => new Date(n * 864e5).toISOString().slice(0, 10);

if (opt.check) { check(); process.exit(process.exitCode || 0); }

// ---- Schulferien einlesen ----
const nameIdx = new Map(), nameList = [];
const nameOf = s => { const k = deEn(s); if (!nameIdx.has(k)) { nameIdx.set(k, nameList.length); nameList.push(k); } return nameIdx.get(k); };
const regions = {};   // 'DE-BY' → { rows: [], labels: Map(key → 'DE|EN') }
const reg = code => (regions[code] ??= { rows: [], labels: new Map() });
const AT_ISO = { BL: '1', KÄ: '2', NÖ: '3', OÖ: '4', SB: '5', SM: '6', TI: '7', VA: '8', WI: '9' };
const chSubs = new Map(csv(path.join(SRC, 'ch', 'subdivisions.csv')).map(r => [r.Code.replace(/^CH-/, ''), deEn(r.Name)]));
const groups = new Map([...csv(path.join(SRC, 'de', 'groups.csv')), ...csv(path.join(SRC, 'ch', 'groups.csv'))].map(r => [r.Code.replace(/^(DE|CH)-/, ''), deEn(r.Name)]));

function addRow(region, r, keys, labelOf) {
  const R = reg(region);
  keys.forEach(k => { if (!R.labels.has(k)) R.labels.set(k, labelOf(k)); });
  R.rows.push({ s: dn(r.StartDate), e: dn(r.EndDate || r.StartDate), name: nameOf(r.Name), keys, p: /Provisional/.test(r.Tags || '') });
}
for (const c of ['de', 'ch']) {
  for (const f of fs.readdirSync(path.join(SRC, c, 'holidays')).filter(f => /^holidays\.school\.[a-z]+\.csv$/.test(f)).sort()) {
    const land = f.split('.')[2].toUpperCase(), region = c.toUpperCase() + '-' + land;
    for (const r of csv(path.join(SRC, c, 'holidays', f))) {
      if (r.Type !== 'School') continue;
      const keys = [];
      (r.Groups ? r.Groups.split(',') : []).forEach(g => keys.push(g.replace(land + '-', '')));
      (r.Subdivisions ? r.Subdivisions.split(',') : []).filter(s => s !== land).forEach(s => keys.push(s));
      if (/Exception/.test(r.Tags || '')) keys.push('x');
      addRow(region, r, keys, k => k === 'x' ? deEn(r.Comment) : groups.get(land + '-' + k) || chSubs.get(k) || (k + '|' + k));
    }
  }
}
for (const r of csv(path.join(SRC, 'at', 'holidays', 'holidays.school.csv'))) {
  if (r.Type !== 'School') continue;
  const lands = r.Subdivisions ? r.Subdivisions.split(',') : Object.keys(AT_ISO);
  lands.forEach(l => { if (!AT_ISO[l]) throw new Error('Unbekanntes Bundesland AT: ' + l); addRow('AT-' + AT_ISO[l], r, [], () => ''); });
}

// ---- Kompaktes Format: Zeilen „Start.Länge.Name.Gruppen.Flag“ (Zahlen in Basis 36, Start = Tage seit 1970) ----
const out = { v: 1, stand: '', n: nameList, r: {} };
const report = [];
for (const code of Object.keys(regions).sort()) {
  const R = regions[code];
  R.rows.sort((a, b) => a.s - b.s || a.name - b.name);
  const counts = new Map();
  R.rows.forEach(x => x.keys.forEach(k => counts.set(k, (counts.get(k) || 0) + 1)));
  const unscoped = R.rows.filter(x => !x.keys.length).length;
  const keys = [...R.labels.keys()];
  const def = unscoped > 0 || !keys.length ? '' : keys.sort((a, b) => counts.get(b) - counts.get(a))[0];
  out.r[code] = {
    y: [R.rows[0].s, Math.max(...R.rows.map(x => x.e))],
    v: [...R.labels.entries()].map(([k, l]) => [k, l]),
    def,
    d: R.rows.map(x => [x.s.toString(36), (x.e - x.s + 1).toString(36), x.name.toString(36), x.keys.join('+'), x.p ? 'p' : ''].join('.').replace(/\.+$/, '')).join(' ')
  };
  report.push(`${code.padEnd(6)} ${iso(out.r[code].y[0])} – ${iso(out.r[code].y[1])}  ${String(R.rows.length).padStart(4)} Zeitr.` +
    (R.labels.size ? `  Gruppen/Gebiete: ${[...R.labels.keys()].join(', ')}${def ? ` (Standard: ${def})` : ''}` : '') +
    (R.rows.some(x => x.p) ? '  vorläufig: ' + R.rows.filter(x => x.p).length : ''));
}
const missing = [...['BB', 'BE', 'BW', 'BY', 'HB', 'HE', 'HH', 'MV', 'NI', 'NW', 'RP', 'SH', 'SL', 'SN', 'ST', 'TH'].map(x => 'DE-' + x),
  ...'123456789'.split('').map(x => 'AT-' + x),
  ...'AG AI AR BE BL BS FR GE GL GR JU LU NE NW OW SG SH SO SZ TG TI UR VD VS ZG ZH'.split(' ').map(x => 'CH-' + x)].filter(c => !out.r[c]);
if (missing.length) { console.error('Keine Schulferien für: ' + missing.join(', ')); process.exit(1); }

let stand = opt.stand;
if (!stand) { try { stand = execSync('git log -1 --format=%cs', { cwd: SRC, encoding: 'utf8' }).trim(); } catch (e) { stand = new Date().toISOString().slice(0, 10); } }
if (!/^\d{4}-\d{2}-\d{2}$/.test(stand)) { console.error('--stand muss JJJJ-MM-TT sein'); process.exit(1); }
out.stand = stand;

const json = JSON.stringify(out).replace(/</g, '\\u003c');
const block = [
  '<!-- CALDATA:BEGIN -->',
  '<!-- Schulferien für den Kalender. Automatisch erzeugt mit tools/build-calendar.mjs, bitte nicht von Hand bearbeiten.',
  `     Quelle: OpenHolidays (https://www.openholidaysapi.org/, Daten: https://github.com/openpotato/openholidaysapi.data), Stand ${stand}.`,
  '     Dieser Datenblock steht unter der ODC Open Database License (ODbL) 1.0: https://opendatacommons.org/licenses/odbl/1-0/',
  `     Aufbereitet: nur Schulferien (Typ „School“), kompakt kodiert; ${Object.keys(out.r).length} Regionen, ${nameList.length} Ferien-Namen. -->`,
  `<script type="application/json" id="calData">${json}</script>`,
  '<!-- CALDATA:END -->'
].join('\n');
for (const f of FILES) {
  const file = path.join(ROOT, f), html = fs.readFileSync(file, 'utf8');
  const B = '<!-- CALDATA:BEGIN -->', E = '<!-- CALDATA:END -->', b = html.indexOf(B), e = html.indexOf(E);
  if (b < 0 || e < b || html.indexOf(B, b + 1) >= 0) { console.error('Markierungen CALDATA fehlen oder sind doppelt in ' + f); process.exit(1); }
  fs.writeFileSync(file, html.slice(0, b) + block + html.slice(e + E.length));
}
console.log(`Schulferien, Stand ${stand}: ${Object.keys(out.r).length} Regionen, Datenblock ${json.length} Zeichen\n` + report.join('\n'));

// ---- Prüfung: Feiertagsregeln der App gegen OpenHolidays 2020–2030 ----
function check() {
  const html = fs.readFileSync(typeof opt.engine === 'string' ? opt.engine : path.join(ROOT, FILES[0]), 'utf8');
  const m = /\/\/ CALENGINE:BEGIN[\s\S]*?\/\/ CALENGINE:END/.exec(html);
  if (!m) { console.error('CALENGINE-Block nicht gefunden'); process.exitCode = 1; return; }
  const box = {}; vm.runInNewContext(m[0] + '\nthis.Z = ZRCal;', box);
  const Z = box.Z;
  const AT_SUB = { BL: '1', KÄ: '2', NÖ: '3', OÖ: '4', SB: '5', SM: '6', TI: '7', VA: '8', WI: '9' };
  const subs = {
    DE: 'BB BE BW BY HB HE HH MV NI NW RP SH SL SN ST TH'.split(' '),
    AT: '1 2 3 4 5 6 7 8 9'.split(' '),
    CH: 'AG AI AR BE BL BS FR GE GL GR JU LU NE NW OW SG SH SO SZ TG TI UR VD VS ZG ZH'.split(' ')
  };
  // Erwartet laut OpenHolidays: je Region und Datum 'full' oder 'part'
  const expect = new Map();
  const put = (region, date, kind, name) => {
    const k = region + ' ' + date, old = expect.get(k);
    if (!old || (old.kind === 'part' && kind === 'full')) expect.set(k, { kind, name });
  };
  for (const cc of ['DE', 'AT', 'CH']) {
    for (const r of csv(path.join(SRC, cc.toLowerCase(), 'holidays', 'holidays.public.csv'))) {
      const date = r.StartDate, name = names(r.Name).DE;
      const optional = r.Type !== 'Public' || /HalfDay/.test(r.TemporalScope || '');
      const list = r.Subdivisions ? r.Subdivisions.split(',') : null;
      for (const s of subs[cc]) {
        let kind = null;
        if (!list) kind = 'full';
        else for (const x of list) {
          const code = cc === 'AT' ? AT_SUB[x] || x : x;
          if (code === s) kind = 'full';
          else if (code.split('-')[0] === s && kind !== 'full') kind = 'part';
        }
        if (kind) put(cc + '-' + s, date, optional ? 'part' : kind, name);
      }
    }
  }
  const got = new Map();
  for (const cc of ['DE', 'AT', 'CH']) for (const s of subs[cc]) for (let y = 2020; y <= 2030; y++) {
    for (const e of Z.holidays(y, cc + '-' + s)) if (e.k !== 'state') got.set(cc + '-' + s + ' ' + iso(e.s), { kind: e.k === 'part' ? 'part' : 'full', name: e.n[0] });
  }
  // Begründete Abweichungen (Region-Präfix + Name)
  const KNOWN = [
    [/^DE-BY .* Mariä Himmelfahrt/, 'Bayern: nur in Gemeinden mit überwiegend katholischer Bevölkerung (Art. 1 Abs. 1 Nr. 2 FTG) – App: teilweise, OpenHolidays: ganz Bayern'],
    [/^DE-(SN|TH) .* Fronleichnam/, 'Sachsen/Thüringen: in einzelnen katholischen Gemeinden gesetzlicher Feiertag – fehlt bei OpenHolidays'],
    [/^DE-BY .* (Augsburger )?Friedensfest/, 'Augsburger Friedensfest: OpenHolidays führt es nur für die Stadt Augsburg (BY-AU) – App: teilweise in Bayern (gleiche Aussage)'],
    [/^CH-[A-Z]{2} 2020-09-(19|20) .*Bettag/, 'Eidg. Bettag 2020: OpenHolidays nennt Samstag, 19.09.; der 3. Sonntag im September war der 20.09.2020'],
    [/^CH-VD 2026-09-2[01] .*Bettagsmontag/, 'Bettagsmontag VD 2026: OpenHolidays nennt Sonntag, 20.09.; der Montag nach dem Bettag ist der 21.09.2026'],
    [/^CH-AI \d{4}-12-26 .*Stephanstag/, 'Stephanstag AI: OpenHolidays führt ihn nur in 7 von 11 Jahren; kantonaler Feiertag, keine Ausnahmeregel bekannt']
  ];
  const diffs = [];
  for (const k of new Set([...expect.keys(), ...got.keys()])) {
    const a = expect.get(k), b = got.get(k);
    if (a && b && a.kind === b.kind) continue;
    const line = `${k}  OpenHolidays: ${a ? a.kind + ' ' + a.name : '—'}  |  App: ${b ? b.kind + ' ' + b.name : '—'}`;
    const why = KNOWN.find(([re]) => re.test(line));
    diffs.push({ line, why: why ? why[1] : null });
  }
  diffs.sort((a, b) => a.line.localeCompare(b.line));
  const open = diffs.filter(d => !d.why);
  console.log(`Abgleich 2020–2030: ${expect.size} Feiertage laut OpenHolidays, ${got.size} in der App, ${diffs.length} Abweichungen (${diffs.length - open.length} begründet, ${open.length} offen)`);
  const byWhy = new Map();
  diffs.filter(d => d.why).forEach(d => byWhy.set(d.why, (byWhy.get(d.why) || 0) + 1));
  byWhy.forEach((n, w) => console.log(`  begründet (${n}×): ${w}`));
  open.forEach(d => console.log('  OFFEN: ' + d.line));
  if (open.length) process.exitCode = 1;
}
