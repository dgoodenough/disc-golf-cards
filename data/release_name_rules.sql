-- ============================================================================
-- release_name_rules.sql
-- ----------------------------------------------------------------------------
-- Derives a year-agnostic `release_name` for every (year, brand, set_full_name)
-- in master_cards.csv. Joined with year, this gives the (year, release_name)
-- rollup the mobile app Browse tab groups by.
--
-- Inputs : output/master_cards.csv     (or master_cards.csv.bak)
-- Outputs: output/master_cards.csv     (rewritten with 14th column release_name)
--          output/release_lookup.csv   (set_full_name -> release_name, deduped)
--
-- Run via:
--   duckdb -c ".read data/release_name_rules.sql"
-- ============================================================================

-- Force every column to VARCHAR so DuckDB doesn't re-render booleans as
-- lowercase `true`/`false`. The source rows use uppercase TRUE/FALSE and
-- downstream consumers (brixton-tracker build-db, generators) may depend
-- on the literal casing.
CREATE OR REPLACE TABLE master AS
SELECT * FROM read_csv('output/master_cards.csv.bak',
                       header=true, all_varchar=true);

-- Rule order matters. CASE evaluates top-down; specific patterns must precede
-- their generic fallbacks. See README "Release rollups" for the human-readable
-- version of every rule.
CREATE OR REPLACE TABLE master_with_release AS
SELECT
    year, brand, set_full_name, subset_or_parallel, card_number,
    player_name, partners, multi_player, print_run, autograph,
    is_parallel, source, card_id,
    CASE
        -- =============== Brixton ===============
        -- The 2025 Parallel Universe set_full_name carries mojibake bytes
        -- (en-dash got round-tripped through latin-1) — hard-code a clean
        -- release_name so the browse view renders ASCII. We deliberately do
        -- NOT touch set_full_name; that's a separate source-cleanup issue.
        WHEN brand = 'Brixton' AND set_full_name LIKE '%Tour Series%Parallel Universe%'
             THEN 'Tour Series - Parallel Universe'

        -- Prefix form "YYYY <Release> - <Subset>" (from brixton_cards.csv).
        -- Lazy capture stops at the first " - " so multi-dash subsets work
        -- (e.g. "2025 Brixton DGPT - Centerpiece - Fabric" -> "Brixton DGPT").
        -- "Brixton Disc Golf Set" (2023) is normalized to "Brixton Disc Golf"
        -- so the flagship line consolidates across 2022 & 2023.
        WHEN brand = 'Brixton'
             AND regexp_matches(set_full_name, '^\d{4} .+? - .+$')
        THEN regexp_replace(
                regexp_extract(set_full_name, '^\d{4} (.+?) - .+$', 1),
                '^Brixton Disc Golf Set$', 'Brixton Disc Golf'
             )

        -- Bare form (from master_cards_by_set.csv): no "YYYY ... - " prefix.
        -- Order: Discards before Disc Golf (they share the "Brixton Disc"
        -- prefix but Discards is more specific).
        WHEN brand = 'Brixton' AND set_full_name LIKE 'Brixton Discards%'
             THEN 'Brixton Discards'
        WHEN brand = 'Brixton' AND set_full_name LIKE 'Brixton Champions Series%'
             THEN 'Brixton Champions Series'
        WHEN brand = 'Brixton' AND set_full_name LIKE 'Brixton Tour Series%'
             THEN 'Brixton Tour Series'
        WHEN brand = 'Brixton' AND set_full_name LIKE 'Brixton Disc Golf%'
             THEN 'Brixton Disc Golf'

        -- =============== DGPT ===============
        -- Per task brief: every DGPT subset/series rolls into a single release
        -- per year. (Year column already gives the per-year split.)
        WHEN brand = 'DGPT' THEN 'Disc Golf Pro Tour'

        -- =============== Leaf ===============
        -- Leaf's 281 set_full_names are mostly parallel/printing-plate/proof
        -- variants of ~18 product lines. Specific products must come before
        -- generic prefixes (Sports Heroes before Metal, Signature Swatches
        -- before Legends of Sport, etc).
        WHEN brand = 'Leaf' AND set_full_name LIKE 'Leaf Legends of Sport Signature Swatches%'
             THEN 'Leaf Legends of Sport Signature Swatches'
        WHEN brand = 'Leaf' AND (set_full_name LIKE 'Leaf Legends of Sport%'
                              OR set_full_name LIKE 'Leaf Legents of Sport%') -- typo in source
             THEN 'Leaf Legends of Sport'
        WHEN brand = 'Leaf' AND set_full_name LIKE 'Leaf Q%'
             THEN 'Leaf Q'
        WHEN brand = 'Leaf' AND set_full_name LIKE 'Leaf Exclusive Legends%'
             THEN 'Leaf Exclusive Legends'
        WHEN brand = 'Leaf' AND set_full_name LIKE 'Leaf Draft%'
             THEN 'Leaf Draft'
        WHEN brand = 'Leaf' AND set_full_name LIKE 'Leaf Rookies%'
             THEN 'Leaf Rookies'
        WHEN brand = 'Leaf' AND set_full_name = 'Leaf Special Release Legends Achievement'
             THEN 'Leaf Special Release Legends Achievement'
        WHEN brand = 'Leaf' AND set_full_name LIKE 'Leaf Legends Printing Plates%'
             THEN 'Leaf Legends'
        WHEN brand = 'Leaf' AND (set_full_name LIKE 'Leaf Metal Sports Heroes%'
                              OR set_full_name LIKE 'Leaf Metal Sporst Heroes%'   -- typo
                              OR set_full_name LIKE 'Leaf Metal Sports Heroers%') -- typo
             THEN 'Leaf Metal Sports Heroes'
        WHEN brand = 'Leaf' AND set_full_name LIKE 'Leaf 70th Anniversary%'
             THEN 'Leaf 70th Anniversary'
        WHEN brand = 'Leaf' AND set_full_name LIKE 'Leaf In The Game Used Sports%'
             THEN 'Leaf In The Game Used Sports'
        WHEN brand = 'Leaf' AND set_full_name LIKE 'Leaf National Convention%'
             THEN 'Leaf National Convention'
        WHEN brand = 'Leaf' AND set_full_name LIKE 'Leaf Signature Series Sports%'
             THEN 'Leaf Signature Series Sports'
        WHEN brand = 'Leaf' AND set_full_name LIKE 'Leaf Art of Sport%'
             THEN 'Leaf Art of Sport'
        WHEN brand = 'Leaf' AND set_full_name = 'Leaf Special Edition Pro Set'
             THEN 'Leaf Special Edition Pro Set'
        WHEN brand = 'Leaf' AND set_full_name LIKE 'Leaf Vibrance%'
             THEN 'Leaf Vibrance'
        -- Generic Leaf Metal catches the 2023 Continuum/Website/Whatnot/eBay
        -- Exclusive sub-products. MUST come after Leaf Metal Sports Heroes.
        WHEN brand = 'Leaf' AND set_full_name LIKE 'Leaf Metal%'
             THEN 'Leaf Metal'

        -- =============== Topps ===============
        -- All 76 Topps rows except one are Allen & Ginter (with two source
        -- typos: "Giner" and "Allen & Ginter" using ampersand).
        WHEN brand = 'Topps' AND (set_full_name LIKE 'Topps Allen and Ginter%'
                               OR set_full_name LIKE 'Topps Allen & Ginter%'
                               OR set_full_name LIKE 'Topps Allen and Giner%'   -- typo
                               OR set_full_name LIKE 'Topps Vault Allen and Ginter%')
             THEN 'Topps Allen and Ginter'
        WHEN brand = 'Topps' AND set_full_name LIKE 'Disney Collect%'
             THEN 'Disney Collect by Topps'

        -- =============== Sockibomb / Rebel ===============
        -- Each Rebel product is player-specific. Roll up by featured player
        -- so per-year browse entries collapse cleanly.
        WHEN brand = 'Sockibomb/Rebel' AND set_full_name LIKE '%Ricky Wysocki%'
             THEN 'Rebel - Ricky Wysocki'
        WHEN brand = 'Sockibomb/Rebel' AND set_full_name LIKE '%Garrett Gurthie%'
             THEN 'Rebel - Garrett Gurthie'
        WHEN brand = 'Sockibomb/Rebel' AND set_full_name LIKE '%Natalie Ryan%'
             THEN 'Rebel - Natalie Ryan'
        WHEN brand = 'Sockibomb/Rebel' AND set_full_name LIKE '%Brian Schweberger%'
             THEN 'Rebel - Brian Schweberger'

        -- =============== Pro Set ===============
        WHEN brand = 'Pro Set' AND set_full_name LIKE 'Pro Set Sports%'
             THEN 'Pro Set Sports'
        WHEN brand = 'Pro Set' AND set_full_name LIKE 'Pro Set Pure%'
             THEN 'Pro Set Pure'

        -- =============== Pop Century, Sportkings ===============
        WHEN brand = 'Pop Century' THEN 'Pop Century'
        WHEN brand = 'Sportkings' THEN 'Sportkings'

        -- =============== Star DISCards ===============
        WHEN brand = 'Star DISCards' AND set_full_name LIKE '%Hall of Fame%'
             THEN 'Star DISCards Hall of Fame'
        WHEN brand = 'Star DISCards' THEN 'Star DISCards'

        -- =============== PDGA / Texas States ===============
        WHEN brand = 'PDGA' THEN 'PDGA National Tour'
        WHEN brand = 'Texas States' THEN 'Texas State Championships'

        -- =============== Other ===============
        WHEN brand = 'Other' AND set_full_name LIKE 'Whale Sac%'
             THEN 'Whale Sac Player Cards'
        WHEN brand = 'Other' AND set_full_name LIKE 'Down East%'
             THEN 'Down East Players Cup'
        WHEN brand = 'Other' AND set_full_name LIKE 'Gatekeeper%'
             THEN 'Gatekeeper Media Chase Cards'
        WHEN brand = 'Other' AND set_full_name LIKE 'Juan Rosales%'
             THEN 'Juan Rosales Art Cards'
        WHEN brand = 'Other' AND set_full_name LIKE 'Disc Plays USDGC%'
             THEN 'Disc Plays USDGC'
        WHEN brand = 'Other' AND set_full_name LIKE '%Custom%'
             THEN 'Custom Trading Card'

        -- Identity fallback: any row whose set_full_name didn't match a rule
        -- keeps its original set_full_name. If you see unexpected entries in
        -- the browse view, search release_lookup.csv for rows where
        -- release_name == set_full_name and add a rule.
        ELSE set_full_name
    END AS release_name
FROM master;

-- Write the deduped lookup (for auditing / mobile-app reference).
COPY (
    SELECT DISTINCT year, brand, set_full_name, release_name
    FROM master_with_release
    ORDER BY brand, year, set_full_name
) TO 'output/release_lookup.csv' WITH (HEADER, FORMAT CSV);

-- Rewrite master_cards.csv with the new 14th column appended.
COPY master_with_release TO 'output/master_cards.csv' WITH (HEADER, FORMAT CSV);

-- Verification.
SELECT 'rows'        AS metric, COUNT(*)::VARCHAR              AS value FROM master_with_release
UNION ALL
SELECT 'distinct release_name', COUNT(DISTINCT release_name)::VARCHAR FROM master_with_release
UNION ALL
SELECT 'distinct (year, release_name)',
       COUNT(DISTINCT year || '|' || release_name)::VARCHAR FROM master_with_release
UNION ALL
SELECT 'distinct set_full_name', COUNT(DISTINCT set_full_name)::VARCHAR FROM master_with_release
UNION ALL
SELECT 'fallthrough rows (release_name == set_full_name)',
       COUNT(*)::VARCHAR
FROM master_with_release WHERE release_name = set_full_name;
