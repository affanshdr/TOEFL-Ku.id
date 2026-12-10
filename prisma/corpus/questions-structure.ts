export interface CorpusStructureQuestion {
  part: "STRUCTURE" | "WRITTEN_EXPRESSION";
  moduleSlug: string;
  prompt: string;
  optionA: string;
  optionB: string;
  optionC: string;
  optionD: string;
  correctOption: "A" | "B" | "C" | "D";
  explanation: string;
  sortOrder: number;
}

export const STRUCTURE_QUESTIONS: CorpusStructureQuestion[] = [
  // Structure (1..15)
  {
    part: "STRUCTURE",
    moduleSlug: "structure-sentence-core",
    prompt:
      "_______ along the coastal ridge, the weather station records wind speed every ten minutes.",
    optionA: "Locating",
    optionB: "Located",
    optionC: "It is located",
    optionD: "To locate",
    correctOption: "B",
    explanation:
      "Kalimat utama sudah lengkap ('the weather station records...'). Bagian depan membutuhkan reduced passive participle phrase: 'Located'.",
    sortOrder: 1,
  },
  {
    part: "STRUCTURE",
    moduleSlug: "structure-sentence-core",
    prompt:
      "The collection of nineteenth-century nautical charts _______ housed in the north wing of the archive.",
    optionA: "are",
    optionB: "were",
    optionC: "is",
    optionD: "have been",
    correctOption: "C",
    explanation:
      "Subjek inti adalah 'The collection' (tunggal), bukan 'charts' yang berada setelah preposisi 'of', sehingga verb-nya 'is'.",
    sortOrder: 2,
  },
  {
    part: "STRUCTURE",
    moduleSlug: "structure-sentence-core",
    prompt:
      "Rachel Carson, _______, raised public awareness of pesticide hazards in 1962.",
    optionA: "she was a marine biologist",
    optionB: "a marine biologist and author",
    optionC: "was a marine biologist",
    optionD: "whose marine biologist",
    correctOption: "B",
    explanation:
      "Di antara dua koma setelah subjek dibutuhkan noun phrase appositive ('a marine biologist and author') tanpa verb tambahan.",
    sortOrder: 3,
  },
  {
    part: "STRUCTURE",
    moduleSlug: "structure-clauses-inversion",
    prompt:
      "Astronomers have not yet determined _______ the distant exoplanet retains a thick atmosphere.",
    optionA: "whether",
    optionB: "that whether",
    optionC: "what",
    optionD: "which",
    correctOption: "A",
    explanation:
      "Diperlukan konektor noun clause bermakna 'apakah' setelah 'determined', yaitu 'whether'.",
    sortOrder: 4,
  },
  {
    part: "STRUCTURE",
    moduleSlug: "structure-clauses-inversion",
    prompt:
      "Rarely _______ such dense flocks of migratory cranes along this estuary.",
    optionA: "observers have seen",
    optionB: "have observers seen",
    optionC: "seen have observers",
    optionD: "observers seeing",
    correctOption: "B",
    explanation:
      "Adverb negatif 'Rarely' di awal kalimat memicu inversion: Auxiliary ('have') + Subject ('observers') + Main Verb ('seen').",
    sortOrder: 5,
  },
  {
    part: "STRUCTURE",
    moduleSlug: "structure-clauses-inversion",
    prompt:
      "The limestone cavern, _______ extends nearly four kilometers underground, attracts geologists year-round.",
    optionA: "which",
    optionB: "where",
    optionC: "what",
    optionD: "it",
    correctOption: "A",
    explanation:
      "Non-restrictive adjective clause yang berfungsi sebagai subjek klausa membutuhkan relative pronoun 'which'.",
    sortOrder: 6,
  },
  {
    part: "STRUCTURE",
    moduleSlug: "structure-clauses-inversion",
    prompt:
      "_______ exposed to ultraviolet light, certain desert scorpions glow bright blue-green.",
    optionA: "When",
    optionB: "During",
    optionC: "Because of",
    optionD: "Despite",
    correctOption: "A",
    explanation:
      "Reduced adverb clause pasif ('When [they are] exposed...') hanya dapat diawali konjungsi klausa seperti 'When', bukan preposisi.",
    sortOrder: 7,
  },
  {
    part: "STRUCTURE",
    moduleSlug: "structure-clauses-inversion",
    prompt:
      "_______ had the ferry departed the harbor than thick fog rolled across the bay.",
    optionA: "Hardly",
    optionB: "No sooner",
    optionC: "Scarcely",
    optionD: "Not only",
    correctOption: "B",
    explanation:
      "Pasangan korelatif untuk 'than' adalah 'No sooner ... than ...' (sedangkan 'Hardly/Scarcely' berpasangan dengan 'when').",
    sortOrder: 8,
  },
  {
    part: "STRUCTURE",
    moduleSlug: "structure-parallel-comparison",
    prompt:
      "The urban planner proposed widening sidewalks, planting shade trees, and _______ dedicated bicycle lanes.",
    optionA: "to add",
    optionB: "added",
    optionC: "adding",
    optionD: "add",
    correctOption: "C",
    explanation:
      "Parallel structure mengikuti gerund sebelumnya ('widening', 'planting', and 'adding').",
    sortOrder: 9,
  },
  {
    part: "STRUCTURE",
    moduleSlug: "structure-parallel-comparison",
    prompt:
      "The deeper ocean currents flow, _______ their seasonal temperature fluctuates.",
    optionA: "the less",
    optionB: "less",
    optionC: "the least",
    optionD: "lesser",
    correctOption: "A",
    explanation:
      "Pola double comparative: 'The + comparative ..., the + comparative ...' ('The deeper ..., the less ...').",
    sortOrder: 10,
  },
  {
    part: "STRUCTURE",
    moduleSlug: "structure-parallel-comparison",
    prompt:
      "Neither the laboratory technician nor the graduate assistants _______ responsible for calibrating the spectrometer.",
    optionA: "is",
    optionB: "was",
    optionC: "are",
    optionD: "has been",
    correctOption: "C",
    explanation:
      "Pada 'Neither ... nor ...', verb mengikuti subjek terdekat setelah 'nor', yaitu 'graduate assistants' (jamak) -> 'are'.",
    sortOrder: 11,
  },
  {
    part: "STRUCTURE",
    moduleSlug: "structure-clauses-inversion",
    prompt:
      "_______ earlier, the engineers could have reinforced the levee before the spring thaw.",
    optionA: "Had the warning arrived",
    optionB: "If the warning arrives",
    optionC: "Was the warning arrived",
    optionD: "Did the warning arrive",
    correctOption: "A",
    explanation:
      "Conditional type 3 tanpa 'if' menggunakan inversion: 'Had + Subject + V3'.",
    sortOrder: 12,
  },
  {
    part: "STRUCTURE",
    moduleSlug: "structure-sentence-core",
    prompt:
      "Every mineral specimen cataloged in the vault _______ a unique barcode and provenance tag.",
    optionA: "carry",
    optionB: "carries",
    optionC: "carrying",
    optionD: "to carry",
    correctOption: "B",
    explanation:
      "Determiner 'Every' menjadikan subjek tunggal sehingga membutuhkan main verb tunggal 'carries'.",
    sortOrder: 13,
  },
  {
    part: "STRUCTURE",
    moduleSlug: "structure-clauses-inversion",
    prompt:
      "No one in the seminar knew _______ the archived letters had been donated to the museum.",
    optionA: "who",
    optionB: "when",
    optionC: "what",
    optionD: "which",
    correctOption: "B",
    explanation:
      "Klausa setelahnya sudah memiliki subjek dan verb pasif lengkap ('the archived letters had been donated'), sehingga membutuhkan adverbial connector 'when'.",
    sortOrder: 14,
  },
  {
    part: "STRUCTURE",
    moduleSlug: "structure-sentence-core",
    prompt:
      "_______ that volcanic soils hold moisture well makes them ideal for coffee cultivation.",
    optionA: "It is",
    optionB: "Because",
    optionC: "The fact",
    optionD: "What",
    correctOption: "C",
    explanation:
      "Subjek klausa utama adalah noun phrase 'The fact that volcanic soils hold moisture well' sebelum main verb 'makes'.",
    sortOrder: 15,
  },

  // Written Expression (16..40)
  {
    part: "WRITTEN_EXPRESSION",
    moduleSlug: "structure-sentence-core",
    prompt:
      "The research team [A]have[/A] collected [B]enough[/B] water samples [C]to verify[/C] the [D]seasonal[/D] pattern.",
    optionA: "have",
    optionB: "enough",
    optionC: "to verify",
    optionD: "seasonal",
    correctOption: "A",
    explanation:
      "'The research team' adalah subjek tunggal (collective noun sebagai satu unit), seharusnya memakai 'has'.",
    sortOrder: 16,
  },
  {
    part: "WRITTEN_EXPRESSION",
    moduleSlug: "structure-word-usage",
    prompt:
      "Although the glider [A]looks[/A] fragile, its carbon-fiber frame [B]performs[/B] [C]remarkable[/C] well in [D]turbulent[/D] air.",
    optionA: "looks",
    optionB: "performs",
    optionC: "remarkable",
    optionD: "turbulent",
    correctOption: "C",
    explanation:
      "Kata yang menerangkan adverb 'well' dan verb 'performs' harus berupa adverb: 'remarkably', bukan adjective 'remarkable'.",
    sortOrder: 17,
  },
  {
    part: "WRITTEN_EXPRESSION",
    moduleSlug: "structure-parallel-comparison",
    prompt:
      "A successful field geologist needs [A]patience[/A], sharp observational [B]skills[/B], and [C]to adapt[/C] quickly to [D]changing[/D] terrain.",
    optionA: "patience",
    optionB: "skills",
    optionC: "to adapt",
    optionD: "changing",
    correctOption: "C",
    explanation:
      "Parallel structure pada deretan noun/noun phrase ('patience', 'skills', and ...) seharusnya menggunakan noun 'adaptability', bukan infinitive 'to adapt'.",
    sortOrder: 18,
  },
  {
    part: "WRITTEN_EXPRESSION",
    moduleSlug: "structure-tenses-conditionals",
    prompt:
      "By the time the rescue vessel [A]reached[/A] the reef, the storm [B]has[/B] already [C]damaged[/C] two navigation [D]buoys[/D].",
    optionA: "reached",
    optionB: "has",
    optionC: "damaged",
    optionD: "buoys",
    correctOption: "B",
    explanation:
      "Peristiwa terjadi sebelum titik lampau ('By the time ... reached'), sehingga harus Past Perfect: 'had', bukan 'has'.",
    sortOrder: 19,
  },
  {
    part: "WRITTEN_EXPRESSION",
    moduleSlug: "structure-word-usage",
    prompt:
      "Because the desert basin receives [A]few[/A] annual [B]rainfall[/B], farmers rely [C]heavily[/C] on deep [D]wells[/D].",
    optionA: "few",
    optionB: "rainfall",
    optionC: "heavily",
    optionD: "wells",
    correctOption: "A",
    explanation:
      "'Rainfall' adalah uncountable noun, sehingga determinernya harus 'little', bukan 'few'.",
    sortOrder: 20,
  },
  {
    part: "WRITTEN_EXPRESSION",
    moduleSlug: "structure-verb-forms",
    prompt:
      "The committee insisted that every applicant [A]submits[/A] [B]certified[/B] transcripts [C]prior to[/C] the [D]interview[/D] date.",
    optionA: "submits",
    optionB: "certified",
    optionC: "prior to",
    optionD: "interview",
    correctOption: "A",
    explanation:
      "Subjunctive setelah 'insisted that' wajib menggunakan base form tanpa '-s': 'submit'.",
    sortOrder: 21,
  },
  {
    part: "WRITTEN_EXPRESSION",
    moduleSlug: "structure-word-usage",
    prompt:
      "[A]Despite of[/A] repeated warnings about [B]erosion[/B], builders constructed several [C]cottages[/C] along the [D]bluff[/D].",
    optionA: "Despite of",
    optionB: "erosion",
    optionC: "cottages",
    optionD: "bluff",
    correctOption: "A",
    explanation:
      "'Despite' tidak pernah diikuti 'of'. Gunakan 'Despite' atau 'In spite of'.",
    sortOrder: 22,
  },
  {
    part: "WRITTEN_EXPRESSION",
    moduleSlug: "structure-parallel-comparison",
    prompt:
      "Modern composite propellers are [A]both[/A] lighter [B]and[/B] [C]more quieter[/C] than earlier aluminum [D]models[/D].",
    optionA: "both",
    optionB: "and",
    optionC: "more quieter",
    optionD: "models",
    correctOption: "C",
    explanation:
      "Double comparative tidak diperbolehkan; gunakan 'quieter', bukan 'more quieter'.",
    sortOrder: 23,
  },
  {
    part: "WRITTEN_EXPRESSION",
    moduleSlug: "structure-verb-forms",
    prompt:
      "Students [A]who[/A] major in forestry are [B]encouraged[/B] [C]attending[/C] the summer camp in [D]Oregon[/D].",
    optionA: "who",
    optionB: "encouraged",
    optionC: "attending",
    optionD: "Oregon",
    correctOption: "C",
    explanation:
      "Pola pasif 'be encouraged' diikuti to-infinitive: 'to attend', bukan gerund 'attending'.",
    sortOrder: 24,
  },
  {
    part: "WRITTEN_EXPRESSION",
    moduleSlug: "structure-tenses-conditionals",
    prompt:
      "Several rare manuscripts [A]were[/A] [B]steal[/B] from the municipal library [C]during[/C] the nineteenth [D]century[/D].",
    optionA: "were",
    optionB: "steal",
    optionC: "during",
    optionD: "century",
    correctOption: "B",
    explanation:
      "Kalimat pasif 'were + V3' membutuhkan past participle 'stolen', bukan 'steal'.",
    sortOrder: 25,
  },
  {
    part: "WRITTEN_EXPRESSION",
    moduleSlug: "structure-word-usage",
    prompt:
      "Before [A]launching[/A] the probe, technicians checked all [B]equipments[/B] inside the [C]clean[/C] [D]room[/D].",
    optionA: "launching",
    optionB: "equipments",
    optionC: "clean",
    optionD: "room",
    correctOption: "B",
    explanation:
      "'Equipment' adalah uncountable noun yang tidak pernah diberi akhiran '-s'.",
    sortOrder: 26,
  },
  {
    part: "WRITTEN_EXPRESSION",
    moduleSlug: "structure-word-usage",
    prompt:
      "The three siblings divided the inherited [A]farmland[/A] evenly [B]between[/B] [C]themselves[/C] after the [D]harvest[/D].",
    optionA: "farmland",
    optionB: "between",
    optionC: "themselves",
    optionD: "harvest",
    correctOption: "B",
    explanation:
      "Untuk tiga pihak atau lebih ('three siblings'), gunakan 'among', bukan 'between'.",
    sortOrder: 27,
  },
  {
    part: "WRITTEN_EXPRESSION",
    moduleSlug: "structure-clauses-inversion",
    prompt:
      "Could you tell me [A]where[/A] [B]did[/B] the geology department [C]store[/C] the volcanic [D]cores[/D]?",
    optionA: "where",
    optionB: "did",
    optionC: "store",
    optionD: "cores",
    correctOption: "B",
    explanation:
      "Noun clause ('where the geology department stored...') tidak menggunakan auxiliary tanya 'did'.",
    sortOrder: 28,
  },
  {
    part: "WRITTEN_EXPRESSION",
    moduleSlug: "structure-verb-forms",
    prompt:
      "Instead of [A]discard[/A] old copper wiring, the plant [B]melts[/B] it down [C]for[/C] [D]reuse[/D].",
    optionA: "discard",
    optionB: "melts",
    optionC: "for",
    optionD: "reuse",
    correctOption: "A",
    explanation:
      "Setelah preposisi ('Instead of'), verb harus berbentuk gerund: 'discarding'.",
    sortOrder: 29,
  },
  {
    part: "WRITTEN_EXPRESSION",
    moduleSlug: "structure-word-usage",
    prompt:
      "Unlike [A]another[/A] nocturnal mammals, the tarsier [B]relies[/B] almost exclusively on [C]vision[/C] rather than [D]echolocation[/D].",
    optionA: "another",
    optionB: "relies",
    optionC: "vision",
    optionD: "echolocation",
    correctOption: "A",
    explanation:
      "'Mammals' berbentuk jamak, sehingga membutuhkan 'other', bukan 'another' (khusus tunggal).",
    sortOrder: 30,
  },
  {
    part: "WRITTEN_EXPRESSION",
    moduleSlug: "structure-sentence-core",
    prompt:
      "The number of graduate fellowships [A]awarded[/A] in physics [B]have[/B] doubled [C]over[/C] the past [D]decade[/D].",
    optionA: "awarded",
    optionB: "have",
    optionC: "over",
    optionD: "decade",
    correctOption: "B",
    explanation:
      "Frasa 'The number of + plural noun' selalu diikuti verb tunggal: 'has', bukan 'have'.",
    sortOrder: 31,
  },
  {
    part: "WRITTEN_EXPRESSION",
    moduleSlug: "structure-word-usage",
    prompt:
      "Each of the [A]violinists[/A] tuned [B]their[/B] instrument [C]quietly[/C] before the [D]conductor[/D] arrived.",
    optionA: "violinists",
    optionB: "their",
    optionC: "quietly",
    optionD: "conductor",
    correctOption: "B",
    explanation:
      "Dalam tata bahasa baku TOEFL ITP, 'Each' bersifat tunggal sehingga kata gantinya 'his or her' (bukan 'their').",
    sortOrder: 32,
  },
  {
    part: "WRITTEN_EXPRESSION",
    moduleSlug: "structure-verb-forms",
    prompt:
      "The supervisor [A]made[/A] the interns [B]to check[/B] every pressure gauge [C]twice[/C] before [D]noon[/D].",
    optionA: "made",
    optionB: "to check",
    optionC: "twice",
    optionD: "noon",
    correctOption: "B",
    explanation:
      "Causative 'make + object' diikuti bare infinitive tanpa 'to': 'check', bukan 'to check'.",
    sortOrder: 33,
  },
  {
    part: "WRITTEN_EXPRESSION",
    moduleSlug: "structure-word-usage",
    prompt:
      "The museum's [A]newest[/A] wing offers an [B]impress[/B] collection of [C]ceramic[/C] vessels from the Song [D]dynasty[/D].",
    optionA: "newest",
    optionB: "impress",
    optionC: "ceramic",
    optionD: "dynasty",
    correctOption: "B",
    explanation:
      "Sebelum noun 'collection' diperlukan adjective 'impressive', bukan verb 'impress'.",
    sortOrder: 34,
  },
  {
    part: "WRITTEN_EXPRESSION",
    moduleSlug: "structure-parallel-comparison",
    prompt:
      "Not only [A]does[/A] salt lower the freezing point of water, [B]and[/B] it also [C]increases[/C] its [D]density[/D].",
    optionA: "does",
    optionB: "and",
    optionC: "increases",
    optionD: "density",
    correctOption: "B",
    explanation:
      "Pasangan baku dari 'Not only ...' adalah 'but also ...', bukan 'and ... also'.",
    sortOrder: 35,
  },
  {
    part: "WRITTEN_EXPRESSION",
    moduleSlug: "structure-clauses-inversion",
    prompt:
      "[A]Although[/A] the mountain pass was [B]narrow[/B], [C]but[/C] the supply trucks crossed safely before [D]dusk[/D].",
    optionA: "Although",
    optionB: "narrow",
    optionC: "but",
    optionD: "dusk",
    correctOption: "C",
    explanation:
      "Jangan gunakan dua konektor pertentangan sekaligus; hapus 'but' karena sudah ada 'Although'.",
    sortOrder: 36,
  },
  {
    part: "WRITTEN_EXPRESSION",
    moduleSlug: "structure-verb-forms",
    prompt:
      "Freshwater mussels [A]can[/A] [B]filters[/B] several gallons of [C]river[/C] water in a single [D]hour[/D].",
    optionA: "can",
    optionB: "filters",
    optionC: "river",
    optionD: "hour",
    correctOption: "B",
    explanation:
      "Setelah modal 'can' wajib menggunakan base form tanpa '-s': 'filter'.",
    sortOrder: 37,
  },
  {
    part: "WRITTEN_EXPRESSION",
    moduleSlug: "structure-word-usage",
    prompt:
      "The [A]height[/A] of a mature sequoia [B]is[/B] much [C]more taller[/C] than that of most coastal [D]pines[/D].",
    optionA: "height",
    optionB: "is",
    optionC: "more taller",
    optionD: "pines",
    correctOption: "C",
    explanation:
      "Tidak boleh menggabungkan 'more' dengan akhiran '-er'; gunakan 'taller'.",
    sortOrder: 38,
  },
  {
    part: "WRITTEN_EXPRESSION",
    moduleSlug: "structure-word-usage",
    prompt:
      "Astronomer Vera Rubin [A]provided[/A] [B]convince[/B] evidence that galaxies [C]contain[/C] vast amounts of dark [D]matter[/D].",
    optionA: "provided",
    optionB: "convince",
    optionC: "contain",
    optionD: "matter",
    correctOption: "B",
    explanation:
      "Sebelum noun 'evidence' diperlukan participle adjective 'convincing', bukan verb 'convince'.",
    sortOrder: 39,
  },
  {
    part: "WRITTEN_EXPRESSION",
    moduleSlug: "structure-sentence-core",
    prompt:
      "Neither of the two [A]proposed[/A] transit routes [B]appear[/B] [C]viable[/C] under the current [D]budget[/D].",
    optionA: "proposed",
    optionB: "appear",
    optionC: "viable",
    optionD: "budget",
    correctOption: "B",
    explanation:
      "Subjek 'Neither' (tanpa 'nor ...') selalu dianggap tunggal, sehingga verb-nya 'appears'.",
    sortOrder: 40,
  },
];
