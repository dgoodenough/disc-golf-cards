// Brixton Disc Golf — Setography Database
// =========================================
// A catalog of every set on https://brixtondiscgolf.com/setography/ as of the
// time this file was written, plus the level of detail we have for each.
//
// Schema per set:
//   id              kebab-case slug used internally (matches URL slug where possible)
//   name            display title as Brixton uses it
//   year            calendar year on the box
//   releaseDate     ISO-ish string; "TBD" or "unknown" allowed
//   preSaleDate     if Brixton ran a pre-sale separate from release
//   url             setography URL on brixtondiscgolf.com
//   productType     "Hobby box", "Box set", "Premium box", "Tour series", etc.
//   msrp            USD, number or null
//   packsPerBox     number or null
//   cardsPerPack    number or null
//   totalCardsPerBox  derived: packsPerBox * cardsPerPack, or override
//   totalBoxesProduced  number or null (rare; Brixton sometimes states this)
//   totalCardsInPrint   string description like "50,000+", or null
//   playerCount     number of unique players if Brixton states it
//   subsets         array of subset entries — see "Subset schema" below
//   notes           free-text array of caveats / interesting facts
//   licensing       array — e.g. ["DGPT", "PDGA"]
//   sourceImageUrls array of URLs to checklist images we have downloaded
//                   (only filled for the 2025 DGPT set so far)
//   dataStatus      one of "complete", "partial", "stub"
//                     complete = full subset structure with parallels and runs
//                                (subject *names* may still be elsewhere — see fullDataFile)
//                     partial  = subset names + some structure
//                     stub     = only top-level info, no subset/parallel detail
//   fullDataFile    relative path to a separate JS file with subject lists,
//                   if subject-level data exists (e.g. data.js for 2025 DGPT)
//   relatedProducts (optional) array of { name, notes } for other Brixton
//                   products this set references but which aren't independent
//                   entries in this DB. Used by 2026 DGPT Slabs to flag
//                   2022 Brixton Discards and 2024 Champions Series, which
//                   appear in its ledger but lack public setographies.
//
// Subset schema (inside the subsets array):
//   name           subset display name (matches Brixton's UI/cards)
//   subjectsCount  number of distinct subjects in the subset (null if unknown)
//   baseRun        print run of the base card e.g. "/1585" (null if unknown)
//   parallels      array of { name, run } objects for extra parallels
//   notes          subset-specific quirks
//
// Anything we don't know is `null`. Don't write `undefined` here so that JSON
// consumers behave consistently.

window.BRIXTON_SETS = [

  // -------------------------------------------------------------------------
  // 2022 — The Golden Era
  // -------------------------------------------------------------------------
  {
    id: "2022-golden-era",
    name: "2022 The Golden Era",
    year: 2022,
    releaseDate: "TBD",
    preSaleDate: "2022-08-22",
    url: "https://brixtondiscgolf.com/setography/2022goldenera/",
    productType: "Box set",
    msrp: 149.99,
    packsPerBox: 5,
    cardsPerPack: 5,
    totalCardsPerBox: 25,
    totalBoxesProduced: 2000,
    totalCardsInPrint: "50,000+",
    playerCount: null,
    licensing: ["PDGA"],
    sourceImageUrls: [
      "https://brixtondiscgolf.com/wp-content/uploads/2023/07/goldenEra_checklist_base.png",
      "https://brixtondiscgolf.com/wp-content/uploads/2023/07/goldenEra_checklist_classix.png",
      "https://brixtondiscgolf.com/wp-content/uploads/2023/07/goldenEra_checklist_fatherofthegame.png",
      "https://brixtondiscgolf.com/wp-content/uploads/2023/07/goldenEra_checklist_historix.png",
      "https://brixtondiscgolf.com/wp-content/uploads/2024/03/checklist_iconix_r2.png",
      "https://brixtondiscgolf.com/wp-content/uploads/2023/07/goldenEra_checklist_relix.png",
      "https://brixtondiscgolf.com/wp-content/uploads/2023/07/goldenEra_checklist_timeless.png",
      "https://brixtondiscgolf.com/wp-content/uploads/2023/07/goldenEra_checklist_reflexions.png",
      "https://brixtondiscgolf.com/wp-content/uploads/2023/07/goldenEra_checklist_artifax.png",
      "https://brixtondiscgolf.com/wp-content/uploads/2023/07/goldenEra_checklist_royalty.png",
      "https://brixtondiscgolf.com/wp-content/uploads/2023/07/goldenera_odds.png"
    ],
    notes: [
      "1 signature per pack on average.",
      "1 in 4 boxes contains an additional Golden Pack.",
      "Brixton's first major release; predates DGPT licensing.",
      "Subject numbering uses subset-prefixed codes (CL# for Classix, FG# for Father of the Game, HB# for Historix, B# for Iconix/ReliX/Timeless/Reflexions, S# / G# for Artifax silver/gold, R# for Royalty).",
      "Father of the Game is a 6-card 'milestones in disc golf history' subset, not player cards."
    ],
    subsets: [
      { name: "Base",                subjectsCount: 74, baseRun: "/100",
        parallels: [
          { name: "Red",          run: "/75" },
          { name: "Blue",         run: "/50" },
          { name: "Black",        run: "/25" },
          { name: "Basketcase",   run: "/15" },
          { name: "Bayside",      run: "/10" },
          { name: "Silver Check", run: "/5"  },
          { name: "Gold Check",   run: "/3"  },
          { name: "Gold",         run: "/1"  },
          { name: "Masterpiece",  run: "/1"  }
        ],
        notes: "Card #001 (Ed Headrick) is numbered without a prefix; remaining subjects #2-#73." },
      { name: "Classix",             subjectsCount: 72, baseRun: "/100",
        parallels: [ { name: "Gold", run: "/25" } ],
        notes: "Numbered CL1-CL72." },
      { name: "Father of the Game",  subjectsCount: 6, baseRun: "/100",
        parallels: [],
        notes: "Milestone-themed cards (FG1-FG6): Patent of Modern Day Frisbee, Patent of Disc Golf Chain Basket, Patent of Sliding Link Chain Basket, First Disc Golf World Championship, Founding of the PDGA, Founding of DGA." },
      { name: "Historix",            subjectsCount: 32, baseRun: "/100",
        parallels: [ { name: "Gold", run: "/10" } ],
        notes: "Numbered HB1-HB32." },
      { name: "Iconix",              subjectsCount: 99, baseRun: "/100",
        parallels: [
          { name: "Signature",        run: "/25" },
          { name: "Gold",             run: "/10" },
          { name: "First Available",  run: "/1"  },
          { name: "Masterpiece",      run: "/1"  }
        ],
        notes: "Numbered B2-B100. Includes 19 multi-player 'combo' cards at B82-B100 (groups of 3-5 names). All signatures on Iconix parallels are guaranteed authentic by Brixton. Masterpiece parallel is only available on single-subject cards." },
      { name: "ReliX",               subjectsCount: 62, baseRun: "/25",
        parallels: [
          { name: "Silver", run: "/10" },
          { name: "Gold",   run: "/5"  }
        ],
        notes: "Relic / memorabilia cards, numbered B2-B63." },
      { name: "Timeless",            subjectsCount: 74, baseRun: "/50",
        parallels: [
          { name: "First Available", run: "/1" },
          { name: "Masterpiece",     run: "/1" }
        ],
        notes: "Numbered B#001 (Ed Headrick) then B2-B73." },
      { name: "Reflexions",          subjectsCount: 59, baseRun: "/25",
        parallels: [ { name: "Gold", run: "/1" } ],
        notes: "Pair / trio cards (B2-B60). Source image labels this section's parallels block 'RELIX - PARALLELS' — appears to be a typo; treating Gold /1 as the Reflexions parallel." },
      { name: "Artifax - Silver (Fabric Relics)", subjectsCount: 13, baseRun: "/25",
        parallels: [],
        notes: "Fabric / memorabilia relic cards. Numbered S#001 (Ed Headrick) then S2-S13." },
      { name: "Artifax - Gold (Disc Relics)",     subjectsCount: 6,  baseRun: "/5",
        parallels: [],
        notes: "Disc-relic cards. Numbered G#001 (Ed Headrick) then G2-G6." },
      { name: "Royalty",             subjectsCount: 18, baseRun: "/5",
        parallels: [ { name: "Dark", run: "/1" } ],
        notes: "Pair cards (R2-R19) — primarily Ken Climo combos with Elaine King, Juliana Korver, Des Reading; plus other pairings." }
    ],
    dataStatus: "complete",
    fullDataFile: null
  },

  // -------------------------------------------------------------------------
  // 2023 — Brixton Disc Golf Set
  // -------------------------------------------------------------------------
  {
    id: "2023-brixton-dg-set",
    name: "2023 Brixton Disc Golf Set",
    year: 2023,
    releaseDate: "2024-10-22",
    preSaleDate: "2024-07-01",
    url: "https://brixtondiscgolf.com/setography/2023brixtondiscgolfset/",
    productType: "Hobby box",
    msrp: 79.99,
    packsPerBox: 8,
    cardsPerPack: 5,
    totalCardsPerBox: 40,
    totalBoxesProduced: null,
    totalCardsInPrint: null,
    playerCount: 140, // Brixton describes "over 140 participating players"
    licensing: ["PDGA"],
    sourceImageUrls: [
      "https://brixtondiscgolf.com/wp-content/uploads/2024/10/so_flagship_base.png",
      "https://brixtondiscgolf.com/wp-content/uploads/2024/10/so_flagship_roots2.png",
      "https://brixtondiscgolf.com/wp-content/uploads/2024/10/so_flagship_silo2.png",
      "https://brixtondiscgolf.com/wp-content/uploads/2024/10/so_flagship_tokyo.png",
      "https://brixtondiscgolf.com/wp-content/uploads/2024/10/so_flagship_rookieshowcase.png",
      "https://brixtondiscgolf.com/wp-content/uploads/2024/10/so_flagship_rememberthename.png",
      "https://brixtondiscgolf.com/wp-content/uploads/2024/10/so_flagship_inscripted.png",
      "https://brixtondiscgolf.com/wp-content/uploads/2024/10/so_flagship_brixtonelite.png",
      "https://brixtondiscgolf.com/wp-content/uploads/2024/10/so_flagship_centerpiece.png",
      "https://brixtondiscgolf.com/wp-content/uploads/2024/10/so_flagship_collexions.png",
      "https://brixtondiscgolf.com/wp-content/uploads/2024/10/so_flagship_legacyseries.png"
    ],
    notes: [
      "Brixton describes this as their largest and most ambitious set as of release.",
      "Released a year after the calendar year on the box (2023 set, 2024 release).",
      "Print runs in source images are given as 'X TOTAL PRINTS' or '/X' depending on subset; normalized below.",
      "Silo subset: source shows only 12 subjects but the numbering reaches 27 — gaps in the numbering, reproduced as-shown.",
      "Inscripted is the precursor naming for what becomes 'Unscripted' in 2025."
    ],
    subsets: [
      { name: "Base",                subjectsCount: 142, baseRun: "/2200",
        parallels: [
          { name: "Brixton",     run: "/430" },
          { name: "DGPT",        run: "/175" },
          { name: "Wonderbread", run: "/100" },
          { name: "Throw Joes",  run: "/50"  },
          { name: "Disco",       run: "/25"  }
        ],
        notes: "/2200 is total prints (sum of base + parallels). Top-loader: standard 35pt; One-touch: 35pt." },
      { name: "Roots",               subjectsCount: 30,  baseRun: "/1000",
        parallels: [ { name: "Roots Gold", run: "/50" } ], notes: null },
      { name: "Silo",                subjectsCount: 12,  baseRun: "/1000",
        parallels: [],
        notes: "12 subjects with non-contiguous numbering (positions 1-3, 9-11, 17-19, 25-27). Pattern reproduced as-shown." },
      { name: "Tokyo",               subjectsCount: 30,  baseRun: "/250",
        parallels: [ { name: "Tokyo Midnight", run: "/25" } ],
        notes: "Top-loader: 59pt (larger card stock). One-touch: 35pt." },
      { name: "Rookie Showcase",     subjectsCount: 28,  baseRun: "/500",
        parallels: [
          { name: "Signature",      run: "/200" },
          { name: "Signature Gold", run: "/25"  }
        ], notes: null },
      { name: "Remember the Name",   subjectsCount: 22,  baseRun: "/500",
        parallels: [
          { name: "Signature",      run: "/200" },
          { name: "Signature Gold", run: "/25"  }
        ], notes: null },
      { name: "Inscripted",          subjectsCount: 50,  baseRun: "/50",
        parallels: [ { name: "Gold", run: "/10" } ],
        notes: "Auto subset; becomes 'Unscripted' in 2025." },
      { name: "Brixton Elite",       subjectsCount: 24,  baseRun: "/30",
        parallels: [ { name: "Gold", run: "/10" } ], notes: null },
      { name: "Centerpiece - Fabric", subjectsCount: 24, baseRun: "/100",
        parallels: [],
        notes: "Top-loader: 79pt; One-touch: 75pt." },
      { name: "Centerpiece - Plastic", subjectsCount: 24, baseRun: "/20",
        parallels: [],
        notes: "Top-loader: 138pt; One-touch: 130pt." },
      { name: "Collexions - Fabric", subjectsCount: 8,   baseRun: "/25",
        parallels: [],
        notes: "Pair cards. Top-loader: 79pt; One-touch: 75pt." },
      { name: "Collexions - Plastic", subjectsCount: 8,  baseRun: "/10",
        parallels: [],
        notes: "Pair cards. Top-loader: 138pt; One-touch: 130pt." },
      { name: "Legacy Series - Legacy", subjectsCount: 10, baseRun: "/300",
        parallels: [ { name: "Legacy Gold", run: "/25" } ],
        notes: "Milestone cards from Paul McBeth's career (2008 PDGA Rookie of the Year through 2022 Sixth World Championship)." },
      { name: "Legacy Series - Focus", subjectsCount: 5,  baseRun: "/500",
        parallels: [ { name: "Focus Gold", run: "/25" } ],
        notes: "5 Paul McBeth cards (all subjects are Paul McBeth)." },
      { name: "Legacy Series - Centerpiece Fabric", subjectsCount: 1, baseRun: "/100",
        parallels: [],
        notes: "Single Paul McBeth fabric centerpiece card." },
      { name: "Legacy Series - Centerpiece Plastic", subjectsCount: 1, baseRun: "/20",
        parallels: [],
        notes: "Single Paul McBeth plastic centerpiece card." },
      { name: "Legacy Series - Decade of Dominance", subjectsCount: null, baseRun: "/10",
        parallels: [ { name: "Gold", run: "/1" } ],
        notes: "Subject count not stated on setography; presumed single Paul McBeth card." }
    ],
    dataStatus: "complete",
    fullDataFile: null
  },

  // -------------------------------------------------------------------------
  // 2025 — Brixton DGPT (the set we have full data for)
  // -------------------------------------------------------------------------
  {
    id: "2025-brixton-dgpt",
    name: "2025 Brixton DGPT",
    year: 2025,
    releaseDate: "unknown",
    preSaleDate: null,
    url: "https://brixtondiscgolf.com/setography/2025-brixtondgpt-setography/",
    productType: "Hobby box + XL Pack",
    msrp: null,
    packsPerBox: null,
    cardsPerPack: null,
    totalCardsPerBox: null,
    totalBoxesProduced: null,
    totalCardsInPrint: null,
    playerCount: 194, // unique players we extracted across all subsets
    licensing: ["DGPT", "PDGA"],
    sourceImageUrls: [
      "https://brixtondiscgolf.com/wp-content/uploads/2026/05/FLAGSHIP25_checklist_base.png",
      "https://brixtondiscgolf.com/wp-content/uploads/2026/05/FLAGSHIP25_checklist_miamiandRANKFILE_V2.png",
      "https://brixtondiscgolf.com/wp-content/uploads/2026/05/FLAGSHIP25_checklist_SILOVILLAINSWISHYOUWEREHERE_V2.png",
      "https://brixtondiscgolf.com/wp-content/uploads/2026/05/FLAGSHIP25_checklist_DGPTALLSTARS.png",
      "https://brixtondiscgolf.com/wp-content/uploads/2026/05/FLAGSHIP25_checklist_centerpiece_FABRIC.png",
      "https://brixtondiscgolf.com/wp-content/uploads/2026/05/FLAGSHIP25_checklist_centerpiece_PLASTIC.png",
      "https://brixtondiscgolf.com/wp-content/uploads/2026/05/FLAGSHIP25_checklist_collexions_FABRIC.png",
      "https://brixtondiscgolf.com/wp-content/uploads/2026/05/FLAGSHIP25_checklist_collexions_PLASTIC.png",
      "https://brixtondiscgolf.com/wp-content/uploads/2026/05/FLAGSHIP25_checklist_dgptsignature_V2.png",
      "https://brixtondiscgolf.com/wp-content/uploads/2026/05/FLAGSHIP25_checklist_OTHERAUTOS.png",
      "https://brixtondiscgolf.com/wp-content/uploads/2026/05/FLAGSHIP25_checklist_xlauto.png",
      "https://brixtondiscgolf.com/wp-content/uploads/2026/05/FLAGSHIP25_checklist_extraAutos.png",
      "https://brixtondiscgolf.com/wp-content/uploads/2026/05/FLAGSHIP25_checklist_unscripted2.png",
      "https://brixtondiscgolf.com/wp-content/uploads/2026/05/2025brixtondgpt_hobbyodds2.png",
      "https://brixtondiscgolf.com/wp-content/uploads/2026/05/2025brixtondgpt_xlodds_2.png"
    ],
    notes: [
      "Base set source list had 191 numbered slots; only 188 actual cards exist " +
        "(Katarina Bjorkas, Jordan Lynds, and Morgan Lynds were not produced).",
      "Multiple setography numbering errors corrected against the actual cards: " +
        "Bo/Bohdan (#21-22), Caleb/Cale (#26-27), Daniel D/P/Dani K (#46-48), " +
        "Nathaniel/Nathan (#138-139), Zach Nash/Melton (#187-188).",
      "Multiple spelling errors normalized: Kevin Fodder→Fodrey, Gannor→Gannon Buhr, " +
        "Kona Montomgery→Montgomery, Case→Casey White, Natlie→Natalie Ryan, " +
        "Zachary→Zach Nash, Dan→Daniel Pfaff, Cal→Calvin Lonnquist, " +
        "Chris→Christopher Robbins, Maria Livamagi→Liivamagi, " +
        "Nestori Tukhanen→Tuhkanen.",
      "Centerpiece Plastic source list has a duplicate #56 (Eveliina Salonen and Ezra Aderhold).",
      "Unscripted: 106 subjects, each a 1-of-1 in three different versions. Three " +
        "subjects didn't complete any (Aaron Gossage, Anthony Barela, Jennifer Allen) " +
        "and three completed only 2 of 3 (Chandler Kramer, Lisa Fajkus, Paul Oman).",
      "XL parallel (Base /55) is only available in XL Packs, not hobby boxes."
    ],
    // Subset summary — full subject lists live in data.js as window.SUBSETS.
    subsets: [
      { name: "Base",                       subjectsCount: 188, baseRun: "/1585",
        parallels: [
          { name: "Brixton", run: "/195" },
          { name: "DGPT",    run: "/120" },
          { name: "Jomez",   run: "/75"  },
          { name: "Disco",   run: "/50"  },
          { name: "Elite",   run: "/25"  },
          { name: "XL",      run: "/55"  }, // XL Pack only
          { name: "Major",   run: "/10"  }
        ], notes: "XL parallel is XL-Pack-exclusive." },
      { name: "Miami",                      subjectsCount: 46,  baseRun: "/250",
        parallels: [
          { name: "Midnight",     run: "/25" },
          { name: "Base Lux",     run: "/10" },
          { name: "Midnight Lux", run: "/5"  }
        ], notes: null },
      { name: "Rank & File",                subjectsCount: 35,  baseRun: "/400",
        parallels: [ { name: "Shimmer", run: "/50" } ], notes: null },
      { name: "Silo",                       subjectsCount: 24,  baseRun: "/400",
        parallels: [ { name: "Shimmer", run: "/50" } ], notes: null },
      { name: "Villains",                   subjectsCount: 20,  baseRun: "/250",
        parallels: [
          { name: "Gold",     run: "/25" },
          { name: "Lux",      run: "/10" },
          { name: "Gold Lux", run: "/5"  }
        ], notes: null },
      { name: "Wish You Were Here",         subjectsCount: 50,  baseRun: "/400",
        parallels: [ { name: "Cosmic", run: "/50" } ], notes: null },
      { name: "DGPT All-Stars",             subjectsCount: 8,   baseRun: "/500",
        parallels: [ { name: "Shimmer", run: "/50" } ],
        notes: "Each card features a trio. #1-4 FPO, #5-8 MPO." },
      { name: "Centerpiece - Fabric",       subjectsCount: 142, baseRun: "/20",
        parallels: [ { name: "Gold", run: "/5" } ], notes: null },
      { name: "Centerpiece - Plastic",      subjectsCount: 137, baseRun: "/20",
        parallels: [ { name: "Gold", run: "/5" } ],
        notes: "Source list has a duplicate #56." },
      { name: "Collexions - Fabric",        subjectsCount: 25,  baseRun: "/15",
        parallels: [ { name: "Gold", run: "/5" } ],
        notes: "Each card features a pair." },
      { name: "Collexions - Plastic",       subjectsCount: 25,  baseRun: "/15",
        parallels: [ { name: "Gold", run: "/5" } ],
        notes: "Each card features a pair." },
      { name: "DGPT Signature Series",      subjectsCount: 109, baseRun: "/60",
        parallels: [ { name: "Gold", run: "/10" } ], notes: null },
      { name: "Rookie Showcase",            subjectsCount: 38,  baseRun: "/200",
        parallels: [ { name: "Gold", run: "/25" } ], notes: null },
      { name: "Remember the Name",          subjectsCount: 17,  baseRun: "/200",
        parallels: [ { name: "Gold", run: "/25" } ], notes: null },
      { name: "Brixton Elite",              subjectsCount: 24,  baseRun: "/50",
        parallels: [ { name: "Gold", run: "/10" } ], notes: null },
      { name: "Collabs",                    subjectsCount: 23,  baseRun: "/25",
        parallels: [ { name: "Gold", run: "/10" } ],
        notes: "Each card features a pair." },
      { name: "Champ Certified Collabs",    subjectsCount: 12,  baseRun: "/12",
        parallels: [], notes: "Base only — no parallels." },
      { name: "Rookie Collabs",             subjectsCount: 10,  baseRun: "/25",
        parallels: [ { name: "Gold", run: "/5" } ],
        notes: "Each card features a pair." },
      { name: "Specialty",                  subjectsCount: 2,   baseRun: "/10",
        parallels: [ { name: "One of One", run: "/1" } ],
        notes: "Themed cards: 'Ohnstoppable' (Ohn Scoggins) and 'Arrival' (no named player)." },
      { name: "XL Auto",                    subjectsCount: 97,  baseRun: "/20",
        parallels: [ { name: "Gold", run: "/5" } ], notes: null },
      { name: "Unscripted",                 subjectsCount: 106, baseRun: null,
        parallels: [
          { name: "V1", run: "/1" },
          { name: "V2", run: "/1" },
          { name: "V3", run: "/1" }
        ],
        notes: "1-of-1 across 3 different versions per player. No 'base' card." }
    ],
    dataStatus: "complete",
    fullDataFile: "data.js" // window.SUBSETS contains the full subject lists
  },

  // -------------------------------------------------------------------------
  // 2025 — Tour Series, Parallel Universe
  // -------------------------------------------------------------------------
  {
    id: "2025-parallel-universe",
    name: "2025 Tour Series – Parallel Universe",
    year: 2025,
    releaseDate: "2025-08-07",
    preSaleDate: "2025-07-29",
    url: "https://brixtondiscgolf.com/setography/2025paralleluniverse/",
    productType: "Tour series box set",
    msrp: 179.99,
    packsPerBox: 20,
    cardsPerPack: 10,
    totalCardsPerBox: 200,
    totalBoxesProduced: null,
    totalCardsInPrint: null,
    playerCount: 184,
    licensing: ["DGPT", "PDGA"],
    sourceImageUrls: [
      "https://brixtondiscgolf.com/wp-content/uploads/2025/11/25tourSeries_parallelUniverse_checklist.png"
    ],
    notes: [
      "Brixton-confirmed 17 parallels — the densest parallel structure in any Brixton set to date.",
      "Single 'Base' subset; no sub-subsets. Every card is one player; every parallel applies to every card.",
      "/1380 is total prints across the base card (sum of all 17 parallel print runs)."
    ],
    subsets: [
      {
        name: "Base",
        subjectsCount: 184,
        baseRun: "/1380",
        parallels: [
          { name: "Red",             run: "/135" },
          { name: "Blue",            run: "/110" },
          { name: "Pink",            run: "/90"  },
          { name: "Black",           run: "/60"  },
          { name: "Cow",             run: "/55"  },
          { name: "Snake",           run: "/50"  },
          { name: "Zebra",           run: "/45"  },
          { name: "Giraffe",         run: "/40"  },
          { name: "Shattered Glass", run: "/30"  },
          { name: "Knitted",         run: "/20"  },
          { name: "Laser Eyes",      run: "/15"  },
          { name: "En Fuego",        run: "/10"  },
          { name: "Shimmer",         run: "/5"   },
          { name: "Lux",             run: "/4"   },
          { name: "Blox",            run: "/3"   },
          { name: "Magma",           run: "/2"   },
          { name: "Tour De Force",   run: "/1"   }
        ],
        notes: null
      }
    ],
    dataStatus: "complete",
    fullDataFile: null
  },

  // -------------------------------------------------------------------------
  // 2025 — Titanium Box Set
  // -------------------------------------------------------------------------
  {
    id: "2025-titanium",
    name: "2025 Titanium Box Set",
    year: 2025,
    releaseDate: "2025-08-15",
    preSaleDate: null,
    url: "https://brixtondiscgolf.com/setography/2025titanium/",
    productType: "Premium box set",
    msrp: null,
    packsPerBox: null,
    cardsPerPack: null,
    totalCardsPerBox: null,
    totalBoxesProduced: null,
    totalCardsInPrint: null,
    playerCount: null,
    licensing: ["DGPT", "PDGA"],
    sourceImageUrls: [
      "https://brixtondiscgolf.com/wp-content/uploads/2025/11/25TI_checklist_base_TITANIUMBASE.png",
      "https://brixtondiscgolf.com/wp-content/uploads/2025/11/25TI_checklist_base_TIGOLDENERA.png",
      "https://brixtondiscgolf.com/wp-content/uploads/2025/11/25TI_checklist_BASE_TIFLAGSHIP.png",
      "https://brixtondiscgolf.com/wp-content/uploads/2025/11/25TI_checklist_base_TIdiscards.png",
      "https://brixtondiscgolf.com/wp-content/uploads/2025/11/25TI_checklist_TRONIX.png",
      "https://brixtondiscgolf.com/wp-content/uploads/2025/11/25TI_checklist_tokyo-1.png",
      "https://brixtondiscgolf.com/wp-content/uploads/2025/11/25TI_checklist_SMOKE.png",
      "https://brixtondiscgolf.com/wp-content/uploads/2025/11/25TI_checklist_pop.png",
      "https://brixtondiscgolf.com/wp-content/uploads/2025/11/25TI_checklist_scoutingReport.png",
      "https://brixtondiscgolf.com/wp-content/uploads/2025/11/25TI_checklist_doubleExposure.png",
      "https://brixtondiscgolf.com/wp-content/uploads/2025/11/25TI_checklist_supsig.png",
      "https://brixtondiscgolf.com/wp-content/uploads/2026/01/25TI_checklist_STUDIOSIGNATURE_v2.png",
      "https://brixtondiscgolf.com/wp-content/uploads/2026/01/25TI_checklist_inscriptedANDtimeless_v2.png",
      "https://brixtondiscgolf.com/wp-content/uploads/2026/01/25TI_checklist_reflexions_iconix_triplecrown_xtime_v2.png"
    ],
    notes: [
      "Brixton positions this as their top-tier / premium product with limited prints.",
      "Many subsets share the same 54-subject lineup (the four 'Base'-style subsets: Titanium Base, TI Golden Era, TI Flagship, TI Discards each have 54 subjects 1-54, mostly the same player list).",
      "TRONIX/Tokyo/Smoke/POP!/Scouting Report/Double Exposure all share a 55-subject lineup (#1-55, adding Zach Melton at #55 over the base-style 54).",
      "Subsets like Reflexions, Iconix, Triple Crown, X-Time, and Holy Shot share one image file at the bottom of the setography page.",
      "TI Holy Shot is a single James Conrad card (commemorative)."
    ],
    subsets: [
      { name: "Titanium Base",   subjectsCount: 54, baseRun: "/50",
        parallels: [
          { name: "Brushed",         run: "/30" },
          { name: "Lux",             run: "/25" },
          { name: "Blox",            run: "/15" },
          { name: "Ice",             run: "/10" },
          { name: "Magma",           run: "/5"  },
          { name: "Molten Titanium", run: "/1"  }
        ], notes: null },
      { name: "TI Golden Era",   subjectsCount: 54, baseRun: "/50",
        parallels: [
          { name: "Red",          run: "/40" },
          { name: "Blue",         run: "/30" },
          { name: "Black",        run: "/25" },
          { name: "Basketcase",   run: "/15" },
          { name: "Bayside",      run: "/10" },
          { name: "Silver Check", run: "/5"  },
          { name: "Gold Check",   run: "/3"  },
          { name: "Gold",         run: "/1"  }
        ], notes: "Parallel palette mirrors the 2022 Golden Era set." },
      { name: "TI Flagship",     subjectsCount: 54, baseRun: "/50",
        parallels: [ { name: "Disco", run: "/5" } ], notes: null },
      { name: "TI Discards",     subjectsCount: 54, baseRun: "/50",
        parallels: [], notes: "Base only — no parallels listed." },
      { name: "TRONIX",          subjectsCount: 55, baseRun: "/20",
        parallels: [ { name: "Tronix Lux", run: "/5" } ], notes: null },
      { name: "Tokyo",           subjectsCount: 55, baseRun: "/10",
        parallels: [ { name: "Tokyo Matrix", run: "/1" } ], notes: null },
      { name: "Smoke",           subjectsCount: 55, baseRun: "/10",
        parallels: [ { name: "Smoke Lux", run: "/1" } ], notes: null },
      { name: "POP!",            subjectsCount: 55, baseRun: "/20",
        parallels: [ { name: "POP! Lux", run: "/5" } ], notes: null },
      { name: "Scouting Report", subjectsCount: 55, baseRun: "/30",
        parallels: [ { name: "Scouting Report Coffee Stain", run: "/5" } ], notes: null },
      { name: "Double Exposure", subjectsCount: 55, baseRun: "/30",
        parallels: [ { name: "Double Exposure Lux", run: "/5" } ], notes: null },
      { name: "TI Supreme Signature", subjectsCount: 74, baseRun: "/50",
        parallels: [
          { name: "Black",      run: "/10" },
          { name: "Blox",       run: "/5"  },
          { name: "Blox Black", run: "/1"  }
        ], notes: null },
      { name: "TI Studio Signature", subjectsCount: 81, baseRun: "/25",
        parallels: [ { name: "Titanium Lux", run: "/5" } ],
        notes: "Largest subject list in the set." },
      { name: "TI Inscripted",   subjectsCount: 37, baseRun: "/25",
        parallels: [ { name: "Lux", run: "/5" } ], notes: null },
      { name: "TI Timeless",     subjectsCount: 30, baseRun: "/25",
        parallels: [ { name: "Lux", run: "/5" } ], notes: null },
      { name: "TI Reflexions",   subjectsCount: 12, baseRun: "/10",
        parallels: [],
        notes: "Pair cards (no parallel listed)." },
      { name: "TI Iconix",       subjectsCount: 5,  baseRun: "/5",
        parallels: [],
        notes: "Multi-player combo cards (groups of 4-5 names per card)." },
      { name: "TI Triple Crown", subjectsCount: 10, baseRun: "/10",
        parallels: [ { name: "Lux", run: "/5" } ],
        notes: "Trio cards." },
      { name: "TI X-Time",       subjectsCount: 12, baseRun: "/5",
        parallels: [],
        notes: "Base only — no parallels listed." },
      { name: "TI Holy Shot",    subjectsCount: 1,  baseRun: "/5",
        parallels: [],
        notes: "Single commemorative card: James Conrad." }
    ],
    dataStatus: "complete",
    fullDataFile: null
  },

  // -------------------------------------------------------------------------
  // 2026 — DGPT Slabs
  // -------------------------------------------------------------------------
  {
    id: "2026-dgpt-slabs",
    name: "2026 DGPT Slabs",
    year: 2026,
    releaseDate: "unknown",
    preSaleDate: null,
    url: "https://brixtondiscgolf.com/setography/2026_slabs_checklist/",
    productType: "Slab autograph product",
    msrp: null,
    packsPerBox: null,
    cardsPerPack: null,
    totalCardsPerBox: null,
    totalBoxesProduced: null,
    totalCardsInPrint: null,
    playerCount: 40,
    licensing: ["DGPT", "PDGA"],
    sourceImageUrls: [
      // Pages 01-25 of the slab ledger PDF (page 12 doesn't exist on the site)
      "https://brixtondiscgolf.com/wp-content/uploads/2026/04/slabs_nonexclusive_toberesized_Page_01-scaled.png",
      "https://brixtondiscgolf.com/wp-content/uploads/2026/04/slabs_nonexclusive_toberesized_Page_02-scaled.png",
      "https://brixtondiscgolf.com/wp-content/uploads/2026/04/slabs_nonexclusive_toberesized_Page_03-scaled.png"
      // ... 21 more pages truncated for readability; see sets/2026_slabs/ for full set
    ],
    notes: [
      "Brixton describes this as a 'first of its kind' product: every pack contains one guaranteed autograph card encased in a custom Brixton DGPT slab.",
      "The setography PAGE itself lists 40 named players with two parallels each: Slab City /25 and 100% Slab Certified /50. That's the Slabs-EXCLUSIVE portion = 80 cards.",
      "The setography ALSO links a 71-page DOWNLOADABLE PDF (https://brixtondiscgolf.com/wp-content/uploads/2026/04/DGPT_slabs_checklist.pdf) — page 1 is the Exclusive checklist (40 players), pages 2-71 are the 'NON-EXCLUSIVE CHECKLIST' ledger of cards held back from prior Brixton products to be slabbed. The website displays only 24 of those pages as images; the downloadable PDF has all 71 pages.",
      "Per user direction, treat ledger entries as additional Slabs cards; do NOT add them to their original products' counts. The original prior-set counts (2022 Brixton Discards 41 base, 2024 Champions Series 41 base, 2025 Titanium subsets, etc.) remain unchanged in this DB.",
      "VERIFIED count: the non-exclusive ledger has 1,931 rows total. With 80 exclusive cards, the Slabs product covers 2,011 total card variants.",
      "Local copies: sets/2026_slabs/DGPT_slabs_checklist.pdf (71-page source PDF), sources/slabs_pdf_text.txt (extracted text)."
    ],
    subsets: [
      {
        name: "Base (Slabs Exclusive)",
        subjectsCount: 40,
        baseRun: "/25",
        parallels: [
          { name: "100% Slab Certified", run: "/50" }
        ],
        notes: "Setography page table + PDF page 1 ('EXCLUSIVE CARD CHECKLIST'): 40 players × Slab City /25 + 100% Slab Certified /50 = 80 slabs-exclusive cards. ('Slab City' is Brixton's name for the base /25 card.)"
      },
      {
        name: "Non-Exclusive Ledger (held back from prior products)",
        subjectsCount: 1931,
        baseRun: null,
        parallels: [],
        notes: "1,931 cards held back from prior Brixton products, broken down: " +
          "2025 Brixton Titanium = 1,584 cards (Supreme Signature 1,034, Studio Signature 192, Inscripted 74, Timeless 65, Reflexions 24, X-Time 22, Triple Crown 15, Iconix 4, plus untagged 149); " +
          "2022 Brixton Discards = 119 cards (per-player parallel variants of the 41-base set); " +
          "2025 Brixton Tour Series = 106 cards (The Grind subset + color parallels); " +
          "2022 Brixton Tour Series = 68 cards; " +
          "2024 Brixton Champions Series = 54 cards (Austin, chess.com, Elite Sweep, Texas State, USWDGC, WACO event subsets). " +
          "Full per-row data in sources/slabs_pdf_text.txt; structure is Year | Product | Subset | Parallel | Numbered? | Player(s)."
      }
    ],
    relatedProducts: [
      // Products referenced in the slab ledger that don't appear on Brixton's setography index.
      // These are now also captured as standalone DB entries below (sourced from the Nov 2024
      // Master CHECKLIST xlsx in /sources/, since Brixton hasn't published setographies for them).
      {
        name: "2023 Brixton Discards",
        notes: "Now catalogued separately as id=2023-brixton-discards (41 cards per Master CHECKLIST)."
      },
      {
        name: "2024 Brixton Champions Series",
        notes: "Now catalogued separately as id=2024-brixton-champions-series (41 cards per Master CHECKLIST; multiple subsets including Austin, chess.com, Elite Sweep, Texas State, USWDGC, WACO)."
      }
    ],
    dataStatus: "complete",
    fullDataFile: null
  },

  // -------------------------------------------------------------------------
  // Additional Brixton sets discovered via the Nov 2024 Master CHECKLIST xlsx
  // -------------------------------------------------------------------------
  // These products do not have public setography pages on brixtondiscgolf.com
  // (or at least none we've found). Full subject lists for them live in
  // /sources/master_cards_by_set.csv (extracted from the user-provided xlsx).
  // Entries here are catalog-level only; do not duplicate the subject lists.

  {
    id: "2022-brixton-disc-golf",
    name: "2022 Brixton Disc Golf",
    year: 2022,
    releaseDate: "unknown",
    preSaleDate: null,
    url: null, // No public setography page
    productType: "Box set",
    msrp: null,
    packsPerBox: null,
    cardsPerPack: null,
    totalCardsPerBox: null,
    totalBoxesProduced: null,
    totalCardsInPrint: null,
    playerCount: 24, // 24 subjects in base subset per Master CHECKLIST
    licensing: ["PDGA"], // Pre-dates Brixton's DGPT license; assumed PDGA-only
    sourceImageUrls: [],
    notes: [
      "Discovered via the Nov 2024 Master CHECKLIST xlsx (DISC GOLF CARD MASTER CHECKLIST - Version 11-12-24.xlsx).",
      "Distinct from 2022 Brixton Golden Era and 2022 Brixton Tour Series (also from 2022).",
      "Subset names (Fabrix, Plastix, Smoke, Studio Signatures, Holy Shot, Triple Crown, Dual Crown, etc.) mirror the 2025 Titanium product — possibly a precursor / pilot release.",
      "Full subject lists in /sources/master_cards_by_set.csv (filter year=2022, set_name like 'Brixton Disc Golf%')."
    ],
    subsets: [
      { name: "Brixton Disc Golf",                          subjectsCount: 24, baseRun: null, parallels: [], notes: "Base 24 subjects." },
      { name: "Brixton Disc Golf Fabrix",                   subjectsCount: 22, baseRun: null, parallels: [], notes: null },
      { name: "Brixton Disc Golf Plastix",                  subjectsCount: 20, baseRun: null, parallels: [], notes: null },
      { name: "Brixton Disc Golf Smoke",                    subjectsCount: 24, baseRun: null, parallels: [], notes: null },
      { name: "Brixton Disc Golf Studio Signatures",        subjectsCount: 23, baseRun: null, parallels: [], notes: null },
      { name: "Brixton Disc Golf Triple Crown Autographs Gold",   subjectsCount: 8, baseRun: null, parallels: [], notes: "Trio cards." },
      { name: "Brixton Disc Golf Triple Crown Autographs Silver", subjectsCount: 8, baseRun: null, parallels: [], notes: "Trio cards." },
      { name: "Brixton Disc Golf Dual Crown Gold",          subjectsCount: 8, baseRun: null, parallels: [], notes: "Pair cards." },
      { name: "Brixton Disc Golf Dual Crown Silver",        subjectsCount: 8, baseRun: null, parallels: [], notes: "Pair cards." },
      { name: "Brixton Disc Golf 5x Autographs Gold",       subjectsCount: 2, baseRun: null, parallels: [], notes: "5-player cards." },
      { name: "Brixton Disc Golf 5x Autographs Silver",     subjectsCount: 2, baseRun: null, parallels: [], notes: "5-player cards." },
      { name: "Brixton Disc Golf 5x Dual Autographs Gold",  subjectsCount: 1, baseRun: null, parallels: [], notes: null },
      { name: "Brixton Disc Golf 5x Dual Autographs Silver", subjectsCount: 1, baseRun: null, parallels: [], notes: null },
      { name: "Brixton Disc Golf Holy Shot Gold",           subjectsCount: 1, baseRun: null, parallels: [], notes: null },
      { name: "Brixton Disc Golf Holy Shot Ruby",           subjectsCount: 1, baseRun: null, parallels: [], notes: null },
      { name: "Brixton Disc Golf Holy Shot Sapphire",       subjectsCount: 1, baseRun: null, parallels: [], notes: null }
    ],
    dataStatus: "partial",
    fullDataFile: "../sources/master_cards_by_set.csv"
  },

  {
    id: "2022-brixton-tour-series",
    name: "2022 Brixton Tour Series",
    year: 2022,
    releaseDate: "unknown",
    preSaleDate: null,
    url: null,
    productType: "Tour series",
    msrp: null,
    packsPerBox: null,
    cardsPerPack: null,
    totalCardsPerBox: null,
    totalBoxesProduced: null,
    totalCardsInPrint: null,
    playerCount: 128,
    licensing: ["PDGA"],
    sourceImageUrls: [],
    notes: [
      "Discovered via the Nov 2024 Master CHECKLIST xlsx.",
      "Different product from the 2025 Tour Series (Parallel Universe). 5-tier 'Level' parallel structure here vs. 17 parallels in 2025.",
      "Full subject lists in /sources/master_cards_by_set.csv."
    ],
    subsets: [
      {
        name: "Brixton Tour Series",
        subjectsCount: 128,
        baseRun: null,
        parallels: [
          { name: "Level 1", run: null },
          { name: "Level 2", run: null },
          { name: "Level 3", run: null },
          { name: "Gold",    run: null }
        ],
        notes: "Base 128 subjects; each of 4 parallels has 127 subjects (one base card is a checklist/header, presumably)."
      }
    ],
    dataStatus: "partial",
    fullDataFile: "../sources/master_cards_by_set.csv"
  },

  {
    id: "2023-brixton-discards",
    name: "2023 Brixton Discards",
    year: 2023,
    releaseDate: "unknown",
    preSaleDate: null,
    url: null,
    productType: "Autograph card series",
    msrp: null,
    packsPerBox: null,
    cardsPerPack: null,
    totalCardsPerBox: null,
    totalBoxesProduced: null,
    totalCardsInPrint: null,
    playerCount: 41,
    licensing: ["PDGA"],
    sourceImageUrls: [],
    notes: [
      "Discovered via the Nov 2024 Master CHECKLIST xlsx.",
      "Referenced extensively in the 2026 DGPT Slabs ledger as a source of slab-certified cards.",
      "Note: Master CHECKLIST puts the year as 2023; the Slabs ledger sometimes references the same player/product as '2022 Brixton Discards' — likely the same product with ambiguous calendar-year attribution."
    ],
    subsets: [
      { name: "Brixton Discards", subjectsCount: 41, baseRun: null, parallels: [], notes: "Single-tier base set per CHECKLIST." }
    ],
    dataStatus: "partial",
    fullDataFile: "../sources/master_cards_by_set.csv"
  },

  {
    id: "2024-brixton-champions-series",
    name: "2024 Brixton Champions Series",
    year: 2024,
    releaseDate: "unknown",
    preSaleDate: null,
    url: null,
    productType: "Event commemorative series",
    msrp: null,
    packsPerBox: null,
    cardsPerPack: null,
    totalCardsPerBox: null,
    totalBoxesProduced: null,
    totalCardsInPrint: null,
    playerCount: 41,
    licensing: ["DGPT", "PDGA"],
    sourceImageUrls: [],
    notes: [
      "Discovered via the Nov 2024 Master CHECKLIST xlsx.",
      "Slabs ledger references multiple sub-subsets tied to specific events: Austin, chess.com, Elite Sweep, Texas State, USWDGC, WACO. Master CHECKLIST shows them aggregated as one 41-card series.",
      "Featured players include Ohn Scoggins, Eveliina Salonen, Gannon Buhr, Anniken Steen, Missy Gannon, Kristin Tattar, Niklas Anttila."
    ],
    subsets: [
      { name: "Brixton Champions Series", subjectsCount: 41, baseRun: null, parallels: [], notes: "Combined ledger of event-specific Champions Series cards." }
    ],
    dataStatus: "partial",
    fullDataFile: "../sources/master_cards_by_set.csv"
  },

  {
    id: "2024-brixton-tour-series",
    name: "2024 Brixton Tour Series",
    year: 2024,
    releaseDate: "unknown",
    preSaleDate: null,
    url: null,
    productType: "Tour series",
    msrp: null,
    packsPerBox: null,
    cardsPerPack: null,
    totalCardsPerBox: null,
    totalBoxesProduced: null,
    totalCardsInPrint: null,
    playerCount: 135,
    licensing: ["DGPT", "PDGA"],
    sourceImageUrls: [],
    notes: [
      "Discovered via the Nov 2024 Master CHECKLIST xlsx.",
      "Per CHECKLIST, base subset has 135 subjects with no parallel-tier breakouts (unlike the 2022 and 2025 Tour Series).",
      "Likely a mid-cycle DGPT product preceding the 2025 Parallel Universe Tour Series release."
    ],
    subsets: [
      { name: "Brixton Tour Series", subjectsCount: 135, baseRun: null, parallels: [], notes: "Single tier per CHECKLIST." }
    ],
    dataStatus: "partial",
    fullDataFile: "../sources/master_cards_by_set.csv"
  }

];

// -------------------------------------------------------------------------
// Convenience indexes
// -------------------------------------------------------------------------
window.BRIXTON_SETS_BY_ID   = Object.fromEntries(window.BRIXTON_SETS.map(s => [s.id, s]));
window.BRIXTON_SETS_BY_YEAR = window.BRIXTON_SETS.reduce((acc, s) => {
  (acc[s.year] = acc[s.year] || []).push(s);
  return acc;
}, {});
