// One-shot migration: add pack_odds column to master_cards.csv and populate the
// 2022 DGPT insert ratios documented on the pack-distribution sheet.
//
// Rates (per pack):
//   Disc Golf Pro Tour Events           1:2   (13 cards)
//   Disc Golf Pro Tour All-Stars        1:3   (24 cards)
//   Disc Golf Pro Tour Award Winners    1:8   (6  cards)
//   Disc Golf Pro Tour Champions        1:24  (4  cards)
//
// Plus a single specific print run:
//   Disc Golf Pro Tour "The Shot"  →  print_run = /230  (James Conrad Holy Shot)
//
// Run with: node scripts/add_pack_odds.mjs

import { readFileSync, writeFileSync } from 'node:fs';

const CSV_PATH =
  'C:\\Users\\justd\\OneDrive\\Documents\\Ultiworld\\disc-golf-cards\\output\\master_cards.csv';

function parseRow(line) {
  const fields = [];
  let cur = '';
  let inQuote = false;
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (inQuote) {
      if (c === '"') {
        if (line[i + 1] === '"') { cur += '"'; i++; }
        else                       { inQuote = false; }
      } else cur += c;
    } else {
      if (c === ',')      { fields.push(cur); cur = ''; }
      else if (c === '"') { inQuote = true; }
      else                  cur += c;
    }
  }
  fields.push(cur);
  return fields;
}

function csvCell(val) {
  if (val === null || val === undefined) return '';
  const s = String(val);
  if (/[",\r\n]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
  return s;
}

const csv = readFileSync(CSV_PATH, 'utf8');
const lines = csv.split(/\r?\n/);

const headers = parseRow(lines[0]);
console.log('Existing headers:', headers.join(', '));

if (!headers.includes('pack_odds')) {
  headers.push('pack_odds');
  console.log('  + added pack_odds column');
} else {
  console.log('  pack_odds already present — values will be re-written for matched rows');
}

const yearIdx     = headers.indexOf('year');
const setIdx      = headers.indexOf('set_full_name');
const printRunIdx = headers.indexOf('print_run');
const oddsIdx     = headers.indexOf('pack_odds');

const PACK_ODDS = new Map([
  ['2022|Disc Golf Pro Tour Events',         '1:2'],
  ['2022|Disc Golf Pro Tour All-Stars',      '1:3'],
  ['2022|Disc Golf Pro Tour Award Winners',  '1:8'],
  ['2022|Disc Golf Pro Tour Champions',      '1:24'],
]);

const PRINT_RUN = new Map([
  ['2022|Disc Golf Pro Tour "The Shot"', '/230'],
]);

const out = [headers.map(csvCell).join(',')];
let nOdds = 0;
let nPrint = 0;
let dataRows = 0;

for (let i = 1; i < lines.length; i++) {
  const line = lines[i];
  if (!line.trim()) continue;
  const row = parseRow(line);
  while (row.length < headers.length) row.push('');

  const key = `${row[yearIdx]}|${row[setIdx]}`;

  if (PACK_ODDS.has(key)) {
    row[oddsIdx] = PACK_ODDS.get(key);
    nOdds++;
  }
  if (PRINT_RUN.has(key) && !row[printRunIdx]) {
    row[printRunIdx] = PRINT_RUN.get(key);
    nPrint++;
  }

  out.push(row.map(csvCell).join(','));
  dataRows++;
}

writeFileSync(CSV_PATH, out.join('\n') + '\n', 'utf8');
console.log('');
console.log(`Updated ${nOdds} rows with pack_odds`);
console.log(`Updated ${nPrint} rows with print_run`);
console.log(`Wrote ${dataRows} data rows back to ${CSV_PATH}`);
