# Brixton Disc Golf — Checklists & Master Card DB

A toolkit and dataset for tracking every disc golf trading card in existence,
with deep coverage of Brixton Disc Golf releases (2022–2026) and broad coverage
of every other disc golf card manufacturer (Star DISCards 1993 onward, Topps,
Leaf, Pop Century, Sportkings, Pro Set, DGPT, Sockibomb/Rebel, etc.).

## Directory layout

```
disc-golf-cards/
├── README.md                         ← this file
│
├── data/                             ← generators + the JS data the generators load
│   ├── checklist.html                  generator: subset-by-subset checklist PDF
│   ├── player_checklist.html           generator: player-by-player Brixton DGPT PDF
│   ├── player_card_checklist.html      generator: all-time player collection PDF
│   │                                   (set TARGET_PLAYER at top, loads master_cards.csv)
│   ├── data.js                         2025 Brixton DGPT full subject lists
│   ├── all_sets_data.js                Subject lists for 2022 Golden Era,
│   │                                   2023 Brixton DG, 2025 Parallel Universe,
│   │                                   2025 Titanium, 2026 DGPT Slabs (~2,000 names)
│   ├── brixton_sets_db.js              Catalog of 11 Brixton sets (top-level
│   │                                   metadata, subsets, parallels, print runs)
│   └── external_parallel_mappings.js   Maps DGPT/etc "parallel set names" in the
│                                       master xlsx back to their base set so
│                                       master_cards.csv tags is_parallel correctly
│
├── sources/                          ← original source files + extracted CSVs
│   ├── DISC GOLF CARD MASTER CHECKLIST - Version 11-12-24.xlsx
│   │                                   User-provided master checklist (Nov 2024).
│   │                                   Per-card listing for every disc golf set
│   │                                   ever made through 2024 (~7,680 rows).
│   ├── Disc Golf Cards.xlsx            User-provided personal collection tracker.
│   ├── master_cards_by_set.csv         ← extracted from xlsx, sheet "Cards by Set"
│   ├── master_cards_by_player.csv      ← extracted, "Cards by Player"
│   ├── dgcards_mycards.csv             ← extracted from Disc Golf Cards.xlsx
│   └── dgcards_set_lookup.csv          ← extracted, "Set Lookup" (411 sets, 1993-2022)
│
├── sets/                             ← Brixton checklist images, organized by set
│   ├── 2022_golden_era/                11 PNGs scraped from setography page
│   ├── 2023_brixton_dg/                11 PNGs
│   ├── 2025_brixton_dgpt/              13 checklist PNGs + 2 odds charts
│   ├── 2025_parallel_universe/         1 PNG
│   ├── 2025_titanium/                  14 PNGs
│   └── 2026_slabs/                     24 PNGs (cross-product slab ledger)
│
└── output/                           ← generated files (regenerated from data/)
    ├── 2025_brixton_dgpt_checklist.pdf       13-page Brixton DGPT checklist
    ├── 2025_brixton_dgpt_player_checklist.pdf  22-page player-organized checklist
    ├── <player>_collection.pdf           per-player all-time PDFs (e.g.
    │                                     calvin_heimburg_collection.pdf,
    │                                     silva_saarinen_collection.pdf)
    ├── brixton_sets.csv                  Catalog of 11 Brixton sets, 1 row per
    │                                     subset (89 subsets total)
    ├── brixton_cards.csv                 Every Brixton card variant: 13,760 rows
    │                                     (real names for 5 of 6 sets)
    └── master_cards.csv                  ★ THE MASTER LIST ★ — 17,847 rows
                                          merging Brixton data + every other
                                          disc golf card from the master xlsx
                                          (11,109 rows tagged is_parallel=TRUE)
```

## The master list (`output/master_cards.csv`)

One row per **unique card variant** across every disc golf set in our data.
16,838 rows, ~2.5 MB. Columns:

| column | description |
|---|---|
| `year` | release year |
| `brand` | Brixton, DGPT, Topps, Leaf, Pop Century, Sportkings, Pro Set, Star DISCards, Sockibomb/Rebel, PDGA, Texas States, Disney, Other |
| `set_full_name` | full set name including any parallel suffix |
| `subset_or_parallel` | "Base" for the standard card, or parallel name (only populated for Brixton rows from `brixton_cards.csv`) |
| `card_number` | the card # on the actual card |
| `player_name` | primary player |
| `partners` | additional players on multi-player cards (comma-separated) |
| `multi_player` | TRUE if the card features 2+ players |
| `print_run` | e.g. `/195` (Brixton rows only) |
| `autograph` | autograph code from master xlsx |
| `is_parallel` | TRUE/FALSE (Brixton rows only) |
| `source` | `brixton_cards.csv` or `master_cards_by_set.csv` |
| `card_id` | stable-ish slug for the card |
| `release_name` | year-agnostic product line that rolls many `set_full_name` values up to a single browse-tab entry (see "Release rollups" below) |
| `pack_odds` | pull rate for inserts when exact print run is unknown (e.g. `1:24` = one per 24 packs). Populated for DGPT 2019/2022/2023/2024 from published rates (see `scripts/add_pack_odds*.mjs` for sources). 2020/2021 have no published odds. A `~` prefix on `print_run` (e.g. `~/960`, 2024 DGPT base) marks a derived estimate, not a published number. |

### Breakdown

| brand | cards |
|---|---|
| Brixton | 13,754 |
| DGPT (Disc Golf Pro Tour) | 1,874 |
| Sockibomb/Rebel (Ricky Wysocki) | 354 |
| Leaf | 323 |
| Other | 147 |
| Star DISCards (1993-1996) | 124 |
| Topps | 76 |
| Texas States | 56 |
| PDGA | 56 |
| Pro Set | 34 |
| Pop Century | 25 |
| Sportkings | 15 |

Coverage: **1993 → 2026**. 5 sets in the 1990s (Star DISCards), 0 sets 1997-2005, then ramping up dramatically from 2010 onward with the legacy TCG era (Topps, Leaf), 2016+ DGPT cards, and 2022+ Brixton dominating.

## Release rollups (`release_name`)

The master xlsx tracks every parallel and printing-plate as its own
`set_full_name`, which means 595 distinct values for what a collector would
think of as roughly 47 product lines. The `release_name` column is a
year-agnostic rollup that lets the mobile app's Browse tab list ~76
`(year, release_name)` entries instead of 595.

The mapping is implemented as a CASE in
[`data/release_name_rules.sql`](data/release_name_rules.sql) and applied by:

```bash
duckdb -c ".read data/release_name_rules.sql"
```

The script reads `output/master_cards.csv.bak` (a snapshot of the pre-rollup
CSV), writes `output/master_cards.csv` with the 14th column appended, and
emits `output/release_lookup.csv` (a deduped `set_full_name → release_name`
table) for auditing.

### Rules at a glance

| brand | strategy |
|---|---|
| **Brixton** | Parse `release_name` from the prefix form `YYYY <Release> - <Subset>`. Bare-form rows from the master xlsx (no `YYYY ... - ` prefix) match a leading-substring rule (`Brixton Disc Golf%` → `Brixton Disc Golf`, etc). `Brixton Disc Golf Set` (2023) normalizes to `Brixton Disc Golf` so the flagship line consolidates with 2022. |
| **DGPT** | All "Disc Golf Pro Tour ..." rows roll up to a single `Disc Golf Pro Tour` release — the per-year split comes from the `year` column. So 2024's Hero Series + Signature Series + Relic Series + Champions Series + ... all collapse into one 2024 browse entry. |
| **Leaf** | ~18 hand-mapped product lines (`Leaf Legends of Sport`, `Leaf Q`, `Leaf Metal Sports Heroes`, `Leaf Vibrance`, etc). Specific products are matched before generic prefixes (e.g. `Leaf Metal Sports Heroes` before `Leaf Metal`). Cross-year products like Leaf Metal Sports Heroes (2017 + 2018) share one release_name and show up as separate per-year browse entries. |
| **Topps** | Almost everything is `Topps Allen and Ginter` (incl. typos `Giner`, `Allen & Ginter`, and `Topps Vault`). Plus `Disney Collect by Topps`. |
| **Sockibomb/Rebel** | Each Rebel product is player-specific — rolled up by featured player (`Rebel - Ricky Wysocki`, `Rebel - Garrett Gurthie`, `Rebel - Natalie Ryan`, `Rebel - Brian Schweberger`). |
| **Pro Set** | Two lines: `Pro Set Sports` (2021) and `Pro Set Pure` (2023, both `Pure 1989` and `Pure Triography` parallels). |
| **Pop Century / Sportkings / PDGA / Texas States** | Single release per brand. |
| **Star DISCards** | `Star DISCards` (1993, 1994, 1996, 1997, 2011, 2012) and `Star DISCards Hall of Fame` (1995-96). |
| **Other** | Six lines: `Whale Sac Player Cards` (rolls up First/Second/Third Edition), `Down East Players Cup`, `Gatekeeper Media Chase Cards`, `Juan Rosales Art Cards`, `Disc Plays USDGC`, `Custom Trading Card`. |

The CASE has an `ELSE set_full_name` identity fallback so any new
`set_full_name` shipped by the master xlsx still gets a (possibly redundant)
`release_name` rather than NULL. To audit unmapped rows:

```sql
SELECT DISTINCT brand, set_full_name FROM read_csv('output/master_cards.csv', all_varchar=true)
WHERE release_name = set_full_name AND brand NOT IN
  ('DGPT','Pop Century','Sportkings','PDGA','Texas States','Star DISCards');
```

### Refreshing the mobile app DB after a rollup change

After editing `data/release_name_rules.sql` and regenerating `master_cards.csv`:

```bash
cd C:/Users/justd/dev/brixton-tracker
npm run build-db          # rebuilds the SQLite DB from the new CSV
# then restart Metro (Ctrl+C the dev server, re-run `npm start --reset-cache`)
```

The mobile app's Browse query currently groups by `(year, set_full_name)`;
swap it to `GROUP BY year, release_name` to pick up the consolidation.

## Useful filters

```bash
# How many cards of a specific brand?
awk -F',' 'NR>1 && $2=="Brixton"' output/master_cards.csv | wc -l

# Every card featuring Paul McBeth across the entire universe:
grep -i ',Paul McBeth,' output/master_cards.csv | wc -l    # 360+

# Just the 2025 Brixton DGPT Base parallels of subject #151 (Paige Pierce):
grep ',2025-brixton-dgpt::base::151::' output/master_cards.csv

# All cards from a specific set:
awk -F',' '$3=="2025 Brixton DGPT - Base"' output/master_cards.csv

# All multi-player cards (pairs/trios/quads):
awk -F',' '$8=="TRUE"' output/master_cards.csv | wc -l
```

## Brixton sets covered (11 total)

Sourced from `data/brixton_sets_db.js`. `dataStatus`:
- `complete` = subset names, subject counts, parallels, AND every subject's name
- `partial` = subset/parallel structure known, subject names live in `sources/master_cards_by_set.csv`

| Year | Set | Subsets | Subjects | Parallels | dataStatus | Source |
|---|---|---:|---:|---:|---|---|
| 2022 | The Golden Era | 11 | 515 | 21 | complete | setography images |
| 2022 | Brixton Disc Golf | 16 | 154 | 0 | partial | Master CHECKLIST xlsx |
| 2022 | Brixton Tour Series | 1 | 128 | 4 | partial | Master CHECKLIST xlsx |
| 2023 | Brixton Disc Golf Set | 17 | 419 | 16 | complete | setography images |
| 2023 | Brixton Discards | 1 | 41 | 0 | partial | Master CHECKLIST xlsx |
| 2024 | Brixton Champions Series | 1 | 41 | 0 | partial | Master CHECKLIST xlsx |
| 2024 | Brixton Tour Series | 1 | 135 | 0 | partial | Master CHECKLIST xlsx |
| 2025 | Brixton DGPT | 21 | 1,138 | 32 | complete | setography images |
| 2025 | Tour Series – Parallel Universe | 1 | 184 | 17 | complete | setography images |
| 2025 | Titanium Box Set | 19 | 808 | 28 | complete | setography images |
| 2026 | DGPT Slabs | 1 | 41 | 1 | complete | setography page (subjects not published) |

## Known typos & corrections

Surfaced during transcription, captured in the data files' inline notes.

### 2025 Brixton DGPT (Base set, swapped/corrected vs. source setography)
- #21/#22: Bohdan Bilek / Bo McLaughlin (swapped)
- #26/#27: Caleb Bruce / Cale Leiviska (swapped)
- #46/#47/#48: Daniel Davidsson / Daniel Pfaff / Dani Kleidon (reordered)
- #95/#96/#97: Jennifer Allen / Jennifer Smiley / Jenni Karppinen (reordered)
- #138/#139: Nathaniel Johnson / Nathan Queen (swapped)
- #187/#188: Zach Nash / Zach Melton (swapped)
- Removed entirely (don't exist on actual cards): Katarina Bjorkas, Jordan Lynds, Morgan Lynds → set runs 1–188 instead of 1–191

### Spelling normalizations (across all Brixton sets)
- Kevin Fodder → Kevin Fodrey
- Gannor Buhr → Gannon Buhr
- Kona Montomgery → Kona Montgomery
- Case White → Casey White
- Natlie Ryan → Natalie Ryan
- Zachary Nash → Zach Nash
- Dan Pfaff → Daniel Pfaff
- Cal Lonnquist → Calvin Lonnquist
- Chris Robbins → Christopher Robbins
- Maria Livamagi → Maria Liivamagi
- Nestori Tukhanen → Nestori Tuhkanen

### Source typos preserved as-shown (other sets)
- 2022 Golden Era Base title says 74 subjects but only 73 names visible
- 2022 Golden Era Reflexions' parallels block mislabeled "RELIX - PARALLELS"
- 2025 Titanium Supreme + Studio Signature: "Madison Waler" (missing `k`)
- 2025 Titanium Iconix #4: "Gavin Babocock" (extra `o`)
- 2025 Parallel Universe #69: "Gavin Philips" (one `l`)

## Regenerating outputs

The generators in `data/` use Chrome headless, since the system doesn't have Python or Node.

> **OneDrive caveat:** Chrome can't write PDFs directly into a synced OneDrive folder
> (intermittent file locks). Always write to `%TEMP%` first, then `cp` back.

### Subset checklist PDF (self-contained, no async data)

`checklist.html` and `player_checklist.html` load `data.js` synchronously via `<script>` tags,
so they don't need any extra flags:

```bash
"/c/Program Files/Google/Chrome/Application/chrome.exe" \
  --headless=new --disable-gpu --no-pdf-header-footer \
  --print-to-pdf="$TEMP/out.pdf" \
  "file:///C:/Users/justd/OneDrive/Documents/Ultiworld/disc-golf-cards/data/checklist.html"
cp "$TEMP/out.pdf" output/2025_brixton_dgpt_checklist.pdf
```

### Player card collection PDF (`<player>_collection.pdf`)

`player_card_checklist.html` **fetches `../output/master_cards.csv` asynchronously**, so
two extra Chrome flags are required or you'll get a ~1 KB blank PDF:

| Flag | Why |
|---|---|
| `--allow-file-access-from-files` | Lets a `file://` HTML page `fetch()` a sibling `file://` CSV (Chrome blocks this by default) |
| `--virtual-time-budget=15000` | Gives the page 15s of virtual time to load the CSV, filter, and render before Chrome captures the print |

Workflow:

1. Edit `data/player_card_checklist.html`, line ~67:
   ```js
   const TARGET_PLAYER = "Silva Saarinen";   // exact match against master_cards.csv player_name
   ```
2. Run:
   ```bash
   "/c/Program Files/Google/Chrome/Application/chrome.exe" \
     --headless=new --disable-gpu --no-pdf-header-footer \
     --allow-file-access-from-files \
     --virtual-time-budget=15000 \
     --print-to-pdf="$TEMP/player.pdf" \
     "file:///C:/Users/justd/OneDrive/Documents/Ultiworld/disc-golf-cards/data/player_card_checklist.html"
   cp "$TEMP/player.pdf" output/silva_saarinen_collection.pdf
   ```
3. **Sanity check the file size.** A successful PDF is ~150–400 KB. Anything under
   ~50 KB means the CSV didn't load — either the target name doesn't match, or you
   forgot one of the two flags above. Bump `--virtual-time-budget` to `30000` if
   the CSV ever grows past ~5 MB.

### CSVs (`brixton_sets.csv`, `brixton_cards.csv`, `master_cards.csv`)
These are generated by ad-hoc HTML scripts that load the JS data files via Chrome headless and serialize to CSV with base64 round-tripping. The scripts get deleted after each run; recreate them as needed using the patterns in this README's history (or ask Claude to regenerate them).

## Notable gaps / future work

1. **2026 DGPT Slabs subjects** — the page links a 25-page cross-product ledger PDF rather than a clean 41-name list. The 41-player base subset is currently in the DB with placeholder subject names. Transcribing the actual 41 players requires either Brixton publishing them or extracting from the ledger.

2. **2022/2024 Brixton Tour Series, 2022 Brixton Disc Golf, 2023 Brixton Discards, 2024 Champions Series** — these have full subject data in `sources/master_cards_by_set.csv` but aren't broken out into `all_sets_data.js` for the structured generators. The master CSV does include them.

3. **2025+ entries in master xlsx** — the user-provided master CHECKLIST is dated 11-12-24, so it predates the entire 2025 Brixton release wave. To get 2025+ non-Brixton cards (i.e., 2025 DGPT-branded cards, 2025 Topps, etc.) we'd need a newer master file or scrape separate sources.

4. **Print runs from master xlsx** — currently all `print_run` values in master rows are empty. The user's xlsx doesn't seem to have a print-run column; we'd need to enrich from outside sources to get those.
