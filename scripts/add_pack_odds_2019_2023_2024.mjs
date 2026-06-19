// Migration: populate pack_odds (and some print_run) for DGPT 2019 / 2023 / 2024
// from the published pull rates. 2020/2021 intentionally skipped (no published
// odds; 2021 had few inserts beyond base per user).
//
// Sources:
//   2019 — Marshall Street product page (Champion 1:22, Venue 1:6, TV 1:17)
//          https://www.marshallstreetdiscgolf.com/product/2019-dgpt-trading-pack
//   2023 — DGPT pre-sale page https://www.dgpt.com/2023-dgpt-cards/
//          (Champions 1:2, All-Star 1:3.57, Special Edition 1:6.9,
//           Hero 1:24, Signature 1:30)
//   2024 — DGPT article https://www.dgpt.com/news/2024-dgpt-trading-cards/
//          (Champions 1:3, All-Star 1:4, Silver 1:2 /75, Rainbow Foil 1:5 /25,
//           Rainbow Sand 1:12 /10, Monochrome 1:8, Movement 1:10, Awards 1:10,
//           Hero 1:12, Shield 1/1s 1:30, Signature 1:27)
//
// 2024 base print run estimate:
//   460 Shield 1/1s at 1:30 packs → ~13,800 packs × ~8 base/pack
//   ÷ 115 subjects ≈ 960 per base card → print_run "~/960"
//
// Run with: node scripts/add_pack_odds_2019_2023_2024.mjs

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

// ---- Mappings --------------------------------------------------------------

// Whole-set odds keyed by "year|set_full_name"
const ODDS_BY_SET = new Map([
  // 2019 (different scheme; Awards had no published odds)
  ['2019|Disc Golf Pro Tour Venues',            '1:6'],
  ['2019|Disc Golf Pro Tour TV',                '1:17'],
  ['2019|Disc Golf Pro Tour Champions',         '1:22'],

  // 2023
  ['2023|Disc Golf Pro Tour Event Champions',   '1:2'],
  ['2023|Disc Golf Pro Tour All-Stars',         '1:3.57'],
  ['2023|Disc Golf Pro Tour Special Edition',   '1:6.9'],
  ['2023|Disc Golf Pro Tour Hero Series',       '1:24'],
  ['2023|Disc Golf Pro Tour Signature Series',  '1:30'],

  // 2024 insert subsets
  ['2024|Disc Golf Pro Tour Champions Series',  '1:3'],
  ['2024|Disc Golf Pro Tour All-Star Series',   '1:4'],
  ['2024|Disc Golf Pro Tour Monochrome Selects','1:8'],
  ['2024|Disc Golf Pro Tour Movement Series',   '1:10'],
  ['2024|Disc Golf Pro Tour Hero Series',       '1:12'],
  ['2024|Disc Golf Pro Tour Signature Series',  '1:27'],
  ['2024|Disc Golf Pro Tour Relic Series',      '1:30'],

  // 2024 award one-offs — all under the published 1:10 Awards Series rate
  ['2024|Disc Golf Pro Tour World Champion',              '1:10'],
  ['2024|Disc Golf Pro Tour Tour Champion',               '1:10'],
  ['2024|Disc Golf Pro Tour Points Champion',             '1:10'],
  ['2024|Disc Golf Pro Tour Most Improved Player',        '1:10'],
  ['2024|Disc Golf Pro Tour Comeback Player',             '1:10'],
  ['2024|Disc Golf Pro Tour Rookie of the Year',          '1:10'],
  ['2024|Disc Golf Pro Tour PDGA Major Grand Slam',       '1:10'],
  ['2024|Disc Golf Pro Tour Back to Back Tour Champion',  '1:10'],
  ['2024|Disc Golf Pro Tour Back to Back Points Champion','1:10'],
]);

// 2024 base-set parallels keyed by subset_or_parallel
// (rows where year=2024 AND set_full_name = "Disc Golf Pro Tour")
const BASE_2024 = new Map([
  ['Silver',                 { odds: '1:2',  run: '/75'   }],
  ['Rainbow Foil',           { odds: '1:5',  run: '/25'   }],
  ['Rainbow Sand',           { odds: '1:12', run: '/10'   }],
  ['DGPT Shield Gold',       { odds: '1:30', run: '1/1'   }],
  ['DGPT Shield Money',      { odds: '1:30', run: '1/1'   }],
  ['DGPT Shield Lava Lamp',  { odds: '1:30', run: '1/1'   }],
  ['DGPT Shield Wonderbread',{ odds: '1:30', run: '1/1'   }],
  // base (null/empty subset) — derived estimate, odds blank (it's the default pull)
  ['',                       { odds: null,   run: '~/960' }],
]);

// ---- Apply -----------------------------------------------------------------

const csv = readFileSync(CSV_PATH, 'utf8');
const lines = csv.split(/\r?\n/);
const headers = parseRow(lines[0]);

const yearIdx     = headers.indexOf('year');
const setIdx      = headers.indexOf('set_full_name');
const subsetIdx   = headers.indexOf('subset_or_parallel');
const printRunIdx = headers.indexOf('print_run');
const oddsIdx     = headers.indexOf('pack_odds');

if (oddsIdx < 0) {
  console.error('ERROR: pack_odds column missing — run add_pack_odds.mjs first.');
  process.exit(1);
}

const out = [headers.map(csvCell).join(',')];
let nOdds = 0;
let nRun = 0;
const touched = new Map(); // label → count, for the summary

function bump(label) { touched.set(label, (touched.get(label) || 0) + 1); }

for (let i = 1; i < lines.length; i++) {
  const line = lines[i];
  if (!line.trim()) continue;
  const row = parseRow(line);
  while (row.length < headers.length) row.push('');

  const key = `${row[yearIdx]}|${row[setIdx]}`;

  if (ODDS_BY_SET.has(key)) {
    row[oddsIdx] = ODDS_BY_SET.get(key);
    nOdds++;
    bump(key);
  } else if (row[yearIdx] === '2024' && row[setIdx] === 'Disc Golf Pro Tour') {
    const subset = (row[subsetIdx] || '').trim();
    const m = BASE_2024.get(subset === 'Base' ? '' : subset) ?? BASE_2024.get(subset);
    if (m) {
      if (m.odds) { row[oddsIdx] = m.odds; nOdds++; }
      if (m.run && !row[printRunIdx]) { row[printRunIdx] = m.run; nRun++; }
      bump(`2024 base :: ${subset || '(base)'}`);
    }
  }

  out.push(row.map(csvCell).join(','));
}

writeFileSync(CSV_PATH, out.join('\n') + '\n', 'utf8');

console.log(`pack_odds set on ${nOdds} rows; print_run set on ${nRun} rows\n`);
console.log('Per-set breakdown:');
for (const [label, n] of [...touched.entries()].sort()) {
  console.log(`  ${String(n).padStart(4)}  ${label}`);
}
