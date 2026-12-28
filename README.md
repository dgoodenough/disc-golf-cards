# Disc Golf Card Master Checklist

A dataset for tracking every disc golf trading card in existence, from every manufacturer
(Star DISCards 1993 onward, Topps, Leaf, Pop Century, Sportkings, Pro Set, DGPT, Sockibomb/Rebel, etc.),
with deep coverage of Brixton Disc Golf releases (2022–2026).

**[`output/master_cards.csv`](output/master_cards.csv) is the master list: 17,847 card variants, 1993 to 2026.**
There's no live site; download the CSV or the PDFs.

## What it does

- **One row per card variant** across every disc golf set in the data, including parallels
  (11,198 rows are tagged as one).
- **Every Brixton set, broken down.** 11 sets, 90 subsets and 13,760 card variants. Six of the sets are
  transcribed from Brixton's own checklists; the other five come from the source checklist below.
- **Printable checklists.** Three HTML generators make PDFs: by subset, by player, or every card
  of one player. Samples are in `output/`.

| brand | cards |
|---|---:|
| Brixton | 14,763 |
| DGPT (Disc Golf Pro Tour) | 1,874 |
| Sockibomb/Rebel (Ricky Wysocki and others) | 354 |
| Leaf | 323 |
| Other | 147 |
| Star DISCards (1993 onward) | 124 |
| Topps | 76 |
| Texas States | 56 |
| PDGA | 56 |
| Pro Set | 34 |
| Pop Century | 25 |
| Sportkings | 15 |

The 1990s have only Star DISCards. After that there's nothing until two sets of playing cards in 2006.
Leaf, Topps and DGPT follow from 2010 on, and Brixton dominates from 2022.

## What's in the repo

| Path | What it is |
|---|---|
| `output/master_cards.csv` | **The master list.** Brixton data plus every other card in the source checklist |
| `output/brixton_cards.csv` | Every Brixton card variant: 13,760 rows |
| `output/brixton_sets.csv` | The 11 Brixton sets, one row per subset (90) |
| `output/release_lookup.csv` | Each `set_full_name` and its `release_name` (see [Release rollups](#release-rollups-release_name)) |
| `output/2025_brixton_dgpt_checklist.pdf` | 13-page Brixton DGPT checklist |
| `output/2025_brixton_dgpt_player_checklist.pdf` | 22-page version, organized by player |
| `output/calvin_heimburg_collection.pdf`, `output/silva_saarinen_collection.pdf` | Sample player collections |
| `data/checklist.html`, `data/player_checklist.html` | Generators for the two Brixton DGPT PDFs; both load `data/data.js` |
| `data/player_card_checklist.html` | Generator for one player's all-time collection; loads `output/master_cards.csv` |
| `data/data.js` | 2025 Brixton DGPT full subject lists |
| `data/all_sets_data.js` | Subject lists for 2022 Golden Era, 2023 Brixton DG, 2025 Parallel Universe, 2025 Titanium and 2026 DGPT Slabs (1,965 names) |
| `data/brixton_sets_db.js` | Catalog of the 11 Brixton sets: metadata, subsets, parallels, print runs |
| `data/external_parallel_mappings.js` | Maps parallel set names in the source checklist back to their base set, for `is_parallel` |
| `data/release_name_rules.sql` | The release rollup rules |
| `scripts/` | Two Node scripts that added the `pack_odds` column |
| `sources/DISC GOLF CARD MASTER CHECKLIST - Version 11-12-24.xlsx` | The source checklist for everything but Brixton's newer sets (Nov 2024) |
| `sources/master_cards_by_set.csv`, `sources/master_cards_by_player.csv` | Extracted from that workbook; the first has 7,680 rows, one per card |
| `sources/dgcards_set_lookup.csv` | 411 sets, 1993-2022 |
| `sources/slabs_pdf_text.txt` | Text extracted from the 2026 Slabs PDF |
| `sets/` | Brixton's checklist images and odds charts, one folder per set |

## The master list (`output/master_cards.csv`)

One row per **unique card variant**. 17,847 rows, about 3 MB. Columns:

| column | description |
|---|---|
| `year` | release year |
| `brand` | Brixton, DGPT, Topps, Leaf, Pop Century, Sportkings, Pro Set, Star DISCards, Sockibomb/Rebel, PDGA, Texas States, Other |
| `set_full_name` | full set name including any parallel suffix |
| `subset_or_parallel` | "Base" for the standard card, or parallel name (Brixton rows from `brixton_cards.csv`, plus DGPT parallels) |
| `card_number` | the card # on the actual card |
| `player_name` | primary player |
| `partners` | additional players on multi-player cards (comma-separated) |
| `multi_player` | TRUE if the card features 2+ players |
| `print_run` | e.g. `/195` (most Brixton rows, and 922 DGPT rows) |
| `autograph` | autograph code from master xlsx |
| `is_parallel` | TRUE/FALSE for rows from `brixton_cards.csv`; TRUE for DGPT parallels; blank otherwise |
| `source` | `brixton_cards.csv` or `master_cards_by_set.csv` |
| `card_id` | stable-ish slug for the card |
| `release_name` | year-agnostic product line that rolls many `set_full_name` values up to a single entry (see "Release rollups" below) |
| `pack_odds` | pull rate for inserts when exact print run is unknown (e.g. `1:24` = one per 24 packs). Populated for DGPT 2019/2022/2023/2024 from published rates (see `scripts/add_pack_odds*.mjs` for sources). 2020/2021 have no published odds. A `~` prefix on `print_run` (e.g. `~/960`, 2024 DGPT base) marks a derived estimate, not a published number. |

### Useful filters

```bash
# How many cards of a specific brand?
awk -F',' 'NR>1 && $2=="Brixton"' output/master_cards.csv | wc -l

# Cards that list Paul McBeth (misses some multi-player cards):
grep -i ',Paul McBeth,' output/master_cards.csv | wc -l    # 342

# Just the 2025 Brixton DGPT Base parallels of subject #148 (Paige Pierce):
grep ',2025-brixton-dgpt::base::148::' output/master_cards.csv

# All cards from a specific set:
awk -F',' '$3=="2025 Brixton DGPT - Base"' output/master_cards.csv
```

For anything finer, use a real CSV reader: some fields contain commas, which `awk -F','` splits.

## Release rollups (`release_name`)

The source checklist tracks every parallel and printing-plate as its own
`set_full_name`, which means 595 distinct values for what a collector would
think of as 47 product lines. The `release_name` column is a
year-agnostic rollup, so a list of releases by year has 77
`(year, release_name)` entries instead of 595.

The mapping is a CASE in [`data/release_name_rules.sql`](data/release_name_rules.sql).

### Rules at a glance

| brand | strategy |
|---|---|
| **Brixton** | Parse `release_name` from the prefix form `YYYY <Release> - <Subset>`. Bare-form rows from the master xlsx (no `YYYY ... - ` prefix) match a leading-substring rule (`Brixton Disc Golf%` → `Brixton Disc Golf`, etc). `Brixton Disc Golf Set` (2023) normalizes to `Brixton Disc Golf` so the flagship line consolidates with 2022. |
| **DGPT** | All "Disc Golf Pro Tour ..." rows roll up to a single `Disc Golf Pro Tour` release — the per-year split comes from the `year` column. So 2024's Hero Series + Signature Series + Relic Series + Champions Series + ... all collapse into one 2024 entry. |
| **Leaf** | 17 hand-mapped product lines (`Leaf Legends of Sport`, `Leaf Q`, `Leaf Metal Sports Heroes`, `Leaf Vibrance`, etc). Specific products are matched before generic prefixes (e.g. `Leaf Metal Sports Heroes` before `Leaf Metal`). Cross-year products like Leaf Metal Sports Heroes (2017 + 2018) share one release_name and show up as separate per-year entries. |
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

## Brixton sets covered (11 total)

Sourced from `data/brixton_sets_db.js`. `dataStatus`:
- `complete` = subset names, subject counts, parallels, AND subject names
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
| 2026 | DGPT Slabs | 1 | 41 | 1 | complete | setography page |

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

## Making the PDFs

The generators in `data/` are plain web pages, printed with headless Chrome. From the repo root
(use your own path to Chrome, such as `google-chrome` on Linux):

```bash
CHROME="/c/Program Files/Google/Chrome/Application/chrome.exe"   # Git Bash on Windows
ROOT="$(pwd -W 2>/dev/null || pwd)"

# the 2025 Brixton DGPT checklist, by subset (player_checklist.html is the by-player one)
"$CHROME" --headless=new --disable-gpu --no-pdf-header-footer \
  --print-to-pdf="$ROOT/output/2025_brixton_dgpt_checklist.pdf" \
  "file:///${ROOT#/}/data/checklist.html"

# one player's collection
"$CHROME" --headless=new --disable-gpu --no-pdf-header-footer \
  --allow-file-access-from-files --virtual-time-budget=15000 \
  --print-to-pdf="$ROOT/output/silva_saarinen_collection.pdf" \
  "file:///${ROOT#/}/data/player_card_checklist.html"
```

To choose the player, edit `TARGET_PLAYER` in `data/player_card_checklist.html`. It has to match
`player_name` in the master list exactly.

The player page fetches the master list while it loads, so it needs two extra flags or you'll get a blank PDF:

| Flag | Why |
|---|---|
| `--allow-file-access-from-files` | Lets a `file://` HTML page `fetch()` a sibling `file://` CSV (Chrome blocks this by default) |
| `--virtual-time-budget=15000` | Gives the page 15s of virtual time to load the CSV, filter, and render before Chrome captures the print |

If the PDF comes out blank, either the name doesn't match or one of those flags is missing.

If the folder is synced by OneDrive, Chrome can fail to write there (intermittent file locks). Write to a temp
folder and copy the PDF over.

## What isn't included

**The scripts that built the CSVs.** `brixton_sets.csv`, `brixton_cards.csv` and `master_cards.csv` came from
ad-hoc HTML scripts that were deleted after each run, so the CSVs can't be rebuilt from this repo. Two later steps
are here as a record, but neither runs from a clone as it is:

- `data/release_name_rules.sql` reads `output/master_cards.csv.bak`, a snapshot that isn't in the repo. It also
  writes the file without the `pack_odds` column, which was added afterwards.
- The two scripts in `scripts/` point at a folder on my own machine.

## Notable gaps

1. **2026 DGPT Slabs:** the set catalog says 41 subjects; the card list has 40.
2. **2022/2024 Brixton Tour Series, 2022 Brixton Disc Golf, 2023 Brixton Discards, 2024 Champions Series:**
   these have subject data in `sources/master_cards_by_set.csv` but aren't broken out into
   `all_sets_data.js` for the structured generators. The master list does include them.
3. **2025 onward, other brands:** the source checklist is dated 11-12-24, so it predates the entire 2025 Brixton
   release wave. To get 2025+ non-Brixton cards (2025 DGPT-branded cards, 2025 Topps, etc.) I'd need a newer
   master file or separate sources.
4. **Print runs outside Brixton:** only 922 DGPT rows have one. The source checklist doesn't seem to have a
   print-run column.

## License

[MIT](LICENSE).
