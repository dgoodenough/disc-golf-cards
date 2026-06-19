// 2025 Brixton DGPT Setography data - v2
// Source: https://brixtondiscgolf.com/setography/2025-brixtondgpt-setography/
//
// v2 changes vs. setography images:
//   * Base set: three subjects in the source setography don't exist as actual
//     cards and are removed - Katarina Bjorkas, Jordan Lynds, Morgan Lynds
//     (so #103 = Joona Heinanen, #135 = Morten Brenna, and Zach Melton is #188).
//     Swaps for Caleb/Cale (#26/#27), Daniel Davidsson/Daniel Pfaff/Dani
//     Kleidon (#46-48), Nathaniel Johnson/Nathan Queen (#138/#139),
//     Zach Nash/Zach Melton (#187/#188).
//     Added XL /55 parallel (XL Packs only).
//   * Subject order in subsets other than Base is reproduced from the source
//     setography images. Number-transposition fixes were only verified for
//     the Base set, so Centerpiece (and any other subset) ordering stays as
//     shown in the source.
//   * Spelling normalized across all subsets: Kevin Fodder->Fodrey,
//     Nestori Tukhanen->Tuhkanen, Maria Livamagi->Liivamagi, Cal->Calvin
//     Lonnquist, Chris->Christopher Robbins, Zachary->Zach Nash,
//     Dan->Daniel Pfaff, Gannor->Gannon Buhr, Kona Montomgery->Montgomery,
//     Case->Casey White, Natlie->Natalie Ryan, Jakub Semurad->Semerad.
//
// Subject tuple: [number, name] - or [number, name, options] where options is
// { uncertain: true } for entries representing "one of these two players".

window.SUBSETS = [
  {
    name: "Base",
    totalRun: "/1585",
    subjectsCount: 188,
    topLoader: "35pt",
    oneTouch: "35pt",
    parallels: [
      { name: "Brixton", run: "/195" },
      { name: "DGPT",    run: "/120" },
      { name: "Jomez",   run: "/75"  },
      { name: "Disco",   run: "/50"  },
      { name: "XL",      run: "/55", xlPackOnly: true },
      { name: "Elite",   run: "/25"  },
      { name: "Major",   run: "/10"  }
    ],
    notes: [
      "XL parallel (/55) is only available in XL Packs.",
      "Three subjects from the source setography don't exist as actual cards and are removed here: Katarina Bjorkas, Jordan Lynds, Morgan Lynds. Zach Melton is #188 (not #191).",
      "Setography number errors corrected: #21 Bohdan Bilek / #22 Bo McLaughlin (swapped); #26 Caleb Bruce / #27 Cale Leiviska (swapped); #46 Daniel Davidsson / #47 Daniel Pfaff / #48 Dani Kleidon (reordered); #95 Jennifer Allen / #96 Jennifer Smiley / #97 Jenni Karppinen (reordered); #138 Nathaniel Johnson / #139 Nathan Queen (swapped); #187 Zach Nash / #188 Zach Melton (swapped). Spelling: Kevin Fodrey, Maria Liivamagi, Nestori Tuhkanen."
    ],
    subjects: [
      [1,"Aaron Gossage"],[2,"Abigail Wilson"],[3,"Adam Hammes"],[4,"Aidan Scott"],[5,"AJ Carey"],
      [6,"Albert Tamm"],[7,"Alden Harris"],[8,"Alexis Kerman"],[9,"Alexis Mandujano"],[10,"Ali Smith"],
      [11,"Andrew Marwede"],[12,"Andrew Miranda"],[13,"Andrew Presnell"],[14,"Anneli Tougjas Manniste"],
      [15,"Anniken Steen"],[16,"Anthony Barela"],[17,"Austin Turner"],[18,"Axel Olson"],[19,"Ben Callaway"],
      [20,"Ben Wolff"],[21,"Bohdan Bilek"],[22,"Bo McLaughlin"],[23,"Bradley Williams"],[24,"Braeden Sides"],
      [25,"Cadence Burge"],
      [26,"Caleb Bruce"],[27,"Cale Leiviska"],
      [28,"Calvin Heimburg"],[29,"Calvin Lonnquist"],[30,"Carter Ahrens"],[31,"Casey White"],
      [32,"Catrina Allen"],[33,"Chandler Kramer"],[34,"Chantel Budinsky"],[35,"Chris Clemons"],
      [36,"Chris Dickerson"],[37,"Christopher Robbins"],[38,"Clay Edwards"],[39,"Cole Redalen"],
      [40,"Colin Bryant"],[41,"Colten Montgomery"],[42,"Connor O'Reilly"],[43,"Connor Rock"],
      [44,"Corbin Milchesky"],[45,"Corey Ellis"],
      [46,"Daniel Davidsson"],[47,"Daniel Pfaff"],[48,"Dani Kleidon"],
      [49,"Deann Carey"],[50,"Dennis Augustsson"],[51,"Drew Gibson"],[52,"Eagle McMahon"],
      [53,"Elias Luukkonen"],[54,"Eliezra Midtlyng"],[55,"Elijah Bickel"],[56,"Ella Hansen"],
      [57,"Emerson Keith"],[58,"Emily Weatherman"],[59,"Emma Arp"],[60,"Eric Oakley"],
      [61,"Erika Stinchcomb"],[62,"Evan Scott"],[63,"Evan Smith"],[64,"Eveliina Salonen"],
      [65,"Ezra Aderhold"],[66,"Ezra Robinson"],[67,"Fredy Meza"],[68,"Gannon Buhr"],
      [69,"Garrett Gurthie"],[70,"Gavin Babcock"],[71,"Gavin Phillips"],[72,"Gavin Rathbun"],
      [73,"Grady Shue"],[74,"Gregg Barsby"],[75,"GT Hancock"],[76,"Hailey King"],
      [77,"Hanna Huynh"],[78,"Harper Thompson"],[79,"Heidi Laine"],[80,"Henna Blomroos"],
      [81,"Hjalmar Fredriksson"],[82,"Holly Finley"],[83,"Holyn Handley"],[84,"Isaac Robinson"],
      [85,"Jacob Courtis"],[86,"Jaden Rye"],[87,"Jake Brown"],[88,"Jake Hebenheimer"],
      [89,"Jake Monn"],[90,"Jakub Knapek"],[91,"Jakub Semerad"],[92,"James Conrad"],
      [93,"James Proctor"],[94,"Jared Stoll"],[95,"Jennifer Allen"],[96,"Jennifer Smiley"],
      [97,"Jenni Karppinen"],[98,"Jeremy Koling"],[99,"Jesse Nieminen"],[100,"Jessica Weese"],
      [101,"Joel Freeman"],[102,"Joey Temali"],[103,"Joona Heinanen"],
      [104,"Joseph Anderson"],[105,"Justin Rosak"],[106,"Kaidi Allsalu"],[107,"Kat Mertsch"],
      [108,"Keiti Tatte"],[109,"Kevin Fodrey"],[110,"Kevin Jones"],[111,"Kim Dickerson"],
      [112,"Knut Haland"],[113,"Kona Montgomery"],[114,"Kristian Kuoksa"],[115,"Kristin Latt"],
      [116,"Leah Tsinajinnie"],[117,"Lenni Kemppainen"],[118,"Linus Carlsson"],[119,"Lisa Fajkus"],
      [120,"Luke Bayne"],[121,"Luke Humphries"],[122,"Luke Samson"],[123,"Luke Taylor"],
      [124,"Lykke Lorentzen"],[125,"Macie Velediaz"],[126,"Madison Walker"],[127,"Maria Liivamagi"],
      [128,"Maria Oliva"],[129,"Mason Ford"],[130,"Matt Bell"],[131,"Matt Orum"],
      [132,"Mauri Villmann"],[133,"Micah Groth"],[134,"Missy Gannon"],[135,"Morten Brenna"],
      [136,"Natalie Ryan"],[137,"Nate Sexton"],[138,"Nathaniel Johnson"],[139,"Nathan Queen"],
      [140,"Nestori Tuhkanen"],[141,"Nicholas Duran"],[142,"Nikko Locastro"],[143,"Niklas Anttila"],
      [144,"Nina Guerrero"],[145,"Noah Meintsma"],[146,"Ohn Scoggins"],[147,"Onni Arminen"],
      [148,"Paige Pierce"],[149,"Paige Shue"],[150,"Parker Welck"],[151,"Paul Krans"],
      [152,"Paul McBeth"],[153,"Paul Oman"],[154,"Paul Ulibarri"],[155,"Rachel Turton"],
      [156,"Randy Dueck"],[157,"Rasmus Tuominen"],[158,"Raven Klein"],[159,"Raven Newsom"],
      [160,"Rebecca Cox"],[161,"Rebecca Minnick"],[162,"Ricky Wysocki"],[163,"Robert Burridge"],
      [164,"Roland Kour"],[165,"Ryan Mulder"],[166,"Sai Ananda"],[167,"Samuel Hanninen"],
      [168,"Sarah Hokom"],[169,"Scott Stokely"],[170,"Sheliemae Lei"],[171,"Silas Schultz"],
      [172,"Silva Saarinen"],[173,"Simon Lizotte"],[174,"Sofia Donnecke"],[175,"Sullivan Tipton"],
      [176,"Teemu Talkainen"],[177,"Thomas Gilbert"],[178,"Tony Moe Reiss"],[179,"Trevon Crowe"],
      [180,"Tristan Tanner"],[181,"Tuomas Hyytiainen"],[182,"Ty Love"],[183,"Vaino Makela"],
      [184,"Valerie Mandujano"],[185,"Violet Main"],[186,"Zach Arlinghaus"],[187,"Zach Nash"],
      [188,"Zach Melton"]
    ]
  },

  {
    name: "Miami",
    totalRun: "/250",
    subjectsCount: 46,
    topLoader: "Standard (35pt)",
    oneTouch: "Standard (35pt)",
    parallels: [
      { name: "Midnight",    run: "/25" },
      { name: "Base Lux",    run: "/10" },
      { name: "Midnight Lux", run: "/5" }
    ],
    subjects: [
      [1,"Aaron Gossage"],[2,"Adam Hammes"],[3,"Andrew Presnell"],[4,"Anniken Steen"],[5,"Anthony Barela"],
      [6,"Cadence Burge"],[7,"Calvin Heimburg"],[8,"Casey White"],[9,"Chris Dickerson"],[10,"Cole Redalen"],
      [11,"Corey Ellis"],[12,"Eagle McMahon"],[13,"Ella Hansen"],[14,"Evan Smith"],[15,"Eveliina Salonen"],
      [16,"Ezra Aderhold"],[17,"Ezra Robinson"],[18,"Gannon Buhr"],[19,"Garrett Gurthie"],[20,"Gavin Babcock"],
      [21,"Gavin Rathbun"],[22,"Gregg Barsby"],[23,"Hailey King"],[24,"Holyn Handley"],[25,"Isaac Robinson"],
      [26,"James Conrad"],[27,"James Proctor"],[28,"Jennifer Allen"],[29,"Jeremy Koling"],[30,"Joseph Anderson"],
      [31,"Kat Mertsch"],[32,"Kevin Jones"],[33,"Kristin Latt"],[34,"Luke Humphries"],[35,"Luke Taylor"],
      [36,"Matt Orum"],[37,"Missy Gannon"],[38,"Niklas Anttila"],[39,"Ohn Scoggins"],[40,"Paige Pierce"],
      [41,"Paul McBeth"],[42,"Paul Ulibarri"],[43,"Rebecca Cox"],[44,"Ricky Wysocki"],[45,"Silva Saarinen"],
      [46,"Simon Lizotte"]
    ]
  },

  {
    name: "Rank & File",
    totalRun: "/400",
    subjectsCount: 35,
    topLoader: "Standard (35pt)",
    oneTouch: "Standard (35pt)",
    parallels: [
      { name: "Shimmer", run: "/50" }
    ],
    subjects: [
      [1,"Aaron Gossage"],[2,"Adam Hammes"],[3,"Andrew Marwede"],[4,"Anniken Steen"],[5,"Anthony Barela"],
      [6,"Cadence Burge"],[7,"Calvin Heimburg"],[8,"Catrina Allen"],[9,"Chris Dickerson"],[10,"Cole Redalen"],
      [11,"Corey Ellis"],[12,"Ella Hansen"],[13,"Evan Smith"],[14,"Eveliina Salonen"],[15,"Ezra Aderhold"],
      [16,"Ezra Robinson"],[17,"Gannon Buhr"],[18,"Gavin Babcock"],[19,"Hanna Huynh"],[20,"Holyn Handley"],
      [21,"Isaac Robinson"],[22,"Kat Mertsch"],[23,"Kristin Latt"],[24,"Kyle Klein"],
      [25,"Missy Gannon"],[26,"Niklas Anttila"],[27,"Ohn Scoggins"],[28,"Paige Pierce"],[29,"Paul McBeth"],
      [30,"Rebecca Cox"],[31,"Ricky Wysocki"],[32,"Silva Saarinen"],[33,"Simon Lizotte"],[34,"Sullivan Tipton"],
      [35,"Valerie Mandujano"]
    ]
  },

  {
    name: "Silo",
    totalRun: "/400",
    subjectsCount: 24,
    topLoader: "Standard (35pt)",
    oneTouch: "Standard (35pt)",
    parallels: [
      { name: "Shimmer", run: "/50" }
    ],
    subjects: [
      [1,"Adam Hammes"],[2,"Anniken Steen"],[3,"Anthony Barela"],[4,"Calvin Heimburg"],[5,"Catrina Allen"],
      [6,"Eagle McMahon"],[7,"Ella Hansen"],[8,"Ezra Aderhold"],[9,"Ezra Robinson"],[10,"Gannon Buhr"],
      [11,"Holyn Handley"],[12,"Isaac Robinson"],[13,"James Conrad"],[14,"Joseph Anderson"],[15,"Kat Mertsch"],
      [16,"Kristin Latt"],[17,"Missy Gannon"],[18,"Niklas Anttila"],[19,"Ohn Scoggins"],[20,"Paige Pierce"],
      [21,"Paul McBeth"],[22,"Ricky Wysocki"],[23,"Silva Saarinen"],[24,"Simon Lizotte"]
    ]
  },

  {
    name: "Villains",
    totalRun: "/250",
    subjectsCount: 20,
    topLoader: "Standard (35pt)",
    oneTouch: "Standard (35pt)",
    parallels: [
      { name: "Gold",    run: "/25" },
      { name: "Lux",     run: "/10" },
      { name: "Gold Lux", run: "/5" }
    ],
    subjects: [
      [1,"Andrew Presnell"],[2,"Anniken Steen"],[3,"Anthony Barela"],[4,"Calvin Heimburg"],[5,"Ella Hansen"],
      [6,"Emily Weatherman"],[7,"Eveliina Salonen"],[8,"Gannon Buhr"],[9,"Holyn Handley"],[10,"Isaac Robinson"],
      [11,"James Proctor"],[12,"Joseph Anderson"],[13,"Kristin Latt"],[14,"Missy Gannon"],[15,"Niklas Anttila"],
      [16,"Ohn Scoggins"],[17,"Paige Pierce"],[18,"Ricky Wysocki"],[19,"Silva Saarinen"],[20,"Simon Lizotte"]
    ]
  },

  {
    name: "Wish You Were Here",
    totalRun: "/400",
    subjectsCount: 50,
    topLoader: "Standard (35pt)",
    oneTouch: "Standard (35pt)",
    parallels: [
      { name: "Cosmic", run: "/50" }
    ],
    subjects: [
      [1,"Aaron Gossage"],[2,"Adam Hammes"],[3,"Alden Harris"],[4,"Ali Smith"],[5,"Andrew Marwede"],
      [6,"Anniken Steen"],[7,"Anthony Barela"],[8,"Austin Turner"],[9,"Cadence Burge"],[10,"Calvin Heimburg"],
      [11,"Casey White"],[12,"Catrina Allen"],[13,"Chris Dickerson"],[14,"Cole Redalen"],[15,"Corey Ellis"],
      [16,"Deann Carey"],[17,"Eagle McMahon"],[18,"Ella Hansen"],[19,"Eric Oakley"],[20,"Evan Smith"],
      [21,"Eveliina Salonen"],[22,"Ezra Aderhold"],[23,"Ezra Robinson"],[24,"Gannon Buhr"],[25,"Garrett Gurthie"],
      [26,"Gregg Barsby"],[27,"Hailey King"],[28,"Henna Blomroos"],[29,"Holyn Handley"],[30,"Isaac Robinson"],
      [31,"James Conrad"],[32,"James Proctor"],[33,"Jennifer Allen"],[34,"Jeremy Koling"],[35,"Joseph Anderson"],
      [36,"Kat Mertsch"],[37,"Kristin Latt"],[38,"Luke Humphries"],[39,"Macie Velediaz"],
      [40,"Madison Walker"],[41,"Matt Orum"],[42,"Missy Gannon"],[43,"Niklas Anttila"],[44,"Ohn Scoggins"],
      [45,"Paige Pierce"],[46,"Paul McBeth"],[47,"Rebecca Cox"],[48,"Ricky Wysocki"],[49,"Silva Saarinen"],
      [50,"Simon Lizotte"]
    ]
  },

  {
    name: "DGPT All-Stars",
    totalRun: "/500",
    subjectsCount: 8,
    topLoader: "Standard (35pt)",
    oneTouch: "Standard (35pt)",
    parallels: [
      { name: "Shimmer", run: "/50" }
    ],
    single: true,
    subjects: [
      [1,"Eveliina Salonen / Paige Pierce / Ella Hansen"],
      [2,"Ohn Scoggins / Anniken Steen / Silva Saarinen"],
      [3,"Henna Blomroos / Missy Gannon / Holyn Handley"],
      [4,"Kat Mertsch / Rebecca Cox / Hailey King"],
      [5,"James Proctor / Joseph Anderson / Ricky Wysocki"],
      [6,"Calvin Heimburg / Matt Orum / Gannon Buhr"],
      [7,"Paul McBeth / Anthony Barela / Isaac Robinson"],
      [8,"Ezra Robinson / Chris Dickerson / Niklas Anttila"]
    ],
    notes: ["Numbered 1-4 = FPO trios, 5-8 = MPO trios."]
  },

  {
    name: "Centerpiece - Fabric",
    totalRun: "/20",
    subjectsCount: 142,
    topLoader: "79pt",
    oneTouch: "75pt",
    parallels: [
      { name: "Gold", run: "/5" }
    ],
    notes: [
      "Spelling normalized: Calvin Lonnquist (was Cal), Christopher Robbins (was Chris), Daniel Pfaff (was Dan), Zach Nash (was Zachary). Subject order otherwise reproduced as-shown from the source list."
    ],
    subjects: [
      [1,"Aaron Gossage"],[2,"Abigail Wilson"],[3,"Adam Hammes"],[4,"Aidan Scott"],[5,"AJ Carey"],
      [6,"Albert Tamm"],[7,"Alden Harris"],[8,"Alexis Kerman"],[9,"Ali Smith"],[10,"Andrew Marwede"],
      [11,"Andrew Miranda"],[12,"Andrew Presnell"],[13,"Anneli Tougjas Manniste"],[14,"Anniken Steen"],
      [15,"Anthony Barela"],[16,"Austin Turner"],[17,"Ben Callaway"],[18,"Ben Wolff"],[19,"Bohdan Bilek"],
      [20,"Bo McLaughlin"],[21,"Bradley Williams"],[22,"Braeden Sides"],[23,"Cadence Burge"],[24,"Caleb Bruce"],
      [25,"Cale Leiviska"],[26,"Calvin Lonnquist"],[27,"Calvin Heimburg"],[28,"Carter Ahrens"],[29,"Casey White"],
      [30,"Catrina Allen"],[31,"Chandler Kramer"],[32,"Chantel Budinsky"],[33,"Chris Clemons"],[34,"Chris Dickerson"],
      [35,"Christopher Robbins"],[36,"Cole Redalen"],[37,"Colten Montgomery"],
      [38,"Connor O'Reilly"],[39,"Connor Rock"],[40,"Corbin Milchesky"],[41,"Corey Ellis"],
      [42,"Daniel Davidsson"],[43,"Dani Kleidon"],[44,"Daniel Pfaff"],
      [45,"Deann Carey"],[46,"Drew Gibson"],[47,"Eagle McMahon"],
      [48,"Eliezra Midtlyng"],[49,"Elijah Bickel"],[50,"Ella Hansen"],[51,"Emerson Keith"],[52,"Emily Weatherman"],
      [53,"Emma Arp"],[54,"Eric Oakley"],[55,"Erika Stinchcomb"],[56,"Eveliina Salonen"],[57,"Ezra Aderhold"],
      [58,"Ezra Robinson"],[59,"Gannon Buhr"],[60,"Garrett Gurthie"],[61,"Gavin Babcock"],[62,"Gavin Phillips"],
      [63,"Gavin Rathbun"],[64,"Gregg Barsby"],[65,"GT Hancock"],[66,"Hailey King"],[67,"Hanna Huynh"],
      [68,"Harper Thompson"],[69,"Holly Finley"],[70,"Holyn Handley"],[71,"Isaac Robinson"],[72,"Jaden Rye"],
      [73,"Jake Hebenheimer"],[74,"Jake Monn"],
      [75,"Jake Wolff"],[76,"Jakub Knapek"],[77,"Jakub Semerad"],[78,"James Conrad"],[79,"James Proctor"],
      [80,"Jared Stoll"],
      [81,"Jennifer Allen"],[82,"Jennifer Smiley"],[83,"Jenni Karppinen"],
      [84,"Jesse Nieminen"],
      [85,"Jessica Weese"],[86,"Joel Freeman"],[87,"Joey Temali"],[88,"Joona Heinanen"],[89,"Jordan Lynds"],
      [90,"Joseph Anderson"],[91,"Justin Rosak"],[92,"Kaidi Allsalu"],[93,"Kat Mertsch"],[94,"Keiti Tatte"],
      [95,"Kevin Fodrey"],[96,"Kevin Jones"],[97,"Kona Montgomery"],[98,"Kristin Latt"],[99,"Kyle Klein"],
      [100,"Leah Tsinajinnie"],[101,"Lisa Fajkus"],[102,"Luke Humphries"],[103,"Luke Samson"],[104,"Luke Taylor"],
      [105,"Lykke Lorentzen"],[106,"Madison Walker"],[107,"Maria Liivamagi"],[108,"Maria Oliva"],[109,"Mason Ford"],
      [110,"Matt Bell"],[111,"Matt Orum"],
      [112,"Micah Groth"],[113,"Missy Gannon"],[114,"Morgan Lynds"],[115,"Natalie Ryan"],[116,"Nate Sexton"],
      [117,"Nathaniel Johnson"],[118,"Nestori Tuhkanen"],[119,"Nikko Locastro"],[120,"Niklas Anttila"],
      [121,"Ohn Scoggins"],[122,"Onni Arminen"],[123,"Paige Pierce"],[124,"Paige Shue"],[125,"Parker Welck"],
      [126,"Paul Krans"],[127,"Paul Ulibarri"],[128,"Raven Klein"],[129,"Raven Newsom"],[130,"Rebecca Cox"],
      [131,"Ricky Wysocki"],[132,"Robert Burridge"],[133,"Ryan Mulder"],[134,"Sai Ananda"],[135,"Sarah Hokom"],
      [136,"Simon Lizotte"],[137,"Sullivan Tipton"],[138,"Thomas Gilbert"],[139,"Ty Love"],[140,"Vaino Makela"],
      [141,"Valerie Mandujano"],[142,"Zach Nash"]
    ]
  },

  {
    name: "Centerpiece - Plastic",
    totalRun: "/20",
    subjectsCount: 137,
    topLoader: "138pt",
    oneTouch: "130pt",
    parallels: [
      { name: "Gold", run: "/5" }
    ],
    notes: [
      "Spelling normalized: Calvin Lonnquist (was Cal), Christopher Robbins (was Chris), Natalie Ryan (was Natlie), Zach Nash (was Zachary). Subject order otherwise reproduced as-shown from the source list.",
      "Source list contains a duplicate #56 (Eveliina Salonen and Ezra Aderhold). Reproduced as-shown."
    ],
    subjects: [
      [1,"Aaron Gossage"],[2,"Abigail Wilson"],[3,"Adam Hammes"],[4,"Aidan Scott"],[5,"AJ Carey"],
      [6,"Albert Tamm"],[7,"Alden Harris"],[8,"Alexis Kerman"],[9,"Ali Smith"],[10,"Andrew Marwede"],
      [11,"Andrew Miranda"],[12,"Andrew Presnell"],[13,"Anneli Tougjas Manniste"],[14,"Anniken Steen"],
      [15,"Anthony Barela"],[16,"Austin Turner"],[17,"Ben Callaway"],[18,"Ben Wolff"],[19,"Bohdan Bilek"],
      [20,"Bo McLaughlin"],[21,"Bradley Williams"],[22,"Braeden Sides"],[23,"Cadence Burge"],[24,"Caleb Bruce"],
      [25,"Cale Leiviska"],[26,"Calvin Heimburg"],[27,"Calvin Lonnquist"],[28,"Carter Ahrens"],[29,"Casey White"],
      [30,"Catrina Allen"],[31,"Chandler Kramer"],[32,"Chantel Budinsky"],[33,"Chris Clemons"],[34,"Chris Dickerson"],
      [35,"Christopher Robbins"],[36,"Cole Redalen"],[37,"Colten Montgomery"],
      [38,"Connor O'Reilly"],[39,"Connor Rock"],[40,"Corbin Milchesky"],[41,"Corey Ellis"],[42,"Daniel Davidsson"],
      [43,"Daniel Pfaff"],[44,"Dani Kleidon"],[45,"Deann Carey"],[46,"Drew Gibson"],[47,"Eagle McMahon"],
      [48,"Eliezra Midtlyng"],[49,"Elijah Bickel"],[50,"Ella Hansen"],[51,"Emerson Keith"],[52,"Emily Weatherman"],
      [53,"Emma Arp"],[54,"Eric Oakley"],[55,"Erika Stinchcomb"],[56,"Eveliina Salonen"],[56,"Ezra Aderhold"],
      [57,"Ezra Robinson"],[58,"Gannon Buhr"],[59,"Garrett Gurthie"],[60,"Gavin Babcock"],[61,"Gavin Phillips"],
      [62,"Gavin Rathbun"],[63,"Gregg Barsby"],[64,"GT Hancock"],[65,"Hailey King"],[66,"Harper Thompson"],
      [67,"Holly Finley"],[68,"Holyn Handley"],[69,"Isaac Robinson"],[70,"Jaden Rye"],[71,"Jake Monn"],
      [72,"Jake Wolff"],[73,"Jakub Knapek"],
      [74,"Jakub Semerad"],[75,"James Conrad"],[76,"James Proctor"],[77,"Jared Stoll"],
      [78,"Jennifer Allen"],[79,"Jennifer Smiley"],[80,"Jenni Karppinen"],
      [81,"Jesse Nieminen"],[82,"Jessica Weese"],[83,"Joel Freeman"],
      [84,"Joona Heinanen"],[85,"Jordan Lynds"],[86,"Joseph Anderson"],[87,"Justin Rosak"],[88,"Kaidi Allsalu"],
      [89,"Kat Mertsch"],[90,"Keiti Tatte"],[91,"Kevin Fodrey"],[92,"Kevin Jones"],[93,"Kona Montgomery"],
      [94,"Kristin Latt"],[95,"Kyle Klein"],[96,"Leah Tsinajinnie"],[97,"Lisa Fajkus"],[98,"Luke Humphries"],
      [99,"Luke Samson"],[100,"Luke Taylor"],[101,"Lykke Lorentzen"],[102,"Madison Walker"],[103,"Maria Liivamagi"],
      [104,"Maria Oliva"],[105,"Mason Ford"],[106,"Micah Groth"],[107,"Missy Gannon"],[108,"Morgan Lynds"],
      [109,"Natalie Ryan"],[110,"Nate Sexton"],
      [111,"Nathaniel Johnson"],[112,"Nestori Tuhkanen"],[113,"Nikko Locastro"],[114,"Niklas Anttila"],
      [115,"Ohn Scoggins"],[116,"Onni Arminen"],[117,"Paige Pierce"],[118,"Paige Shue"],[119,"Parker Welck"],
      [120,"Paul Krans"],[121,"Paul McBeth"],[122,"Paul Ulibarri"],[123,"Raven Klein"],[124,"Raven Newsom"],
      [125,"Rebecca Cox"],[126,"Ricky Wysocki"],[127,"Robert Burridge"],[128,"Ryan Mulder"],[129,"Sai Ananda"],
      [130,"Sarah Hokom"],[131,"Simon Lizotte"],[132,"Sullivan Tipton"],[133,"Thomas Gilbert"],[134,"Ty Love"],
      [135,"Vaino Makela"],[136,"Valerie Mandujano"],[137,"Zach Nash"]
    ]
  },

  {
    name: "Collexions - Fabric",
    totalRun: "/15",
    subjectsCount: 25,
    topLoader: "79pt",
    oneTouch: "75pt",
    parallels: [
      { name: "Gold", run: "/5" }
    ],
    single: true,
    subjects: [
      [1,"Ezra Aderhold / Aaron Gossage"],[2,"Paige Shue / Catrina Allen"],[3,"Sai Ananda / Rebecca Cox"],
      [4,"Isaac Robinson / Ezra Robinson"],[5,"Niklas Anttila / Adam Hammes"],[6,"Anthony Barela / Ricky Wysocki"],
      [7,"Gregg Barsby / Luke Humphries"],[8,"Calvin Heimburg / Gannon Buhr"],[9,"Cadence Burge / Ella Hansen"],
      [10,"Luke Taylor / Robert Burridge"],[11,"Ben Callaway / Chris Dickerson"],[12,"Kat Mertsch / Deann Carey"],
      [13,"Erika Stinchcomb / Maria Oliva"],[14,"Holyn Handley / Missy Gannon"],[15,"Chris Clemons / Hanna Huynh"],
      [16,"Alden Harris / Sullivan Tipton"],[17,"Kristin Latt / Paige Pierce"],[18,"Simon Lizotte / Casey White"],
      [19,"Matt Orum / Nikko Locastro"],[20,"Vaino Makela / Jakub Semerad"],[21,"Gavin Rathbun / Andrew Marwede"],
      [22,"Eveliina Salonen / Ohn Scoggins"],[23,"Parker Welck / Paul Ulibarri"],[24,"Braeden Sides / Cole Redalen"],
      [25,"Anniken Steen / Keiti Tatte"]
    ]
  },

  {
    name: "Collexions - Plastic",
    totalRun: "/15",
    subjectsCount: 25,
    topLoader: "138pt",
    oneTouch: "130pt",
    parallels: [
      { name: "Gold", run: "/5" }
    ],
    single: true,
    subjects: [
      [1,"Ezra Aderhold / Aaron Gossage"],[2,"Paige Pierce / Catrina Allen"],[3,"Kyle Klein / Joseph Anderson"],
      [4,"Vaino Makela / Niklas Anttila"],[5,"Adam Hammes / Anthony Barela"],[6,"Gregg Barsby / Matt Orum"],
      [7,"Isaac Robinson / Gannon Buhr"],[8,"Anniken Steen / Cadence Burge"],[9,"Deann Carey / AJ Carey"],
      [10,"Kevin Jones / James Conrad"],[11,"Rebecca Cox / Kat Mertsch"],[12,"Chris Dickerson / Calvin Heimburg"],
      [13,"Andrew Presnell / Corey Ellis"],[14,"Mason Ford / Valerie Mandujano"],[15,"Missy Gannon / Paige Shue"],
      [16,"Jessica Gurthie / Garrett Gurthie"],[17,"Kristin Latt / Holyn Handley"],[18,"Ella Hansen / James Proctor"],
      [19,"Luke Humphries / Gavin Rathbun"],[20,"Albert Tamm / Simon Lizotte"],[21,"Jake Monn / Connor Rock"],
      [22,"Luke Taylor / Cole Redalen"],[23,"Ohn Scoggins / Eveliina Salonen"],
      [24,"Madison Walker / Erika Stinchcomb"],[25,"Paul Ulibarri / Ricky Wysocki"]
    ]
  },

  {
    name: "DGPT Signature Series",
    totalRun: "/60",
    subjectsCount: 109,
    topLoader: "Standard (35pt)",
    oneTouch: "Standard (35pt)",
    parallels: [
      { name: "Gold", run: "/10" }
    ],
    notes: ["Source list skips numbers 33, 86, 110 - reproduced as-shown."],
    subjects: [
      [1,"Aaron Gossage"],[2,"Adam Hammes"],[3,"AJ Carey"],[4,"Albert Tamm"],[5,"Alden Harris"],
      [6,"Alexis Kerman"],[7,"Ali Smith"],[8,"Andrew Marwede"],[9,"Andrew Presnell"],[10,"Anniken Steen"],
      [11,"Anthony Barela"],[12,"Ben Callaway"],[13,"Bradley Williams"],[14,"Cadence Burge"],[15,"Cale Leiviska"],
      [16,"Calvin Heimburg"],[17,"Carter Ahrens"],[18,"Casey White"],[19,"Catrina Allen"],[20,"Chandler Kramer"],
      [21,"Chantel Budinsky"],[22,"Chris Clemons"],[23,"Chris Dickerson"],[24,"Cole Redalen"],[25,"Colten Montgomery"],
      [26,"Connor O'Reilly"],[27,"Corey Ellis"],[28,"Dani Kleidon"],
      [29,"Deann Carey"],[30,"Drew Gibson"],[31,"Eagle McMahon"],[32,"Ella Hansen"],[34,"Eric Oakley"],
      [35,"Erika Stinchcomb"],[36,"Evan Scott"],[37,"Evan Smith"],[38,"Eveliina Salonen"],[39,"Ezra Aderhold"],
      [40,"Ezra Robinson"],[41,"Fredy Meza"],[42,"Gannon Buhr"],[43,"Garrett Gurthie"],[44,"Gavin Babcock"],
      [45,"Gavin Phillips"],[46,"Gavin Rathbun"],[47,"Grady Shue"],[48,"Gregg Barsby"],[49,"GT Hancock"],
      [50,"Hailey King"],[51,"Hanna Huynh"],[52,"Henna Blomroos"],[53,"Holyn Handley"],[54,"Isaac Robinson"],
      [55,"Jacob Courtis"],[56,"Jaden Rye"],[57,"Jake Monn"],
      [58,"Jakub Semerad"],[59,"James Conrad"],[60,"James Proctor"],[61,"Jennifer Allen"],[62,"Jeremy Koling"],
      [63,"Jessica Weese"],[64,"Joel Freeman"],[65,"Jordan Lynds"],[66,"Kat Mertsch"],[67,"Keiti Tatte"],
      [68,"Kevin Jones"],[69,"Kona Montgomery"],[70,"Kristin Latt"],[71,"Leah Tsinajinnie"],[72,"Linus Carlsson"],
      [73,"Lisa Fajkus"],[74,"Luke Humphries"],[75,"Luke Samson"],[76,"Luke Taylor"],[77,"Lykke Lorentzen"],
      [78,"Macie Velediaz"],[79,"Madison Walker"],[80,"Maria Oliva"],[81,"Mason Ford"],[82,"Matt Bell"],
      [83,"Matt Orum"],[84,"Missy Gannon"],[85,"Morgan Lynds"],
      [87,"Nate Sexton"],[88,"Nathan Queen"],[89,"Nikko Locastro"],[90,"Niklas Anttila"],[91,"Nina Guerrero"],
      [92,"Noah Meintsma"],[93,"Ohn Scoggins"],[94,"Paige Pierce"],[95,"Paige Shue"],[96,"Parker Welck"],
      [97,"Paul McBeth"],[98,"Paul Oman"],[99,"Paul Ulibarri"],[100,"Raven Newsom"],[101,"Rebecca Cox"],
      [102,"Ricky Wysocki"],[103,"Robert Burridge"],[104,"Sai Ananda"],[105,"Sarah Hokom"],[106,"Silas Schultz"],
      [107,"Simon Lizotte"],[108,"Thomas Gilbert"],[109,"Tristan Tanner"],[111,"Zach Arlinghaus"],[112,"Zach Melton"]
    ]
  },

  {
    name: "Rookie Showcase",
    totalRun: "/200",
    subjectsCount: 38,
    topLoader: "Standard (35pt)",
    oneTouch: "Standard (35pt)",
    parallels: [
      { name: "Gold", run: "/25" }
    ],
    notes: ["Source list skips numbers 13, 17, 18, 20, 34, 38, 42, 45 - reproduced as-shown."],
    subjects: [
      [1,"Abigail Wilson"],[2,"Axel Olson"],[3,"Bo McLaughlin"],[4,"Bohdan Bilek"],[5,"Caleb Bruce"],
      [6,"Calvin Lonnquist"],[7,"Christopher Robbins"],[8,"Colin Bryant"],[9,"Corbin Milchesky"],
      [10,"Daniel Davidsson"],[11,"Daniel Pfaff"],[12,"Dennis Augustsson"],[14,"Eliezra Midtlyng"],
      [15,"Emma Arp"],[16,"Emily Weatherman"],[19,"Jennifer Smiley"],[21,"Jesse Nieminen"],[22,"Kaidi Allsalu"],
      [23,"Katarina Bjorkas"],[24,"Kevin Fodrey"],[25,"Kim Dickerson"],[26,"Kristian Kuoksa"],[27,"Lenni Kemppainen"],
      [28,"Luke Bayne"],[29,"Maria Liivamagi"],[30,"Mauri Villmann"],[31,"Morten Brenna"],[32,"Nestori Tuhkanen"],
      [33,"Nicholas Duran"],[35,"Paul Krans"],[36,"Rachel Turton"],[37,"Randy Dueck"],[39,"Rebecca Minnick"],
      [40,"Roland Kour"],[41,"Ryan Mulder"],[43,"Sheliemae Lei"],[44,"Sofia Donnecke"],[46,"Tony Moe Reiss"]
    ]
  },

  {
    name: "Remember the Name",
    totalRun: "/200",
    subjectsCount: 17,
    topLoader: "Standard (35pt)",
    oneTouch: "Standard (35pt)",
    parallels: [
      { name: "Gold", run: "/25" }
    ],
    notes: ["Source list skips numbers 13 and 18 - reproduced as-shown."],
    subjects: [
      [1,"Andrew Miranda"],[2,"Austin Turner"],[3,"Braeden Sides"],[4,"Cadence Burge"],[5,"Connor Rock"],
      [6,"Evan Smith"],[7,"Gavin Phillips"],[8,"Harper Thompson"],[9,"Jake Hebenheimer"],[10,"Jared Stoll"],
      [11,"Joey Temali"],[12,"Joona Heinanen"],[14,"Luke Taylor"],[15,"Micah Groth"],[16,"Raven Klein"],
      [17,"Sullivan Tipton"],[19,"Zach Nash"]
    ]
  },

  {
    name: "Brixton Elite",
    totalRun: "/50",
    subjectsCount: 24,
    topLoader: "Standard (35pt)",
    oneTouch: "Standard (35pt)",
    parallels: [
      { name: "Gold", run: "/10" }
    ],
    notes: ["Spelling normalized: Gannon Buhr (was Gannor)."],
    subjects: [
      [1,"Adam Hammes"],[2,"Anniken Steen"],[3,"Anthony Barela"],[4,"Cadence Burge"],[5,"Calvin Heimburg"],
      [6,"Casey White"],[7,"Ella Hansen"],[8,"Evan Smith"],[9,"Eveliina Salonen"],[10,"Ezra Robinson"],
      [11,"Gannon Buhr"],[12,"Hailey King"],[13,"Henna Blomroos"],[14,"Holyn Handley"],[15,"Isaac Robinson"],
      [16,"Kat Mertsch"],[17,"Kristin Latt"],[18,"Matt Orum"],[19,"Missy Gannon"],[20,"Niklas Anttila"],
      [21,"Ohn Scoggins"],[22,"Paige Pierce"],[23,"Paul McBeth"],[24,"Ricky Wysocki"]
    ]
  },

  {
    name: "Collabs",
    totalRun: "/25",
    subjectsCount: 23,
    topLoader: "Standard (35pt)",
    oneTouch: "Standard (35pt)",
    parallels: [
      { name: "Gold", run: "/10" }
    ],
    single: true,
    notes: [
      "Source list skips #17 - reproduced as-shown.",
      "Spelling normalized: #13 Kona Montgomery (was Montomgery), #23 Casey White (was Case)."
    ],
    subjects: [
      [1,"Aaron Gossage / Ezra Aderhold"],[2,"AJ Carey / Deann Carey"],
      [3,"Sullivan Tipton / Gavin Babcock"],[4,"Kevin Jones / Luke Humphries"],
      [5,"Paige Shue / Grady Shue"],[6,"Zach Melton / Zach Arlinghaus"],
      [7,"Matt Bell / Andrew Marwede"],[8,"Parker Welck / Austin Turner"],
      [9,"Raven Klein / Macie Velediaz"],[10,"Maria Oliva / Erika Stinchcomb"],
      [11,"Mason Ford / Connor O'Reilly"],[12,"Nathan Queen / Rebecca Cox"],
      [13,"Kona Montgomery / Colten Montgomery"],[14,"Connor Rock / Gavin Phillips"],
      [15,"Silas Schultz / Joseph Anderson"],[16,"Jeremy Koling / Nate Sexton"],
      [18,"Garrett Gurthie / Gregg Barsby"],[19,"Jake Monn / Evan Scott"],
      [20,"Jessica Weese / Lisa Fajkus"],[21,"Holly Finley / Hailey King"],
      [22,"Luke Taylor / Robert Burridge"],[23,"Colten Montgomery / Casey White"],
      [24,"Ben Callaway / Zach Melton"]
    ]
  },

  {
    name: "Champ Certified Collabs",
    totalRun: "/12",
    subjectsCount: 12,
    topLoader: null,
    oneTouch: null,
    parallels: [],
    notes: ["No parallels listed for this subset - only the base /12 card."],
    subjects: [
      [1,"Cale Leiviska"],[2,"Calvin Heimburg"],[3,"Chris Dickerson"],
      [4,"Ezra Aderhold"],[5,"Garrett Gurthie"],[6,"Gregg Barsby"],
      [7,"Missy Gannon"],[8,"Paige Pierce"],[9,"Paul Ulibarri"],
      [10,"Paul McBeth"],[11,"Ricky Wysocki"],[12,"Simon Lizotte"]
    ]
  },

  {
    name: "Rookie Collabs",
    totalRun: "/25",
    subjectsCount: 10,
    topLoader: null,
    oneTouch: null,
    parallels: [
      { name: "Gold", run: "/5" }
    ],
    single: true,
    notes: ["Source labels parallel as 'Remember the Name - Parallels: Gold /5' (apparent labeling error); treating as Rookie Collabs Gold /5."],
    subjects: [
      [1,"Jennifer Smiley / Emma Arp"],[2,"Christopher Robbins / Caleb Bruce"],
      [3,"Corbin Milchesky / Colin Bryant"],[4,"Eliezra Midtlyng / Sofia Donnecke"],
      [5,"Randy Dueck / Axel Olson"],[6,"Nicholas Duran / Ryan Mulder"],
      [7,"Jesse Nieminen / Paul Krans"],[8,"Rebecca Minnick / Sheliemae Lei"],
      [9,"Bo McLaughlin / Calvin Lonnquist"],[10,"Emily Weatherman / Abigail Wilson"]
    ]
  },

  {
    name: "Specialty",
    totalRun: "/10",
    subjectsCount: 2,
    topLoader: null,
    oneTouch: null,
    parallels: [
      { name: "One of One", run: "/1" }
    ],
    single: true,
    notes: ["Ohnstoppable features Ohn Scoggins."],
    subjects: [
      [null,"Ohnstoppable",{playerHint:"Ohn Scoggins"}],
      [null,"Arrival"]
    ]
  },

  {
    name: "XL Auto",
    totalRun: "/20",
    subjectsCount: 97,
    topLoader: "Standard (35pt)",
    oneTouch: "Standard (35pt)",
    parallels: [
      { name: "Gold", run: "/5" }
    ],
    notes: ["Source list skips numbers 31, 78, 98 - reproduced as-shown."],
    subjects: [
      [1,"Aaron Gossage"],[2,"Adam Hammes"],[3,"AJ Carey"],[4,"Albert Tamm"],[5,"Alden Harris"],
      [6,"Ali Smith"],[7,"Andrew Marwede"],[8,"Andrew Presnell"],[9,"Anniken Steen"],[10,"Anthony Barela"],
      [11,"Ben Callaway"],[12,"Bradley Williams"],[13,"Cadence Burge"],[14,"Calvin Heimburg"],[15,"Carter Ahrens"],
      [16,"Casey White"],[17,"Catrina Allen"],[18,"Chandler Kramer"],[19,"Chantel Budinsky"],[20,"Chris Clemons"],
      [21,"Chris Dickerson"],[22,"Cole Redalen"],[23,"Colten Montgomery"],[24,"Connor O'Reilly"],[25,"Corey Ellis"],
      [26,"Dani Kleidon"],[27,"Deann Carey"],[28,"Drew Gibson"],[29,"Eagle McMahon"],[30,"Ella Hansen"],
      [32,"Eric Oakley"],[33,"Erika Stinchcomb"],[34,"Evan Scott"],[35,"Evan Smith"],[36,"Eveliina Salonen"],
      [37,"Ezra Aderhold"],[38,"Ezra Robinson"],[39,"Fredy Meza"],[40,"Gannon Buhr"],[41,"Garrett Gurthie"],
      [42,"Gavin Babcock"],[43,"Gavin Phillips"],[44,"Gavin Rathbun"],[45,"Grady Shue"],[46,"Gregg Barsby"],
      [47,"Hailey King"],[48,"Hanna Huynh"],[49,"Henna Blomroos"],[50,"Holyn Handley"],[51,"Isaac Robinson"],
      [52,"Jacob Courtis"],[53,"Jake Monn"],[54,"James Conrad"],[55,"James Proctor"],[56,"Jennifer Allen"],
      [57,"Jeremy Koling"],[58,"Jessica Weese"],[59,"Joel Freeman"],[60,"Jordan Lynds"],[61,"Kat Mertsch"],
      [62,"Kevin Jones"],[63,"Kona Montgomery"],[64,"Kristin Latt"],[65,"Lisa Fajkus"],[66,"Luke Humphries"],
      [67,"Luke Samson"],[68,"Luke Taylor"],[69,"Lykke Lorentzen"],[70,"Macie Velediaz"],[71,"Madison Walker"],
      [72,"Maria Oliva"],[73,"Mason Ford"],[74,"Matt Bell"],[75,"Matt Orum"],[76,"Missy Gannon"],
      [77,"Morgan Lynds"],[79,"Nate Sexton"],[80,"Nathan Queen"],[81,"Nikko Locastro"],[82,"Niklas Anttila"],
      [83,"Ohn Scoggins"],[84,"Paige Pierce"],[85,"Paige Shue"],[86,"Parker Welck"],[87,"Paul Ulibarri"],
      [88,"Raven Newsom"],[89,"Rebecca Cox"],[90,"Ricky Wysocki"],[91,"Robert Burridge"],[92,"Sai Ananda"],
      [93,"Sarah Hokom"],[94,"Silas Schultz"],[95,"Simon Lizotte"],[96,"Thomas Gilbert"],[97,"Tristan Tanner"],
      [99,"Zach Arlinghaus"],[100,"Zach Melton"]
    ]
  },

  {
    name: "Unscripted",
    totalRun: null,
    subjectsCount: 106,
    topLoader: "Standard (35pt)",
    oneTouch: "Standard (35pt)",
    parallels: [
      { name: "V1", run: "/1" },
      { name: "V2", run: "/1" },
      { name: "V3", run: "/1" }
    ],
    noBaseColumn: true,
    notes: [
      "106 subjects - One of One (3 different versions of each player). Each version is its own 1-of-1 card.",
      "Aaron Gossage, Anthony Barela, and Jennifer Allen did not complete Unscripted cards.",
      "Chandler Kramer, Lisa Fajkus, and Paul Oman completed 2 of 3 Unscripted cards.",
      "Source list skips 1, 11, 33, 61, 86, 110 - reproduced as-shown."
    ],
    subjects: [
      [2,"Adam Hammes"],[3,"AJ Carey"],[4,"Albert Tamm"],[5,"Alden Harris"],[6,"Alexis Kerman"],
      [7,"Ali Smith"],[8,"Andrew Marwede"],[9,"Andrew Presnell"],[10,"Anniken Steen"],
      [12,"Ben Callaway"],[13,"Bradley Williams"],[14,"Cadence Burge"],[15,"Cale Leiviska"],
      [16,"Calvin Heimburg"],[17,"Carter Ahrens"],[18,"Casey White"],[19,"Catrina Allen"],
      [20,"Chandler Kramer"],[21,"Chantel Budinsky"],[22,"Chris Clemons"],[23,"Chris Dickerson"],
      [24,"Cole Redalen"],[25,"Colten Montgomery"],[26,"Connor O'Reilly"],[27,"Corey Ellis"],
      [28,"Dani Kleidon"],[29,"Deann Carey"],[30,"Drew Gibson"],[31,"Eagle McMahon"],[32,"Ella Hansen"],
      [34,"Eric Oakley"],[35,"Erika Stinchcomb"],[36,"Evan Scott"],[37,"Evan Smith"],[38,"Eveliina Salonen"],
      [39,"Ezra Aderhold"],[40,"Ezra Robinson"],[41,"Fredy Meza"],[42,"Gannon Buhr"],[43,"Garrett Gurthie"],
      [44,"Gavin Babcock"],[45,"Gavin Phillips"],[46,"Gavin Rathbun"],[47,"Grady Shue"],[48,"Gregg Barsby"],
      [49,"GT Hancock"],[50,"Hailey King"],[51,"Hanna Huynh"],[52,"Henna Blomroos"],[53,"Holyn Handley"],
      [54,"Isaac Robinson"],[55,"Jacob Courtis"],[56,"Jaden Rye"],[57,"Jake Monn"],
      [58,"Jakub Semerad"],[59,"James Conrad"],[60,"James Proctor"],
      [62,"Jeremy Koling"],[63,"Jessica Weese"],[64,"Joel Freeman"],[65,"Jordan Lynds"],[66,"Kat Mertsch"],
      [67,"Keiti Tatte"],[68,"Kevin Jones"],[69,"Kona Montgomery"],[70,"Kristin Latt"],[71,"Leah Tsinajinnie"],
      [72,"Linus Carlsson"],[73,"Lisa Fajkus"],[74,"Luke Humphries"],[75,"Luke Samson"],[76,"Luke Taylor"],
      [77,"Lykke Lorentzen"],[78,"Macie Velediaz"],[79,"Madison Walker"],[80,"Maria Oliva"],[81,"Mason Ford"],
      [82,"Matt Bell"],[83,"Matt Orum"],[84,"Missy Gannon"],[85,"Morgan Lynds"],[87,"Nate Sexton"],
      [88,"Nathan Queen"],[89,"Nikko Locastro"],[90,"Niklas Anttila"],[91,"Nina Guerrero"],[92,"Noah Meintsma"],
      [93,"Ohn Scoggins"],[94,"Paige Pierce"],[95,"Paige Shue"],[96,"Parker Welck"],[97,"Paul McBeth"],
      [98,"Paul Oman"],[99,"Paul Ulibarri"],[100,"Raven Newsom"],[101,"Rebecca Cox"],[102,"Ricky Wysocki"],
      [103,"Robert Burridge"],[104,"Sai Ananda"],[105,"Sarah Hokom"],[106,"Silas Schultz"],[107,"Simon Lizotte"],
      [108,"Thomas Gilbert"],[109,"Tristan Tanner"],[111,"Zach Arlinghaus"],[112,"Zach Melton"]
    ]
  }
];

// Suggested page-combine groups: subsets in the same group sit on one page
// (no page break between). Subsets not in any group get their own page(s).
// Heights below are rough estimates against ~742pt usable per Letter page.
window.PAGE_GROUPS = [
  ["Miami", "Rank & File", "Silo"],                                    // ~700pt
  ["Villains", "Wish You Were Here", "Remember the Name"],             // ~590pt
  ["Rookie Showcase", "Brixton Elite", "DGPT All-Stars"],              // ~580pt
  ["Collabs", "Rookie Collabs", "Champ Certified Collabs", "Specialty"], // ~550pt
  ["Collexions - Fabric", "Collexions - Plastic"]                      // ~440pt
];

// Column count override per subset name. "single" subsets default to 1.
// Others default to 2. Override beats the "single" flag (see getColumnCount).
window.COLUMN_OVERRIDES = {
  // Sets bumped to 3-col (Base + 1 parallel, names short enough to fit)
  "Rank & File": 3,
  "Silo": 3,
  "Wish You Were Here": 3,
  "Remember the Name": 3,
  "Rookie Showcase": 3,
  "Brixton Elite": 3,
  // Stayed at 3-col from v2
  "Centerpiece - Fabric": 3,
  "Centerpiece - Plastic": 3,
  "DGPT Signature Series": 3,
  "XL Auto": 3,
  "Unscripted": 3,
  // Pair sets: 2-col override (pair names ~125pt, fit in ~214pt name cells)
  "Collabs": 2,
  "Rookie Collabs": 2,
  "Collexions - Fabric": 2,
  "Collexions - Plastic": 2
  // Miami and Villains stay at 2-col (4 box columns each; names too tight at 3-col)
  // DGPT All-Stars stays at 1-col (trio names too long for any wider layout)
};
