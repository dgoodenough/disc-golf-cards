// Per-card subject data for every Brixton set in brixton_sets_db.js
// EXCEPT 2025 Brixton DGPT (whose subjects live in data.js as window.SUBSETS).
//
// Schema:
//   window.ALL_SUBJECTS[setId][subsetName] = [
//     [subjectNumber, "Subject Name"], ...
//   ]
//
// Subject numbers preserve the numeric portion of the source's prefixed codes
// (so "CL5 Anthony Barela" becomes [5, "Anthony Barela"]). For sources that
// number a #1 differently (e.g. "B#001 Ed Headrick" with the rest as B2-B73),
// we use 1 for that first card.
//
// Pair / trio cards keep all names in one string with " / " separators
// (matching the source format), so they render as a single physical card.
//
// Notes on data quality (per-set discrepancies are captured in
// brixton_sets_db.js's `notes` arrays):
//   * 2022 Golden Era Base: source title says "74 SUBJECTS" but only 73 names
//     are visible in the image (numbered 1 + 2-73). Reproduced as-shown.
//   * 2022 Golden Era Reflexions: source labels its parallels block "RELIX -
//     PARALLELS" (typo). Reflexions' actual parallel is Gold /1.
//   * 2022 Golden Era Iconix has 19 multi-player combo cards at B82-B100.

window.ALL_SUBJECTS = {};

// =========================================================================
// 2022 — The Golden Era
// =========================================================================
window.ALL_SUBJECTS["2022-golden-era"] = {

  "Base": [
    [1,"Ed Headrick"],[2,"Aaron Gossage"],[3,"Adam Hammes"],[4,"Albert Tamm"],[5,"Andrew Presnell"],
    [6,"Anthony Barela"],[7,"Avery Jenkins"],[8,"Bradley Williams"],[9,"Brian Earhart"],[10,"Brian Schweberger"],
    [11,"Cale Leiviska"],[12,"Calvin Heimburg"],[13,"Cameron Todd"],[14,"Chris Clemons"],[15,"Chris Dickerson"],
    [16,"Christine Jennings"],[17,"Cole Redalen"],[18,"Corey Ellis"],[19,"David Feldberg"],[20,"David Wiggins, Jr."],
    [21,"Des Reading"],[22,"Drew Gibson"],[23,"Elaine King"],[24,"Ella Hansen"],[25,"Eric McCabe"],
    [26,"Eveliina Salonen"],[27,"Ezra Aderhold"],[28,"Gannon Buhr"],[29,"Garrett Gurthie"],[30,"Gregg Barsby"],
    [31,"Hailey King"],[32,"Holly Finley"],[33,"Holyn Handley"],[34,"Isaac Robinson"],[35,"James Conrad"],
    [36,"Jay Reading"],[37,"Jennifer Allen"],[38,"Jeremy Koling"],[39,"Jessica Weese"],[40,"Joel Freeman"],
    [41,"Juliana Korver"],[42,"Kat Mertsch"],[43,"Ken Climo"],[44,"Kevin Jones"],[45,"Kona Montgomery"],
    [46,"Kyle Klein"],[47,"Lisa Fajkus"],[48,"Luke Humphries"],[49,"Maria Oliva"],[50,"Mason Ford"],
    [51,"Matt Orum"],[52,"Missy Gannon"],[53,"Natalie Ryan"],[54,"Nate Doss"],[55,"Nate Sexton"],
    [56,"Nikko Locastro"],[57,"Niklas Anttila"],[58,"Ohn Scoggins"],[59,"Paige Pierce"],[60,"Paige Shue"],
    [61,"Paul Ulibarri"],[62,"Philo Brathwaite"],[63,"Rebecca Cox"],[64,"Ricky Wysocki"],[65,"Robert Burridge"],
    [66,"Sarah Hokom"],[67,"Scott Stokely"],[68,"Simon Lizotte"],[69,"Thomas Gilbert"],[70,"Valarie Jenkins"],
    [71,"Valerie Mandujano"],[72,"Will Schusterick"],[73,"Zoe Andyke"]
  ],

  "Classix": [
    [1,"Aaron Gossage"],[2,"Adam Hammes"],[3,"Albert Tamm"],[4,"Andrew Presnell"],[5,"Anthony Barela"],
    [6,"Avery Jenkins"],[7,"Bradley Williams"],[8,"Brian Earhart"],[9,"Brian Schweberger"],[10,"Cale Leiviska"],
    [11,"Calvin Heimburg"],[12,"Cameron Todd"],[13,"Chris Clemons"],[14,"Chris Dickerson"],[15,"Christine Jennings"],
    [16,"Cole Redalen"],[17,"Corey Ellis"],[18,"David Feldberg"],[19,"David Wiggins, Jr."],[20,"Des Reading"],
    [21,"Drew Gibson"],[22,"Elaine King"],[23,"Ella Hansen"],[24,"Eric McCabe"],[25,"Eveliina Salonen"],
    [26,"Ezra Aderhold"],[27,"Gannon Buhr"],[28,"Garrett Gurthie"],[29,"Gregg Barsby"],[30,"Hailey King"],
    [31,"Holly Finley"],[32,"Holyn Handley"],[33,"Isaac Robinson"],[34,"James Conrad"],[35,"Jay Reading"],
    [36,"Jennifer Allen"],[37,"Jeremy Koling"],[38,"Jessica Weese"],[39,"Joel Freeman"],[40,"Juliana Korver"],
    [41,"Kat Mertsch"],[42,"Ken Climo"],[43,"Kevin Jones"],[44,"Kona Montgomery"],[45,"Kyle Klein"],
    [46,"Lisa Fajkus"],[47,"Luke Humphries"],[48,"Maria Oliva"],[49,"Mason Ford"],[50,"Matt Orum"],
    [51,"Missy Gannon"],[52,"Natalie Ryan"],[53,"Nate Doss"],[54,"Nate Sexton"],[55,"Nikko Locastro"],
    [56,"Niklas Anttila"],[57,"Ohn Scoggins"],[58,"Paige Pierce"],[59,"Paige Shue"],[60,"Paul Ulibarri"],
    [61,"Philo Brathwaite"],[62,"Rebecca Cox"],[63,"Ricky Wysocki"],[64,"Robert Burridge"],[65,"Sarah Hokom"],
    [66,"Scott Stokely"],[67,"Simon Lizotte"],[68,"Thomas Gilbert"],[69,"Valarie Jenkins"],[70,"Valerie Mandujano"],
    [71,"Will Schusterick"],[72,"Zoe Andyke"]
  ],

  "Father of the Game": [
    [1,"Patent of Modern Day Frisbee"],
    [2,"Patent of Disc Golf Chain Basket"],
    [3,"Patent of Sliding Link Chain Basket"],
    [4,"First Disc Golf World Championship"],
    [5,"Founding of the PDGA"],
    [6,"Founding of DGA"]
  ],

  "Historix": [
    [1,"Anthony Barela"],[2,"Bradley Williams"],[3,"Chris Clemons"],[4,"Chris Dickerson"],[5,"David Feldberg"],
    [6,"David Wiggins, Jr."],[7,"Des Reading"],[8,"Ed Headrick"],[9,"Elaine King"],[10,"Gannon Buhr"],
    [11,"Garrett Gurthie"],[12,"Hailey King"],[13,"Holyn Handley"],[14,"Jennifer Allen"],[15,"Jeremy Koling"],
    [16,"Jessica Weese"],[17,"Joel Freeman"],[18,"Ken Climo"],[19,"Matt Orum"],[20,"Missy Gannon"],
    [21,"Nate Doss"],[22,"Nate Sexton"],[23,"Nikko Locastro"],[24,"Niklas Anttila"],[25,"Ohn Scoggins"],
    [26,"Paige Pierce"],[27,"Paige Shue"],[28,"Philo Brathwaite"],[29,"Ricky Wysocki"],[30,"Sarah Hokom"],
    [31,"Valarie Jenkins"],[32,"Zoe Andyke"]
  ],

  "Iconix": [
    // Single-subject cards B2-B81
    [2,"Aaron Gossage"],[3,"Adam Hammes"],[4,"Albert Tamm"],[5,"Andrew Presnell"],[6,"Anthony Barela"],
    [7,"Avery Jenkins"],[8,"Bearbite Discs"],[9,"Bradley Williams"],[10,"Brian Earhart"],[11,"Brian Schweberger"],
    [12,"Cale Leiviska"],[13,"Calvin Heimburg"],[14,"Cameron Todd"],[15,"Chris Clemons"],[16,"Chris Dickerson"],
    [17,"Christine Jennings"],[18,"Cole Redalen"],[19,"Corey Ellis"],[20,"David Feldberg"],[21,"David Wiggins, Jr."],
    [22,"Des Reading"],[23,"Drew Gibson"],[24,"Elaine King"],[25,"Ella Hansen"],[26,"Eric McCabe"],
    [27,"Evan Kerns"],[28,"Eveliina Salonen"],[29,"Ezra Aderhold"],[30,"Gannon Buhr"],[31,"Garrett Gurthie"],
    [32,"Gregg Barsby"],[33,"Hailey King"],[34,"Holly Finley"],[35,"Holyn Handley"],[36,"Ian Anderson"],
    [37,"Isaac Robinson"],[38,"James Conrad"],[39,"Jay Reading"],[40,"Jeff Spring"],[41,"Jennifer Allen"],
    [42,"Jeremy Koling"],[43,"Jesse Stedman"],[44,"Jessica Weese"],[45,"Joel Freeman"],[46,"Jonathan Gomez"],
    [47,"Jon Van Deurzen"],[48,"Kat Mertsch"],[49,"Juliana Korver"],[50,"Ken Climo"],[51,"Kevin Jones"],
    [52,"Kona Montgomery"],[53,"Kyle Klein"],[54,"Lisa Fajkus"],[55,"Luke Humphries"],[56,"Maria Oliva"],
    [57,"Mason Ford"],[58,"Matt Orum"],[59,"Missy Gannon"],[60,"Natalie Ryan"],[61,"Nate Doss"],
    [62,"Nate Sexton"],[63,"Nikko Locastro"],[64,"Niklas Anttila"],[65,"Ohn Scoggins"],[66,"Paige Pierce"],
    [67,"Paige Shue"],[68,"Paul Ulibarri"],[69,"Philo Brathwaite"],[70,"Rebecca Cox"],[71,"Ricky Wysocki"],
    [72,"Robert Burridge"],[73,"Sarah Hokom"],[74,"Scott Stokely"],[75,"Simon Lizotte"],[76,"Terry Miller"],
    [77,"Thomas Gilbert"],[78,"Valarie Jenkins"],[79,"Valerie Mandujano"],[80,"Will Schusterick"],[81,"Zoe Andyke"],
    // Multi-player combo cards B82-B100
    [82,"Barsby / Locastro / Brathwaite"],
    [83,"Barsby / Wysocki / Conrad"],
    [84,"Brathwaite / Earhart / Anderson"],
    [85,"Climo / Doss / A. Jenkins / Todd / Feldberg"],
    [86,"Hokom / V. Jenkins / D. Reading / Shue"],
    [87,"V. Jenkins / Andyke / Jennings"],
    [88,"V. Jenkins / Doss / A. Jenkins"],
    [89,"Sexton / Koling / Ulibarri / Gomez"],
    [90,"Klein / Redalen / Buhr"],
    [91,"Korver / Pierce / E. King"],
    [92,"McCabe / Barsby / A. Jenkins / Wysocki"],
    [93,"Mertsch / Mandujano / H. King / Montgomery / Oliva"],
    [94,"Miller / Doss / Anderson"],
    [95,"Miller / Earhart / Andyke"],
    [96,"Wiggins, Jr. / Hansen"],
    [97,"Iron Leaf / Barsby & Climo"],
    [98,"Miller / Van Deurzen"],
    [99,"Sexton / Koling / Dickerson / Conrad / Buhr"],
    [100,"H. King / Pierce / Jenkins / Hokom"]
  ],

  "ReliX": [
    [2,"Aaron Gossage"],[3,"Adam Hammes"],[4,"Albert Tamm"],[5,"Andrew Presnell"],[6,"Anthony Barela"],
    [7,"Avery Jenkins"],[8,"Bradley Williams"],[9,"Brian Schweberger"],[10,"Cale Leiviska"],[11,"Calvin Heimburg"],
    [12,"Chris Clemons"],[13,"Chris Dickerson"],[14,"Cole Redalen"],[15,"Corey Ellis"],[16,"David Feldberg"],
    [17,"Des Reading"],[18,"Drew Gibson"],[19,"Elaine King"],[20,"Ella Hansen"],[21,"Eric McCabe"],
    [22,"Eveliina Salonen"],[23,"Ezra Aderhold"],[24,"Gannon Buhr"],[25,"Garrett Gurthie"],[26,"Gregg Barsby"],
    [27,"Hailey King"],[28,"Holly Finley"],[29,"Holyn Handley"],[30,"Isaac Robinson"],[31,"James Conrad"],
    [32,"Jay Reading"],[33,"Jennifer Allen"],[34,"Jessica Weese"],[35,"Joel Freeman"],[36,"Juliana Korver"],
    [37,"Kat Mertsch"],[38,"Ken Climo"],[39,"Kevin Jones"],[40,"Kona Montgomery"],[41,"Lisa Fajkus"],
    [42,"Luke Humphries"],[43,"Mason Ford"],[44,"Missy Gannon"],[45,"Nate Doss"],[46,"Nate Sexton"],
    [47,"Natalie Ryan"],[48,"Nikko Locastro"],[49,"Niklas Anttila"],[50,"Ohn Scoggins"],[51,"Paige Pierce"],
    [52,"Paige Shue"],[53,"Paul Ulibarri"],[54,"Philo Brathwaite"],[55,"Rebecca Cox"],[56,"Ricky Wysocki"],
    [57,"Robert Burridge"],[58,"Sarah Hokom"],[59,"Scott Stokely"],[60,"Thomas Gilbert"],[61,"Valarie Jenkins"],
    [62,"Valerie Mandujano"],[63,"Will Schusterick"]
  ],

  "Timeless": [
    [1,"Ed Headrick"],[2,"Aaron Gossage"],[3,"Adam Hammes"],[4,"Albert Tamm"],[5,"Andrew Presnell"],
    [6,"Anthony Barela"],[7,"Avery Jenkins"],[8,"Bradley Williams"],[9,"Brian Earhart"],[10,"Brian Schweberger"],
    [11,"Cale Leiviska"],[12,"Calvin Heimburg"],[13,"Cameron Todd"],[14,"Chris Clemons"],[15,"Chris Dickerson"],
    [16,"Christine Jennings"],[17,"Cole Redalen"],[18,"Corey Ellis"],[19,"David Feldberg"],[20,"David Wiggins, Jr."],
    [21,"Des Reading"],[22,"Drew Gibson"],[23,"Elaine King"],[24,"Ella Hansen"],[25,"Eric McCabe"],
    [26,"Eveliina Salonen"],[27,"Ezra Aderhold"],[28,"Gannon Buhr"],[29,"Garrett Gurthie"],[30,"Gregg Barsby"],
    [31,"Hailey King"],[32,"Holly Finley"],[33,"Holyn Handley"],[34,"Isaac Robinson"],[35,"James Conrad"],
    [36,"Jay Reading"],[37,"Jennifer Allen"],[38,"Jeremy Koling"],[39,"Jessica Weese"],[40,"Joel Freeman"],
    [41,"Juliana Korver"],[42,"Kat Mertsch"],[43,"Ken Climo"],[44,"Kevin Jones"],[45,"Kona Montgomery"],
    [46,"Kyle Klein"],[47,"Lisa Fajkus"],[48,"Luke Humphries"],[49,"Maria Oliva"],[50,"Mason Ford"],
    [51,"Matt Orum"],[52,"Missy Gannon"],[53,"Natalie Ryan"],[54,"Nate Doss"],[55,"Nate Sexton"],
    [56,"Nikko Locastro"],[57,"Niklas Anttila"],[58,"Ohn Scoggins"],[59,"Paige Pierce"],[60,"Paige Shue"],
    [61,"Paul Ulibarri"],[62,"Philo Brathwaite"],[63,"Rebecca Cox"],[64,"Ricky Wysocki"],[65,"Robert Burridge"],
    [66,"Sarah Hokom"],[67,"Scott Stokely"],[68,"Simon Lizotte"],[69,"Thomas Gilbert"],[70,"Valarie Jenkins"],
    [71,"Valerie Mandujano"],[72,"Will Schusterick"],[73,"Zoe Andyke"]
  ],

  "Reflexions": [
    [2,"Jennifer Allen / Lisa Fajkus"],
    [3,"Zoe Andyke / Christine Jennings"],
    [4,"Niklas Anttila / Albert Tamm"],
    [5,"Gannon Buhr / Calvin Heimburg"],
    [6,"Gannon Buhr / Will Schusterick"],
    [7,"Andrew Presnell / Chris Clemons"],
    [8,"Chris Dickerson / Ezra Aderhold"],
    [9,"Nate Doss / Valarie Jenkins"],
    [10,"David Feldberg / Eric McCabe"],
    [11,"Mason Ford / Valerie Mandujano"],
    [12,"Missy Gannon / Natalie Ryan"],
    [13,"Drew Gibson / Anthony Barela"],
    [14,"Thomas Gilbert / Nate Sexton"],
    [15,"Aaron Gossage / Robert Burridge"],
    [16,"Adam Hammes / Ezra Aderhold"],
    [17,"Adam Hammes / Jeremy Koling"],
    [18,"Kevin Jones / Luke Humphries"],
    [19,"Kevin Jones / Isaac Robinson"],
    [20,"Hailey King / Holyn Handley"],
    [21,"Juliana Korver / Elaine King"],
    [22,"Juliana Korver / Des Reading"],
    [23,"Cale Leiviska / Brian Earhart"],
    [24,"Cale Leiviska / Paul Ulibarri"],
    [25,"Simon Lizotte / James Conrad"],
    [26,"Simon Lizotte / Drew Gibson"],
    [27,"Simon Lizotte / Calvin Heimburg"],
    [28,"Simon Lizotte / Kyle Klein"],
    [29,"Simon Lizotte / Paul Ulibarri"],
    [30,"Nikko Locastro / Gregg Barsby"],
    [31,"Nikko Locastro / Ken Climo"],
    [32,"Nikko Locastro / Will Schusterick"],
    [33,"Kona Montgomery / Rebecca Cox"],
    [34,"Kona Montgomery / Christine Jennings"],
    [35,"Maria Oliva / Hailey King"],
    [36,"Maria Oliva / Kat Mertsch"],
    [37,"Matt Orum / James Conrad"],
    [38,"Paige Pierce / Sarah Hokom"],
    [39,"Paige Pierce / Elaine King"],
    [40,"Paige Pierce / Valerie Mandujano"],
    [41,"Paige Pierce / Paige Shue"],
    [42,"Jay Reading / Des Reading"],
    [43,"Jay Reading / Brian Schweberger"],
    [44,"Cole Redalen / Gannon Buhr"],
    [45,"Cole Redalen / Isaac Robinson"],
    [46,"Eveliina Salonen / Ella Hansen"],
    [47,"Eveliina Salonen / Kat Mertsch"],
    [48,"Ohn Scoggins / Holly Finley"],
    [49,"Ohn Scoggins / Sarah Hokom"],
    [50,"Scott Stokely / Ken Climo"],
    [51,"Jessica Weese / Garrett Gurthie"],
    [52,"Jessica Weese / Holyn Handley"],
    [53,"David Wiggins, Jr. / Garrett Gurthie"],
    [54,"Bradley Williams / Joel Freeman"],
    [55,"Ricky Wysocki / Ken Climo"],
    [56,"Ricky Wysocki / Calvin Heimburg"],
    [57,"Ricky Wysocki / Eric McCabe"],
    [58,"Gannon Buhr / Jeremy Koling"],
    [59,"Adam Hammes / Anthony Barela"],
    [60,"N. Sexton / P. Ulibarri / J. Koling"]
  ],

  "Artifax - Silver (Fabric Relics)": [
    [1,"Ed Headrick"],[2,"Adam Hammes"],[3,"Calvin Heimburg"],[4,"Drew Gibson"],[5,"Elaine King"],
    [6,"Eric McCabe"],[7,"Eveliina Salonen"],[8,"Isaac Robinson"],[9,"Ken Climo"],[10,"Natalie Ryan"],
    [11,"Nate Doss"],[12,"Ricky Wysocki"],[13,"Robert Burridge"]
  ],

  "Artifax - Gold (Disc Relics)": [
    [1,"Ed Headrick"],[2,"Calvin Heimburg"],[3,"Drew Gibson"],[4,"Ken Climo"],[5,"Nate Doss"],[6,"Paul Ulibarri"]
  ],

  "Royalty": [
    [2,"Ken Climo & Elaine King"],
    [3,"Ken Climo & Elaine King"],
    [4,"Ken Climo & Elaine King"],
    [5,"Ken Climo & Elaine King"],
    [6,"Ken Climo & Elaine King"],
    [7,"Ken Climo & Juliana Korver"],
    [8,"Ken Climo & Juliana Korver"],
    [9,"Cameron Todd & Juliana Korver"],
    [10,"Ken Climo & Des Reading"],
    [11,"Nate Doss & Des Reading"],
    [12,"Ken Climo & Des Reading"],
    [13,"Nate Doss & Valarie Jenkins"],
    [14,"David Feldberg & Valarie Jenkins"],
    [15,"Avery Jenkins & Valarie Jenkins"],
    [16,"Nate Doss & Paige Pierce"],
    [17,"Ricky Wysocki & Valarie Jenkins"],
    [18,"Ricky Wysocki & Paige Pierce"],
    [19,"Gregg Barsby & Paige Shue"]
  ]
};

// =========================================================================
// 2023 — Brixton Disc Golf Set
// =========================================================================
window.ALL_SUBJECTS["2023-brixton-dg-set"] = {

  "Base": [
    [1,"Aaron Gossage"],[2,"Adam Hammes"],[3,"Aidan Scott"],[4,"AJ Carey"],[5,"Albert Tamm"],
    [6,"Alden Harris"],[7,"Alexis Kerman"],[8,"Ali Smith"],[9,"Andrew Fish"],[10,"Andrew Marwede"],
    [11,"Andrew Miranda"],[12,"Andrew Presnell"],[13,"Anneli Tougjas-Manniste"],[14,"Anniken Steen"],
    [15,"Anthony Barela"],[16,"Aria Castruita"],[17,"Austin Hannum"],[18,"Austin Turner"],[19,"Ben Callaway"],
    [20,"Ben Wolff"],[21,"Bradley Williams"],[22,"Braeden Sides"],[23,"Brodie Smith"],[24,"Cadence Burge"],
    [25,"Cale Leiviska"],[26,"Calvin Heimburg"],[27,"Caroline Henderson"],[28,"Carter Ahrens"],[29,"Casey White"],
    [30,"Catrina Allen"],[31,"Chandler Fry"],[32,"Chandler Kramer"],[33,"Chantel Budinsky"],[34,"Chris Clemons"],
    [35,"Chris Dickerson"],[36,"Cole Redalen"],[37,"Colten Montgomery"],[38,"Connor O'Reilly"],[39,"Connor Rock"],
    [40,"Corey Ellis"],[41,"Cynthia Ricciotti"],[42,"Deann Carey"],[43,"Drew Gibson"],[44,"Dylan Seppala"],
    [45,"Eagle McMahon"],[46,"Ella Hansen"],[47,"Emerson Keith"],[48,"Emily Beach"],[49,"Emily Yale"],
    [50,"Eric Oakley"],[51,"Erika Stinchcomb"],[52,"Evan Scott"],[53,"Evan Smith"],[54,"Eveliina Salonen"],
    [55,"Ezra Aderhold"],[56,"Ezra Robinson"],[57,"Gannon Buhr"],[58,"Garrett Gurthie"],[59,"Gavin Babcock"],
    [60,"Gavin Phillips"],[61,"Gavin Rathbun"],[62,"Gillis MacDougall"],[63,"Grady Shue"],[64,"Gregg Barsby"],
    [65,"Hailey King"],[66,"Hanna Huynh"],[67,"Harper Thompson"],[68,"Henna Blomroos"],[69,"Holly Finley"],
    [70,"Holyn Handley"],[71,"Isaac Robinson"],[72,"Jacob Courtis"],[73,"Jaden Rye"],[74,"Jake Brown"],
    [75,"Jake Hebenheimer"],[76,"Jake Monn"],[77,"Jake Wolff"],[78,"Jakub Semerad"],[79,"James Conrad"],
    [80,"James Proctor"],[81,"Jennifer Allen"],[82,"Jeremy Koling"],[83,"Jessica Weese"],[84,"Joel Freeman"],
    [85,"Joona Heinanen"],[86,"Jordan Lynds"],[87,"Joseph Anderson"],[88,"Juliana Korver"],[89,"Kat Mertsch"],
    [90,"Keiti Tatte"],[91,"Kevin Jones"],[92,"Kevin Kiefer III"],[93,"Kona Montgomery"],[94,"Krissie Fountain"],
    [95,"Kristin Tattar"],[96,"Kyle Klein"],[97,"Leah Tsinajinnie"],[98,"Linus Carlsson"],[99,"Lisa Fajkus"],
    [100,"Luke Humphries"],[101,"Luke Samson"],[102,"Luke Taylor"],[103,"Lykke Lorentzen"],[104,"Macie Velediaz"],
    [105,"Madison Walker"],[106,"Maria Oliva"],[107,"Matt Bell"],[108,"Matt Orum"],[109,"Micah Groth"],
    [110,"Missy Gannon"],[111,"Morgan Lynds"],[112,"Natalie Ryan"],[113,"Nate Sexton"],[114,"Nathaniel Johnson"],
    [115,"Niklas Anttila"],[116,"Nina Guerrero"],[117,"Ohn Scoggins"],[118,"Paige Pierce"],[119,"Paige Shue"],
    [120,"Parker Welck"],[121,"Paul McBeth"],[122,"Paul Ulibarri"],[123,"Randon Latta"],[124,"Rebecca Cox"],
    [125,"Ricky Wysocki"],[126,"Robert Burridge"],[127,"Sai Ananda"],[128,"Sarah Hokom"],[129,"Scott Stokely"],
    [130,"Silas Schultz"],[131,"Simon Lizotte"],[132,"Stacie Kiefer"],[133,"Stacie Rawnsley"],[134,"Sullivan Tipton"],
    [135,"Thomas Gilbert"],[136,"Tristan Tanner"],[137,"Tuomas Hyytiainen"],[138,"Ty Love"],[139,"Vaino Makela"],
    [140,"Violet Main"],[141,"Zachary Nash"],[142,"Zach Melton"]
  ],

  "Roots": [
    [1,"Aaron Gossage"],[2,"Adam Hammes"],[3,"Anniken Steen"],[4,"Anthony Barela"],[5,"Bradley Williams"],
    [6,"Brodie Smith"],[7,"Calvin Heimburg"],[8,"Chantel Budinsky"],[9,"Colten Montgomery"],[10,"Drew Gibson"],
    [11,"Eagle McMahon"],[12,"Ella Hansen"],[13,"Eveliina Salonen"],[14,"Gannon Buhr"],[15,"Gavin Rathbun"],
    [16,"Hailey King"],[17,"Henna Blomroos"],[18,"Holyn Handley"],[19,"Isaac Robinson"],[20,"Kat Mertsch"],
    [21,"Kristin Tattar"],[22,"Kyle Klein"],[23,"Matt Orum"],[24,"Missy Gannon"],[25,"Paige Pierce"],
    [26,"Paige Shue"],[27,"Paul McBeth"],[28,"Ricky Wysocki"],[29,"Sai Ananda"],[30,"Simon Lizotte"]
  ],

  "Silo": [
    // 12 subjects with non-contiguous numbering (1-3, 9-11, 17-19, 25-27)
    [1,"Calvin Heimburg"],[2,"Catrina Allen"],[3,"Jennifer Allen"],
    [9,"Kevin Jones"],[10,"Matt Orum"],[11,"Missy Gannon"],
    [17,"Niklas Anttila"],[18,"Ohn Scoggins"],[19,"Paul McBeth"],
    [25,"Ricky Wysocki"],[26,"Sarah Hokom"],[27,"Simon Lizotte"]
  ],

  "Tokyo": [
    [1,"Adam Hammes"],[2,"Anthony Barela"],[3,"Brodie Smith"],[4,"Calvin Heimburg"],[5,"Catrina Allen"],
    [6,"Cole Redalen"],[7,"Drew Gibson"],[8,"Eagle McMahon"],[9,"Ella Hansen"],[10,"Eveliina Salonen"],
    [11,"Ezra Robinson"],[12,"Gannon Buhr"],[13,"Gavin Rathbun"],[14,"Hailey King"],[15,"Henna Blomroos"],
    [16,"Holyn Handley"],[17,"Isaac Robinson"],[18,"James Conrad"],[19,"Kat Mertsch"],[20,"Kristin Tattar"],
    [21,"Kyle Klein"],[22,"Matt Orum"],[23,"Missy Gannon"],[24,"Niklas Anttila"],[25,"Ohn Scoggins"],
    [26,"Paige Pierce"],[27,"Paul McBeth"],[28,"Ricky Wysocki"],[29,"Sai Ananda"],[30,"Simon Lizotte"]
  ],

  "Rookie Showcase": [
    [1,"Aidan Scott"],[2,"Alexis Kerman"],[3,"Andrew Miranda"],[4,"Anneli Tougjas-Manniste"],[5,"Ben Wolff"],
    [6,"Braeden Sides"],[7,"Cadence Burge"],[8,"Connor Rock"],[9,"Dylan Seppala"],[10,"Emily Yale"],
    [11,"Gavin Phillips"],[12,"Gillis MacDougall"],[13,"Harper Thompson"],[14,"Jaden Rye"],[15,"Jake Brown"],
    [16,"Jake Wolff"],[17,"Jordan Lynds"],[18,"Joseph Anderson"],[19,"Krissie Fountain"],[20,"Luke Taylor"],
    [21,"Micah Groth"],[22,"Morgan Lynds"],[23,"Nathaniel Johnson"],[24,"Nina Guerrero"],[25,"Parker Welck"],
    [26,"Ty Love"],[27,"Violet Main"],[28,"Zachary Nash"]
  ],

  "Remember the Name": [
    [1,"Ali Smith"],[2,"Anniken Steen"],[3,"Aria Castruita"],[4,"Carter Ahrens"],[5,"Chantel Budinsky"],
    [6,"Dawson Snelling"],[7,"Emily Beach"],[8,"Evan Scott"],[9,"Evan Smith"],[10,"Hanna Huynh"],
    [11,"Jacob Courtis"],[12,"Jake Monn"],[13,"Nate Hecker"],[14,"Nolan Ramser"],[15,"Randon Latta"],
    [16,"Ratana Meekham"],[17,"Sai Ananda"],[18,"Silas Schultz"],[19,"Stacie Kiefer"],[20,"Sullivan Tipton"],
    [21,"Tristan Tanner"],[22,"Zach Arlinghaus"]
  ],

  "Inscripted": [
    [1,"Aaron Gossage"],[2,"Adam Hammes"],[3,"Albert Tamm"],[4,"Alden Harris"],[5,"Andrew Marwede"],
    [6,"Andrew Presnell"],[7,"Anthony Barela"],[8,"Bradley Williams"],[9,"Brodie Smith"],[10,"Casey White"],
    [11,"Chandler Kramer"],[12,"Chris Clemons"],[13,"Colten Montgomery"],[14,"Connor O'Reilly"],[15,"Drew Gibson"],
    [16,"Emerson Keith"],[17,"Emily Beach"],[18,"Eric Oakley"],[19,"Erika Stinchcomb"],[20,"Ezra Aderhold"],
    [21,"Ezra Robinson"],[22,"Garrett Gurthie"],[23,"Gavin Babcock"],[24,"Gavin Rathbun"],[25,"Gregg Barsby"],
    [26,"Henna Blomroos"],[27,"James Conrad"],[28,"James Proctor"],[29,"Jeremy Koling"],[30,"Joel Freeman"],
    [31,"Kevin Jones"],[32,"Kona Montgomery"],[33,"Leah Tsinajinnie"],[34,"Luke Humphries"],[35,"Lykke Lorentzen"],
    [36,"Macie Velediaz"],[37,"Madison Walker"],[38,"Maria Oliva"],[39,"Matt Bell"],[40,"Nate Sexton"],
    [41,"Paige Shue"],[42,"Paul Ulibarri"],[43,"Rebecca Cox"],[44,"Robert Burridge"],[45,"Sarah Hokom"],
    [46,"Silas Schultz"],[47,"Stacie Rawnsley"],[48,"Thomas Gilbert"],[49,"Vaino Makela"],[50,"Zach Melton"]
  ],

  "Brixton Elite": [
    [1,"Adam Hammes"],[2,"Anthony Barela"],[3,"Calvin Heimburg"],[4,"Chris Dickerson"],[5,"Cole Redalen"],
    [6,"Corey Ellis"],[7,"Eagle McMahon"],[8,"Ella Hansen"],[9,"Eveliina Salonen"],[10,"Gannon Buhr"],
    [11,"Hailey King"],[12,"Henna Blomroos"],[13,"Holyn Handley"],[14,"Isaac Robinson"],[15,"Kat Mertsch"],
    [16,"Kristin Tattar"],[17,"Kyle Klein"],[18,"Matt Orum"],[19,"Missy Gannon"],[20,"Niklas Anttila"],
    [21,"Ohn Scoggins"],[22,"Paige Pierce"],[23,"Ricky Wysocki"],[24,"Simon Lizotte"]
  ],

  "Centerpiece - Fabric": [
    [1,"Adam Hammes"],[2,"Aidan Scott"],[3,"Alden Harris"],[4,"Ali Smith"],[5,"Anniken Steen"],
    [6,"Aria Castruita"],[7,"Braeden Sides"],[8,"Brodie Smith"],[9,"Calvin Heimburg"],[10,"Chandler Fry"],
    [11,"Eagle McMahon"],[12,"Ella Hansen"],[13,"Eveliina Salonen"],[14,"Gavin Babcock"],[15,"Jake Monn"],
    [16,"Luke Humphries"],[17,"Lykke Lorentzen"],[18,"Ohn Scoggins"],[19,"Paige Pierce"],[20,"Parker Welck"],
    [21,"Paul Ulibarri"],[22,"Sai Ananda"],[23,"Simon Lizotte"],[24,"Stacie Rawnsley"]
  ],

  "Centerpiece - Plastic": [
    [1,"Aaron Gossage"],[2,"Adam Hammes"],[3,"Ali Smith"],[4,"Anniken Steen"],[5,"Anthony Barela"],
    [6,"Bradley Williams"],[7,"Cadence Burge"],[8,"Calvin Heimburg"],[9,"Carter Ahrens"],[10,"Chantel Budinsky"],
    [11,"Chris Dickerson"],[12,"Cole Redalen"],[13,"Drew Gibson"],[14,"Eagle McMahon"],[15,"Eveliina Salonen"],
    [16,"Gannon Buhr"],[17,"Joseph Anderson"],[18,"Lykke Lorentzen"],[19,"Parker Welck"],[20,"Robert Burridge"],
    [21,"Sai Ananda"],[22,"Sarah Hokom"],[23,"Simon Lizotte"],[24,"Stacie Rawnsley"]
  ],

  "Collexions - Fabric": [
    [1,"Anniken Steen / Lykke Lorentzen"],
    [2,"Joseph Anderson / Braeden Sides"],
    [3,"Paul Ulibarri / Brodie Smith"],
    [4,"Ella Hansen / Paige Pierce"],
    [5,"Gavin Babcock / Alden Harris"],
    [6,"Luke Taylor / Joseph Anderson"],
    [7,"Jordan Lynds / Morgan Lynds"],
    [8,"Eagle McMahon / Simon Lizotte"]
  ],

  "Collexions - Plastic": [
    [1,"Aaron Gossage / Chris Dickerson"],
    [2,"Gannon Buhr / Alden Harris"],
    [3,"Calvin Heimburg / Anthony Barela"],
    [4,"Jake Wolff / Ben Wolff"],
    [5,"Bradley Williams / Lykke Lorentzen"],
    [6,"Kona Montgomery / Colten Montgomery"],
    [7,"Parker Welck / Luke Taylor"],
    [8,"Eagle McMahon / Simon Lizotte"]
  ],

  "Legacy Series - Legacy": [
    [1,"2008 PDGA Rookie of the Year"],
    [2,"2012 First PDGA World Championship"],
    [3,"2013 Second PDGA World Championship"],
    [4,"2014 Third PDGA World Championship"],
    [5,"2015 Fourth PDGA World Championship"],
    [6,"2015 First Player to Complete Grand Slam"],
    [7,"2018 \"The Perfect Round\" at DGLO"],
    [8,"2019 Fifth PDGA World Championship"],
    [9,"2019 Highest PDGA Rating Ever"],
    [10,"2022 Sixth PDGA World Championship"]
  ],

  "Legacy Series - Focus": [
    [1,"Paul McBeth"],[2,"Paul McBeth"],[3,"Paul McBeth"],[4,"Paul McBeth"],[5,"Paul McBeth"]
  ],

  "Legacy Series - Centerpiece Fabric": [
    [1,"Paul McBeth"]
  ],

  "Legacy Series - Centerpiece Plastic": [
    [1,"Paul McBeth"]
  ],

  "Legacy Series - Decade of Dominance": [
    // Subject count not stated in source; presumed Paul McBeth.
    [1,"Paul McBeth"]
  ]
};

// =========================================================================
// 2025 — Tour Series, Parallel Universe
// =========================================================================
window.ALL_SUBJECTS["2025-parallel-universe"] = {

  "Base": [
    [1,"Aaron Gossage"],[2,"Abigail Wilson"],[3,"Adam Hammes"],[4,"Aidan Scott"],[5,"AJ Carey"],
    [6,"Albert Tamm"],[7,"Alden Harris"],[8,"Alexis Kerman"],[9,"Ali Smith"],[10,"Andrew Marwede"],
    [11,"Andrew Miranda"],[12,"Andrew Presnell"],[13,"Anneli Tougjas-Manniste"],[14,"Anniken Steen"],
    [15,"Anthony Barela"],[16,"Austin Turner"],[17,"Axel Olson"],[18,"Ben Callaway"],[19,"Ben Wolff"],
    [20,"Bo McLaughlin"],[21,"Bohdan Bilek"],[22,"Bradley Williams"],[23,"Braeden Sides"],[24,"Cadence Burge"],
    [25,"Cale Leiviska"],[26,"Caleb Bruce"],[27,"Calvin Heimburg"],[28,"Calvin Lonnquist"],[29,"Carter Ahrens"],
    [30,"Casey White"],[31,"Catrina Allen"],[32,"Chandler Kramer"],[33,"Chantel Budinsky"],[34,"Chris Clemons"],
    [35,"Chris Dickerson"],[36,"Christopher Robbins"],[37,"Cole Redalen"],[38,"Colin Bryant"],[39,"Colten Montgomery"],
    [40,"Connor O'Reilly"],[41,"Connor Rock"],[42,"Corbin Milchesky"],[43,"Corey Ellis"],[44,"Dani Kleidon"],
    [45,"Daniel Davidsson"],[46,"Daniel Pfaff"],[47,"Deann Carey"],[48,"Dennis Augustsson"],[49,"Drew Gibson"],
    [50,"Eagle McMahon"],[51,"Elias Luukkonen"],[52,"Eliezra Midtlyng"],[53,"Elijah Bickel"],[54,"Ella Hansen"],
    [55,"Emerson Keith"],[56,"Emily Weatherman"],[57,"Emma Arp"],[58,"Eric Oakley"],[59,"Erika Stinchcomb"],
    [60,"Evan Scott"],[61,"Evan Smith"],[62,"Eveliina Salonen"],[63,"Ezra Aderhold"],[64,"Ezra Robinson"],
    [65,"Fredy Meza"],[66,"Gannon Buhr"],[67,"Garrett Gurthie"],[68,"Gavin Babcock"],[69,"Gavin Philips"],
    [70,"Gavin Rathbun"],[71,"Grady Shue"],[72,"Gregg Barsby"],[73,"GT Hancock"],[74,"Hailey King"],
    [75,"Hanna Huynh"],[76,"Harper Thompson"],[77,"Henna Blomroos"],[78,"Hjalmar Fredriksson"],[79,"Holly Finley"],
    [80,"Holyn Handley"],[81,"Isaac Robinson"],[82,"Jacob Courtis"],[83,"Jaden Rye"],[84,"Jake Brown"],
    [85,"Jake Hebenheimer"],[86,"Jake Monn"],[87,"Jake Wolff"],[88,"Jakub Knapek"],[89,"Jakub Semerad"],
    [90,"James Conrad"],[91,"James Proctor"],[92,"Jared Stoll"],[93,"Jenni Karppinen"],[94,"Jennifer Allen"],
    [95,"Jennifer Smiley"],[96,"Jeremy Koling"],[97,"Jesse Nieminen"],[98,"Jessica Weese"],[99,"Joel Freeman"],
    [100,"Joey Temali"],[101,"Joona Heinanen"],[102,"Jordan Lynds"],[103,"Joseph Anderson"],[104,"Justin Rosak"],
    [105,"Kaidi Allsalu"],[106,"Kat Mertsch"],[107,"Keiti Tatte"],[108,"Kevin Fodrey"],[109,"Kevin Jones"],
    [110,"Kim Dickerson"],[111,"Knut Haland"],[112,"Kona Montgomery"],[113,"Kristian Kuoksa"],[114,"Kristin Latt"],
    [115,"Leah Tsinajinnie"],[116,"Lenni Kemppainen"],[117,"Linus Carlsson"],[118,"Lisa Fajkus"],[119,"Luke Bayne"],
    [120,"Luke Humphries"],[121,"Luke Taylor"],[122,"Lykke Lorentzen"],[123,"Macie Velediaz"],[124,"Madison Walker"],
    [125,"Maria Livamagi"],[126,"Maria Oliva"],[127,"Mason Ford"],[128,"Matt Bell"],[129,"Matthew Orum"],
    [130,"Micah Groth"],[131,"Missy Gannon"],[132,"Morgan Lynds"],[133,"Morten Brenna"],[134,"Natalie Ryan"],
    [135,"Nate Sexton"],[136,"Nathan Queen"],[137,"Nathaniel Johnson"],[138,"Nestori Tuhkanen"],[139,"Nicholas Duran"],
    [140,"Nikko Locastro"],[141,"Niklas Anttila"],[142,"Nina Guerrero"],[143,"Noah Meintsma"],[144,"Ohn Scoggins"],
    [145,"Onni Arminen"],[146,"Paige Pierce"],[147,"Paige Shue"],[148,"Parker Welck"],[149,"Paul Krans"],
    [150,"Paul McBeth"],[151,"Paul Oman"],[152,"Paul Ulibarri"],[153,"Randy Dueck"],[154,"Raven Klein"],
    [155,"Raven Newsom"],[156,"Rebecca Cox"],[157,"Rebecca Don"],[158,"Rebecca Minnick"],[159,"Ricky Wysocki"],
    [160,"Robert Burridge"],[161,"Ryan Mulder"],[162,"Sai Ananda"],[163,"Sarah Hokom"],[164,"Scott Stokely"],
    [165,"Sheiliemae Lei"],[166,"Silas Schultz"],[167,"Simon Lizotte"],[168,"Sofia Donnecke"],[169,"Sullivan Tipton"],
    [170,"Taylor Chocek"],[171,"Teemu Talkainen"],[172,"Thomas Gilbert"],[173,"Tim Barham"],[174,"Tinja Vaisanen"],
    [175,"Tony Moe Reiss"],[176,"Trevon Crowe"],[177,"Tristan Tanner"],[178,"Tuomas Hyytiainen"],[179,"Ty Love"],
    [180,"Vaino Makela"],[181,"Violet Main"],[182,"Zach Arlinghaus"],[183,"Zach Melton"],[184,"Zachary Nash"]
  ]
};

// =========================================================================
// 2025 — Titanium Box Set
// =========================================================================
// The four "Base-style" subsets (Titanium Base / TI Golden Era / TI Flagship
// / TI Discards) share an identical 54-subject lineup. The six "color-themed"
// subsets (TRONIX / Tokyo / Smoke / POP! / Scouting Report / Double Exposure)
// share the same 54 plus Zach Melton at #55. Defined once and referenced.
//
// Source typos preserved as-shown:
//   * "Madison Waler" in TI Supreme Signature #49 and TI Studio Signature #49
//     (missing 'k'; should be Madison Walker — appears correctly in TI Timeless).
//   * "Gavin Babocock" in TI Iconix #4 (extra 'o'; should be Gavin Babcock).
(function () {
  const TI_54 = [
    [1,"Aaron Gossage"],[2,"Adam Hammes"],[3,"Alden Harris"],[4,"Anniken Steen"],[5,"Anthony Barela"],
    [6,"Austin Turner"],[7,"Cadence Burge"],[8,"Calvin Heimburg"],[9,"Chris Dickerson"],[10,"Cole Redalen"],
    [11,"Colten Montgomery"],[12,"Eagle McMahon"],[13,"Eliezra Midtlyng"],[14,"Ella Hansen"],[15,"Emily Weatherman"],
    [16,"Evan Smith"],[17,"Eveliina Salonen"],[18,"Ezra Aderhold"],[19,"Ezra Robinson"],[20,"Gannon Buhr"],
    [21,"Garrett Gurthie"],[22,"Gavin Babcock"],[23,"Gavin Rathbun"],[24,"Hailey King"],[25,"Hanna Huynh"],
    [26,"Holyn Handley"],[27,"Isaac Robinson"],[28,"James Conrad"],[29,"James Proctor"],[30,"Jeremy Koling"],
    [31,"Joseph Anderson"],[32,"Kat Mertsch"],[33,"Kevin Jones"],[34,"Kona Montgomery"],[35,"Kristin Latt"],
    [36,"Luke Humphries"],[37,"Matt Orum"],[38,"Missy Gannon"],[39,"Nate Sexton"],[40,"Niklas Anttila"],
    [41,"Ohn Scoggins"],[42,"Paige Pierce"],[43,"Paige Shue"],[44,"Parker Welck"],[45,"Paul McBeth"],
    [46,"Paul Ulibarri"],[47,"Rebecca Cox"],[48,"Ricky Wysocki"],[49,"Sarah Hokom"],[50,"Silas Schultz"],
    [51,"Silva Saarinen"],[52,"Simon Lizotte"],[53,"Sullivan Tipton"],[54,"Vaino Makela"]
  ];
  const TI_55 = TI_54.concat([[55,"Zach Melton"]]);

  window.ALL_SUBJECTS["2025-titanium"] = {

    "Titanium Base":    TI_54,
    "TI Golden Era":    TI_54,
    "TI Flagship":      TI_54,
    "TI Discards":      TI_54,

    "TRONIX":           TI_55,
    "Tokyo":            TI_55,
    "Smoke":            TI_55,
    "POP!":             TI_55,
    "Scouting Report":  TI_55,
    "Double Exposure":  TI_55,

    "TI Supreme Signature": [
      [1,"Aaron Gossage"],[2,"Adam Hammes"],[3,"Alden Harris"],[4,"Anniken Steen"],[5,"Anthony Barela"],
      [6,"Bradley Williams"],[7,"Cadence Burge"],[8,"Cale Leiviska"],[9,"Calvin Heimburg"],[10,"Casey White"],
      [11,"Chantel Budinsky"],[12,"Chris Dickerson"],[13,"Cole Redalen"],[14,"Colten Montgomery"],[15,"Corey Ellis"],
      [16,"Eagle McMahon"],[17,"Eliezra Midtlyng"],[18,"Ella Hansen"],[19,"Emily Weatherman"],[20,"Erika Stinchcomb"],
      [21,"Evan Smith"],[22,"Eveliina Salonen"],[23,"Ezra Aderhold"],[24,"Ezra Robinson"],[25,"Gannon Buhr"],
      [26,"Garrett Gurthie"],[27,"Gavin Babcock"],[28,"Gavin Rathbun"],[29,"Gregg Barsby"],[30,"Hailey King"],
      [31,"Hanna Huynh"],[32,"Henna Blomroos"],[33,"Holyn Handley"],[34,"Isaac Robinson"],[35,"James Conrad"],
      [36,"James Proctor"],[37,"Jennifer Allen"],[38,"Jeremy Koling"],[39,"Jesse Nieminen"],[40,"Jessica Weese"],
      [41,"Joseph Anderson"],[42,"Kat Mertsch"],[43,"Kevin Jones"],[44,"Kona Montgomery"],[45,"Kristin Tattar"],
      [46,"Luke Humphries"],[47,"Luke Taylor"],[48,"Madison Waler"],[49,"Maria Oliva"],[50,"Mason Ford"],
      [51,"Matt Orum"],[52,"Micah Groth"],[53,"Missy Gannon"],[54,"Nate Sexton"],[55,"Nikko Locastro"],
      [56,"Niklas Anttila"],[57,"Ohn Scoggins"],[58,"Paige Pierce"],[59,"Paige Shue"],[60,"Parker Welck"],
      [61,"Paul Krans"],[62,"Paul McBeth"],[63,"Paul Ulibarri"],[64,"Raven Klein"],[65,"Rebecca Cox"],
      [66,"Ricky Wysocki"],[67,"Robert Burridge"],[68,"Sai Ananda"],[69,"Sarah Hokom"],[70,"Silas Schultz"],
      [71,"Simon Lizotte"],[72,"Sullivan Tipton"],[73,"Thomas Gilbert"],[74,"Zach Melton"]
    ],

    "TI Studio Signature": [
      [1,"Aaron Gossage"],[2,"Adam Hammes"],[3,"Alden Harris"],[4,"Anniken Steen"],[5,"Anthony Barela"],
      [6,"Bradley Williams"],[7,"Cadence Burge"],[8,"Cale Leiviska"],[9,"Calvin Heimburg"],[10,"Casey White"],
      [11,"Chantel Budinsky"],[12,"Chris Dickerson"],[13,"Cole Redalen"],[14,"Colten Montgomery"],[15,"Corey Ellis"],
      [16,"Dylan Cease"],[17,"Eagle McMahon"],[18,"Eliezra Midtlyng"],[19,"Ella Hansen"],[20,"Emily Weatherman"],
      [21,"Erika Stinchcomb"],[22,"Evan Smith"],[23,"Eveliina Salonen"],[24,"Ezra Aderhold"],[25,"Ezra Robinson"],
      [26,"Gannon Buhr"],[27,"Garrett Gurthie"],[28,"Gavin Babcock"],[29,"Gavin Rathbun"],[30,"Gregg Barsby"],
      [31,"Hailey King"],[32,"Hanna Huynh"],[33,"Henna Blomroos"],[34,"Holyn Handley"],[35,"Isaac Robinson"],
      [36,"James Conrad"],[37,"James Proctor"],[38,"Jennifer Allen"],[39,"Jeremy Koling"],[40,"Jesse Nieminen"],
      [41,"Jessica Weese"],[42,"Joseph Anderson"],[43,"Kat Mertsch"],[44,"Kevin Jones"],[45,"Kona Montgomery"],
      [46,"Kristin Tattar"],[47,"Luke Humphries"],[48,"Luke Taylor"],[49,"Madison Waler"],[50,"Maria Oliva"],
      [51,"Mason Ford"],[52,"Matt Orum"],[53,"Micah Groth"],[54,"Missy Gannon"],[55,"Nate Sexton"],
      [56,"Nikko Locastro"],[57,"Ohn Scoggins"],[58,"Paige Pierce"],[59,"Paige Shue"],[60,"Parker Welck"],
      [61,"Paul Krans"],[62,"Paul McBeth"],[63,"Paul Ulibarri"],[64,"Raven Klein"],[65,"Rebecca Cox"],
      [66,"Ricky Wysocki"],[67,"Robert Burridge"],[68,"Sai Ananda"],[69,"Sarah Hokom"],[70,"Silas Schultz"],
      [71,"Simon Lizotte"],[72,"Sullivan Tipton"],[73,"Thomas Gilbert"],[74,"Zach Melton"],[75,"Albert Tamm"],
      [76,"Ali Smith"],[77,"Andrew Marwede"],[78,"Ben Callaway"],[79,"Catrina Allen"],[80,"Chris Clemons"],
      [81,"Emerson Keith"]
    ],

    "TI Inscripted": [
      [1,"Aidan Scott"],[2,"Cadence Burge"],[3,"Calvin Heimburg"],[4,"Chantel Budinsky"],[5,"Cole Redalen"],
      [6,"Dylan Cease"],[7,"Eagle McMahon"],[8,"Gannon Buhr"],[9,"Gavin Phillips"],[10,"Hailey King"],
      [11,"Isaac Robinson"],[12,"Jake Wolf"],[13,"Joseph Anderson"],[14,"Kat Mertsch"],[15,"Kristin Tattar"],
      [16,"Luke Taylor"],[17,"Micah Groth"],[18,"Missy Gannon"],[19,"Natalie Ryan"],[20,"Ohn Scoggins"],
      [21,"Paige Pierce"],[22,"Parker Welck"],[23,"Paul McBeth"],[24,"Paul Oman"],[25,"Raven Klein"],
      [26,"Ricky Wysocki"],[27,"Sai Ananda"],[28,"Simon Lizotte"],[29,"Sullivan Tipton"],[30,"Tristan Tanner"],
      [31,"Albert Tamm"],[32,"Ali Smith"],[33,"Andrew Marwede"],[34,"Ben Callaway"],[35,"Catrina Allen"],
      [36,"Chris Clemons"],[37,"Emerson Keith"]
    ],

    "TI Timeless": [
      [1,"Aaron Gossage"],[2,"Adam Hammes"],[3,"Alden Harris"],[4,"Ali Smith"],[5,"Anthony Barela"],
      [6,"Austin Turner"],[7,"Cadence Burge"],[8,"Calvin Heimburg"],[9,"Colten Montgomery"],[10,"Dylan Cease"],
      [11,"Erika Stinchcomb"],[12,"Ezra Robinson"],[13,"Gannon Buhr"],[14,"Gavin Babcock"],[15,"Hanna Huynh"],
      [16,"James Proctor"],[17,"Jordan Lynds"],[18,"Joseph Anderson"],[19,"Kristin Tattar"],[20,"Madison Walker"],
      [21,"Matt Bell"],[22,"Morgan Lynds"],[23,"Ohn Scoggins"],[24,"Parker Welck"],[25,"Paul McBeth"],
      [26,"Paul Ulibarri"],[27,"Ricky Wysocki"],[28,"Sai Ananda"],[29,"Simon Lizotte"],[30,"Sullivan Tipton"]
    ],

    "TI Reflexions": [
      [1,"Gannon Buhr / Joseph Anderson"],
      [2,"Gannon Buhr / Anthony Barela"],
      [3,"Gannon Buhr / Ken Climo"],
      [4,"Calvin Heimburg / Simon Lizotte"],
      [5,"Paul McBeth / Dylan Cease"],
      [6,"Paul McBeth / Ken Climo"],
      [7,"Paul McBeth / Kristin Tattar"],
      [8,"Eagle McMahon / Simon Lizotte"],
      [9,"Kat Mertsch / Ohn Scoggins"],
      [10,"Eliezra Midtlyng / Emily Weatherman"],
      [11,"Paige Pierce / Kristin Tattar"],
      [12,"Paul Ulibarri / Adam Hammes"]
    ],

    "TI Iconix": [
      [1,"Paul McBeth / Paul Ulibarri / Dylan Cease / Adam Hammes"],
      [2,"Gannon Buhr / Ken Climo / Anthony Barela / Calvin Heimburg"],
      [3,"Gannon Buhr / Simon Lizotte / Eagle McMahon / Calvin Heimburg"],
      [4,"Gannon Buhr / Ezra Robinson / Gavin Babocock / Isaac Robinson / Alden Harris"],
      [5,"Kristin Tattar / Paige Pierce / Ohn Scoggins / Missy Gannon"]
    ],

    "TI Triple Crown": [
      [1,"Ezra Aderhold / Aaron Gossage / Ricky Wysocki"],
      [2,"Anthony Barela / Adam Hammes / Austin Turner"],
      [3,"Ken Climo / Kristin Tattar / Paul McBeth"],
      [4,"Calvin Heimburg / Gannon Buhr / Anthony Barela"],
      [5,"Calvin Heimburg / Kevin Jones / Simon Lizotte"],
      [6,"Jeremy Koling / Nate Sexton / Paul Ulibarri"],
      [7,"Kat Mertsch / Ohn Scoggins / Eveliina Salonen"],
      [8,"Paige Pierce / Kristin Tattar / Missy Gannon"],
      [9,"Cole Redalen / Gannon Buhr / Ty Love"],
      [10,"Joey Temali / Eagle McMahon / Simon Lizotte"]
    ],

    "TI X-Time": [
      [1,"Catrina Allen"],[2,"Eveliina Salonen"],[3,"Gregg Barsby"],[4,"Isaac Robinson"],[5,"James Conrad"],
      [6,"Ken Climo"],[7,"Kristin Tattar"],[8,"Paige Pierce"],[9,"Paige Shue"],[10,"Paul McBeth"],
      [11,"Ricky Wysocki"],[12,"Sarah Hokom"]
    ],

    "TI Holy Shot": [
      [1,"James Conrad"]
    ]
  };
})();

// =========================================================================
// 2026 — DGPT Slabs
// =========================================================================
// The setography page table has 40 named players × Slab City /25 +
// 100% Slab Certified /50 = the Slabs-EXCLUSIVE base set.
// A separate 24-page PDF ('NON-EXCLUSIVE CHECKLIST') is a ledger of ~1,800
// cards held back from prior Brixton products to be slabbed; those are
// additional Slabs cards but not enumerated here per-row (see
// /sets/2026_slabs/ for the source images).
window.ALL_SUBJECTS["2026-dgpt-slabs"] = {
  "Base (Slabs Exclusive)": [
    [1,"Adam Hammes"],[2,"Alden Harris"],[3,"Anniken Steen"],[4,"Anthony Barela"],[5,"Austin Turner"],
    [6,"Cadence Burge"],[7,"Calvin Heimburg"],[8,"Casey White"],[9,"Catrina Allen"],[10,"Chris Dickerson"],
    [11,"Cole Redalen"],[12,"Colten Montgomery"],[13,"Emily Weatherman"],[14,"Erika Stinchcomb"],
    [15,"Eveliina Salonen"],[16,"Ezra Aderhold"],[17,"Ezra Robinson"],[18,"Gannon Buhr"],[19,"Garrett Gurthie"],
    [20,"Gavin Babcock"],[21,"Gavin Rathbun"],[22,"Hanna Huynh"],[23,"Holyn Handley"],[24,"Isaac Robinson"],
    [25,"James Conrad"],[26,"Jeremy Koling"],[27,"Kat Mertsch"],[28,"Kona Montgomery"],[29,"Luke Humphries"],
    [30,"Madison Walker"],[31,"Missy Gannon"],[32,"Ohn Scoggins"],[33,"Paige Pierce"],[34,"Paul McBeth"],
    [35,"Paul Ulibarri"],[36,"Raven Klein"],[37,"Rebecca Cox"],[38,"Ricky Wysocki"],[39,"Simon Lizotte"],
    [40,"Sullivan Tipton"]
  ]
};
