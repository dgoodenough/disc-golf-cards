// External Parallel Mappings
// ===========================
// The master CHECKLIST xlsx encodes parallel variants as separate "set names"
// (e.g. "Disc Golf Pro Tour Silver" is a parallel of "Disc Golf Pro Tour" but
// shows up as its own set name in the source data). This file maps those
// parallel set names back to their base, so master_cards.csv can mark
// is_parallel = TRUE and surface the parallel name correctly.
//
// Schema:
//   window.EXTERNAL_PARALLELS = {
//     "<year>|<exact set_name string>": {
//       base: "<base set name>",
//       parallel: "<short parallel label>"
//     },
//     ...
//   }
//
// Anything NOT in this map keeps is_parallel = "" (unknown) in master rows,
// same as before. The Brixton rows (sourced from brixton_cards.csv) already
// have their own parallel structure and are unaffected.
//
// Confirmed by user:
//   • DGPT base + Silver / Rainbow / DGPT Shield variants ARE parallels
//   • DGPT Signature Series Gold, Hero Series Signed Variant, Relic 1-of-1 ARE
//     parallels of their respective subsets
//   • DGPT "Ghost" rows are NOT parallels — they're addendum cards (own set)

window.EXTERNAL_PARALLELS = {

  // -----------------------------------------------------------------------
  // 2024 Disc Golf Pro Tour — base + 7 visual parallels
  // -----------------------------------------------------------------------
  "2024|Disc Golf Pro Tour Silver":                 { base: "Disc Golf Pro Tour", parallel: "Silver" },
  "2024|Disc Golf Pro Tour Rainbow Sand":           { base: "Disc Golf Pro Tour", parallel: "Rainbow Sand" },
  "2024|Disc Golf Pro Tour Rainbow Foil":           { base: "Disc Golf Pro Tour", parallel: "Rainbow Foil" },
  "2024|Disc Golf Pro Tour DGPT Shield Gold":       { base: "Disc Golf Pro Tour", parallel: "DGPT Shield Gold" },
  "2024|Disc Golf Pro Tour DGPT Shield Money":      { base: "Disc Golf Pro Tour", parallel: "DGPT Shield Money" },
  "2024|Disc Golf Pro Tour DGPT Shield Lava Lamp":  { base: "Disc Golf Pro Tour", parallel: "DGPT Shield Lava Lamp" },
  "2024|Disc Golf Pro Tour DGPT Shield Wonderbread":{ base: "Disc Golf Pro Tour", parallel: "DGPT Shield Wonderbread" },

  // -----------------------------------------------------------------------
  // 2024 DGPT subsets — Gold/Signed-Variant parallels
  // -----------------------------------------------------------------------
  "2024|Disc Golf Pro Tour Signature Series Gold":  { base: "Disc Golf Pro Tour Signature Series", parallel: "Gold" },
  "2024|Disc Golf Pro Tour Hero Series Signed Variant":
                                                    { base: "Disc Golf Pro Tour Hero Series",      parallel: "Signed Variant" },
  "2024|Disc Golf Pro Tour Relic One of One Series":{ base: "Disc Golf Pro Tour Relic Series",     parallel: "One of One" },

  // -----------------------------------------------------------------------
  // 2023 Disc Golf Pro Tour — Silver parallel
  // -----------------------------------------------------------------------
  "2023|Disc Golf Pro Tour Silver":                 { base: "Disc Golf Pro Tour", parallel: "Silver" }

};
