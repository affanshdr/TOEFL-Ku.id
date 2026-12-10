export interface WordFamily {
  noun: string;
  verb: string;
  adj: string;
  adv: string;
  // Valid sentence frames so generated sentences remain natural and unambiguous
  adjFrame: { before: string; after: string };
  advFrame: { subject: string; verbPresent3sg: string; object: string };
  nounFrame: { before: string; after: string };
}

export const WORD_FAMILIES: WordFamily[] = [
  {
    noun: "accuracy",
    verb: "ensure",
    adj: "accurate",
    adv: "accurately",
    adjFrame: { before: "The seismograph produces", after: "readings of minor tremors." },
    advFrame: { subject: "The optical sensor", verbPresent3sg: "measures", object: "coastal wind speed" },
    nounFrame: { before: "Engineers verified the", after: "of the navigation instrument." },
  },
  {
    noun: "persistence",
    verb: "persist",
    adj: "persistent",
    adv: "persistently",
    adjFrame: { before: "Coastal farmers faced", after: "drought throughout the summer." },
    advFrame: { subject: "The research team", verbPresent3sg: "tested", object: "the ceramic coating" },
    nounFrame: { before: "Her", after: "in archiving field notes paid off." },
  },
  {
    noun: "efficiency",
    verb: "optimize",
    adj: "efficient",
    adv: "efficiently",
    adjFrame: { before: "Modern turbines provide an", after: "method of generating power." },
    advFrame: { subject: "Solar panels", verbPresent3sg: "convert", object: "sunlight into electricity" },
    nounFrame: { before: "New insulation improved the", after: "of the heating system." },
  },
  {
    noun: "significance",
    verb: "signify",
    adj: "significant",
    adv: "significantly",
    adjFrame: { before: "The excavation uncovered a", after: "collection of bronze tools." },
    advFrame: { subject: "Ocean warming", verbPresent3sg: "alters", object: "coral growth rates" },
    nounFrame: { before: "Historians debated the", after: "of the trade treaty." },
  },
  {
    noun: "clarity",
    verb: "clarify",
    adj: "clear",
    adv: "clearly",
    adjFrame: { before: "The manual offers a", after: "summary of lab safety rules." },
    advFrame: { subject: "The diagram", verbPresent3sg: "illustrates", object: "tectonic plate movement" },
    nounFrame: { before: "Refined lenses improved the", after: "of early telescopes." },
  },
  {
    noun: "diversity",
    verb: "diversify",
    adj: "diverse",
    adv: "diversely",
    adjFrame: { before: "Tidal estuaries support", after: "populations of juvenile fish." },
    advFrame: { subject: "Rainforest canopies", verbPresent3sg: "adapt", object: "to seasonal light" },
    nounFrame: { before: "Botanists recorded remarkable", after: "across the alpine meadow." },
  },
  {
    noun: "consistency",
    verb: "consist",
    adj: "consistent",
    adv: "consistently",
    adjFrame: { before: "The thermometer maintained a", after: "baseline over twelve weeks." },
    advFrame: { subject: "Urban centers", verbPresent3sg: "record", object: "higher night temperatures" },
    nounFrame: { before: "Lab trials require strict", after: "in sample preparation." },
  },
  {
    noun: "flexibility",
    verb: "flex",
    adj: "flexible",
    adv: "flexibly",
    adjFrame: { before: "Bamboo stalks combine strength with a", after: "outer structure." },
    advFrame: { subject: "Small startups", verbPresent3sg: "respond", object: "to shifting market demand" },
    nounFrame: { before: "Suspension cables depend on controlled", after: "under high wind." },
  },
  {
    noun: "reliability",
    verb: "rely",
    adj: "reliable",
    adv: "reliably",
    adjFrame: { before: "Chronometers gave navigators a", after: "way to determine longitude." },
    advFrame: { subject: "Migratory birds", verbPresent3sg: "locate", object: "coastal nesting grounds" },
    nounFrame: { before: "Inspectors questioned the", after: "of uncalibrated gauges." },
  },
  {
    noun: "productivity",
    verb: "produce",
    adj: "productive",
    adv: "productively",
    adjFrame: { before: "Volcanic valleys often contain highly", after: "agricultural soil." },
    advFrame: { subject: "The interns", verbPresent3sg: "completed", object: "the summer survey" },
    nounFrame: { before: "Canal irrigation raised farm", after: "across the region." },
  },
  {
    noun: "stability",
    verb: "stabilize",
    adj: "stable",
    adv: "stably",
    adjFrame: { before: "Deep limestone caves preserve a", after: "humidity level year-round." },
    advFrame: { subject: "The suspension bridge", verbPresent3sg: "handles", object: "heavy freight traffic" },
    nounFrame: { before: "Deep tree roots increase the", after: "of steep riverbanks." },
  },
  {
    noun: "precision",
    verb: "specify",
    adj: "precise",
    adv: "precisely",
    adjFrame: { before: "Watchmakers rely on", after: "measurements when cutting gears." },
    advFrame: { subject: "Atomic clocks", verbPresent3sg: "track", object: "orbital time intervals" },
    nounFrame: { before: "Laser surveying improved the", after: "of tunnel alignment." },
  },
];

export interface ContainerSubject {
  singularNoun: string;
  pluralItems: string;
  singularVerb: string;
  wrongPluralVerb: string;
  complement: string;
}

export const SV_CONTAINERS: ContainerSubject[] = [
  {
    singularNoun: "The collection",
    pluralItems: "nineteenth-century nautical maps",
    singularVerb: "is",
    wrongPluralVerb: "are",
    complement: "stored in the climate-controlled vault",
  },
  {
    singularNoun: "A series",
    pluralItems: "unexpected volcanic tremors",
    singularVerb: "was",
    wrongPluralVerb: "were",
    complement: "recorded along the island arc last week",
  },
  {
    singularNoun: "The catalog",
    pluralItems: "rare botanical specimens",
    singularVerb: "remains",
    wrongPluralVerb: "remain",
    complement: "available to visiting scholars",
  },
  {
    singularNoun: "Each volume",
    pluralItems: "historic municipal records",
    singularVerb: "contains",
    wrongPluralVerb: "contain",
    complement: "handwritten tax ledgers from 1840",
  },
  {
    singularNoun: "The number",
    pluralItems: "graduate fellowships in geology",
    singularVerb: "has",
    wrongPluralVerb: "have",
    complement: "grown steadily since 2020",
  },
  {
    singularNoun: "A set",
    pluralItems: "portable water sensors",
    singularVerb: "costs",
    wrongPluralVerb: "cost",
    complement: "far less than stationary lab equipment",
  },
  {
    singularNoun: "Neither",
    pluralItems: "the proposed bridge designs",
    singularVerb: "meets",
    wrongPluralVerb: "meet",
    complement: "the updated seismic code",
  },
  {
    singularNoun: "Every specimen",
    pluralItems: "fossilized marine shells",
    singularVerb: "carries",
    wrongPluralVerb: "carry",
    complement: "a numbered provenance label",
  },
];

export interface UncountableCase {
  uncountableNoun: string;
  wrongPluralNoun?: string;
  goodQuantifier: string;
  wrongQuantifier: string;
  sentenceBefore: string;
  sentenceAfter: string;
}

export const UNCOUNTABLE_CASES: UncountableCase[] = [
  {
    uncountableNoun: "rainfall",
    goodQuantifier: "little",
    wrongQuantifier: "few",
    sentenceBefore: "Because the plateau receives",
    sentenceAfter: "during winter, farmers rely on deep wells.",
  },
  {
    uncountableNoun: "information",
    wrongPluralNoun: "informations",
    goodQuantifier: "much",
    wrongQuantifier: "many",
    sentenceBefore: "Early navigators had",
    sentenceAfter: "about deep ocean currents near the poles.",
  },
  {
    uncountableNoun: "equipment",
    wrongPluralNoun: "equipments",
    goodQuantifier: "much",
    wrongQuantifier: "many",
    sentenceBefore: "The expedition packed",
    sentenceAfter: "before crossing the glacier.",
  },
  {
    uncountableNoun: "research",
    wrongPluralNoun: "researches",
    goodQuantifier: "a large amount of",
    wrongQuantifier: "a large number of",
    sentenceBefore: "Marine biologists conducted",
    sentenceAfter: "on bioluminescent squid.",
  },
  {
    uncountableNoun: "evidence",
    wrongPluralNoun: "evidences",
    goodQuantifier: "little",
    wrongQuantifier: "few",
    sentenceBefore: "Excavations yielded",
    sentenceAfter: "of permanent settlement above the snowline.",
  },
  {
    uncountableNoun: "funding",
    goodQuantifier: "less",
    wrongQuantifier: "fewer",
    sentenceBefore: "Small observatories often operate with",
    sentenceAfter: "than national space agencies.",
  },
];

export interface ModalCase {
  subject: string;
  modal: string;
  baseVerb: string;
  wrongForms: [string, string, string];
  tail: string;
}

export const MODAL_CASES: ModalCase[] = [
  {
    subject: "Freshwater mussels",
    modal: "can",
    baseVerb: "filter",
    wrongForms: ["filters", "filtering", "to filter"],
    tail: "several gallons of river water in a single hour.",
  },
  {
    subject: "Volcanic ash",
    modal: "may",
    baseVerb: "disrupt",
    wrongForms: ["disrupts", "disrupting", "to disrupt"],
    tail: "high-altitude jet engines across wide regions.",
  },
  {
    subject: "Nocturnal owls",
    modal: "can",
    baseVerb: "detect",
    wrongForms: ["detects", "detecting", "to detect"],
    tail: "faint rustling beneath thick snow cover.",
  },
  {
    subject: "Coastal wetlands",
    modal: "will",
    baseVerb: "absorb",
    wrongForms: ["absorbs", "absorbing", "to absorb"],
    tail: "storm surges before floodwaters reach inland towns.",
  },
  {
    subject: "Tree rings",
    modal: "might",
    baseVerb: "reveal",
    wrongForms: ["reveals", "revealing", "to reveal"],
    tail: "multi-year droughts that occurred centuries ago.",
  },
  {
    subject: "Field geologists",
    modal: "must",
    baseVerb: "calibrate",
    wrongForms: ["calibrates", "calibrating", "to calibrate"],
    tail: "portable spectrometers prior to each survey.",
  },
];

export interface SubjunctiveCausativeCase {
  kind: "SUBJUNCTIVE" | "CAUSATIVE_ACTIVE";
  promptTemplate: string;
  baseVerb: string;
  wrongVerb: string;
  otherWords: [string, string, string];
  explanation: string;
}

export const SUBJUNCTIVE_CAUSATIVE_CASES: SubjunctiveCausativeCase[] = [
  {
    kind: "SUBJUNCTIVE",
    promptTemplate:
      "The committee [A]insisted[/A] that every applicant [B]{V}[/B] certified transcripts [C]before[/C] the [D]interview[/D].",
    baseVerb: "submit",
    wrongVerb: "submits",
    otherWords: ["insisted", "before", "interview"],
    explanation:
      "Subjunctive setelah 'insisted that' wajib memakai base form tanpa '-s': 'submit'.",
  },
  {
    kind: "SUBJUNCTIVE",
    promptTemplate:
      "Safety inspectors [A]recommended[/A] that the lab [B]{V}[/B] all compressed cylinders [C]in[/C] [D]steel[/D] racks.",
    baseVerb: "store",
    wrongVerb: "stores",
    otherWords: ["recommended", "in", "steel"],
    explanation:
      "Subjunctive setelah 'recommended that' wajib memakai base form tanpa '-s': 'store'.",
  },
  {
    kind: "SUBJUNCTIVE",
    promptTemplate:
      "The dean [A]required[/A] that each graduate student [B]{V}[/B] the orientation [C]prior to[/C] [D]registration[/D].",
    baseVerb: "attend",
    wrongVerb: "attends",
    otherWords: ["required", "prior to", "registration"],
    explanation:
      "Subjunctive setelah 'required that' wajib memakai base form tanpa '-s': 'attend'.",
  },
  {
    kind: "CAUSATIVE_ACTIVE",
    promptTemplate:
      "The supervisor [A]made[/A] the new interns [B]{V}[/B] every pressure valve [C]twice[/C] before [D]noon[/D].",
    baseVerb: "inspect",
    wrongVerb: "to inspect",
    otherWords: ["made", "twice", "noon"],
    explanation:
      "Causative 'make + object' diikuti bare infinitive tanpa 'to': 'inspect'.",
  },
  {
    kind: "CAUSATIVE_ACTIVE",
    promptTemplate:
      "Professor Lin [A]had[/A] the research assistants [B]{V}[/B] the raw weather data [C]into[/C] [D]monthly[/D] tables.",
    baseVerb: "organize",
    wrongVerb: "to organize",
    otherWords: ["had", "into", "monthly"],
    explanation:
      "Causative 'have + person + V1' tidak memakai 'to': gunakan 'organize'.",
  },
];

export interface InversionCase {
  adverb: string;
  auxiliary: string;
  subject: string;
  verbPhrase: string;
  tail: string;
  wrongOrderA: string;
  wrongOrderB: string;
  wrongOrderC: string;
}

export const INVERSION_CASES: InversionCase[] = [
  {
    adverb: "Rarely",
    auxiliary: "have",
    subject: "marine biologists",
    verbPhrase: "observed",
    tail: "such dense swarms of lanternfish near the surface.",
    wrongOrderA: "marine biologists have observed",
    wrongOrderB: "observed have marine biologists",
    wrongOrderC: "marine biologists observing",
  },
  {
    adverb: "Seldom",
    auxiliary: "does",
    subject: "the desert basin",
    verbPhrase: "experience",
    tail: "two consecutive weeks of steady rainfall.",
    wrongOrderA: "the desert basin experiences",
    wrongOrderB: "experiences the desert basin",
    wrongOrderC: "the desert basin experiencing",
  },
  {
    adverb: "Never before",
    auxiliary: "had",
    subject: "the observatory",
    verbPhrase: "captured",
    tail: "such sharp radio signals from a distant pulsar.",
    wrongOrderA: "the observatory had captured",
    wrongOrderB: "captured had the observatory",
    wrongOrderC: "the observatory capturing",
  },
  {
    adverb: "Hardly ever",
    auxiliary: "do",
    subject: "deep ocean currents",
    verbPhrase: "reverse",
    tail: "their seasonal direction within a single month.",
    wrongOrderA: "deep ocean currents reverse",
    wrongOrderB: "reversing deep ocean currents",
    wrongOrderC: "deep ocean currents are reversed",
  },
];

export interface ParallelTriplet {
  subjectVerb: string;
  item1: string;
  item2: string;
  correct3: string;
  wrong3: [string, string, string];
  explanation: string;
}

export const PARALLEL_TRIPLETS: ParallelTriplet[] = [
  {
    subjectVerb: "The urban planner proposed",
    item1: "widening sidewalks",
    item2: "planting shade trees",
    correct3: "adding dedicated bicycle lanes",
    wrong3: [
      "to add dedicated bicycle lanes",
      "added dedicated bicycle lanes",
      "add dedicated bicycle lanes",
    ],
    explanation:
      "Parallel structure mengikuti bentuk gerund sebelumnya ('widening', 'planting', dan 'adding').",
  },
  {
    subjectVerb: "Field botanists spend summers",
    item1: "collecting leaf samples",
    item2: "measuring soil moisture",
    correct3: "mapping alpine habitats",
    wrong3: [
      "to map alpine habitats",
      "mapped alpine habitats",
      "map alpine habitats",
    ],
    explanation:
      "Deretan aktivitas setelah 'spend summers' harus sejajar dalam bentuk V-ing ('mapping').",
  },
  {
    subjectVerb: "To qualify for the archive fellowship, applicants must",
    item1: "submit a research proposal",
    item2: "provide two faculty references",
    correct3: "complete a language screening",
    wrong3: [
      "completing a language screening",
      "completed a language screening",
      "to completing a language screening",
    ],
    explanation:
      "Setelah modal 'must', seluruh item paralel memakai bare infinitive ('submit', 'provide', 'complete').",
  },
  {
    subjectVerb: "Effective scientific writing requires",
    item1: "clarity of thought",
    item2: "precision in terminology",
    correct3: "consistency in citation",
    wrong3: [
      "consistent in citation",
      "to cite consistently",
      "consistently citing",
    ],
    explanation:
      "Deretan objek berupa noun phrase ('clarity...', 'precision...', 'consistency...').",
  },
];

export interface DoubleComparativeCase {
  clause1: string;
  correctClause2Start: string;
  wrongStarts: [string, string, string];
  clause2Rest: string;
}

export const DOUBLE_COMPARATIVE_CASES: DoubleComparativeCase[] = [
  {
    clause1: "The higher a mountain peak rises,",
    correctClause2Start: "the thinner",
    wrongStarts: ["thinner", "the thinnest", "more thinner"],
    clause2Rest: "the surrounding atmosphere becomes.",
  },
  {
    clause1: "The deeper ocean currents flow,",
    correctClause2Start: "the less",
    wrongStarts: ["less", "the least", "lesser"],
    clause2Rest: "their seasonal temperature fluctuates.",
  },
  {
    clause1: "The faster a river descends a canyon,",
    correctClause2Start: "the more rapidly",
    wrongStarts: ["more rapidly", "the most rapidly", "most rapidly"],
    clause2Rest: "it erodes the bedrock beneath.",
  },
  {
    clause1: "The longer an organism remains isolated on an island,",
    correctClause2Start: "the more distinct",
    wrongStarts: ["more distinct", "the most distinct", "distincter"],
    clause2Rest: "its traits become from mainland relatives.",
  },
];

export interface TenseCase {
  kind: "PAST_TIME_MARKER" | "PRESENT_PERFECT" | "PAST_PERFECT" | "PASSIVE_V3";
  subject: string;
  correctVerb: string;
  wrongVerb: string;
  distractors: [string, string, string];
  beforeBlank: string;
  afterBlank: string;
  weAnchorA: string;
  weAnchorD: string;
  explanation: string;
}

export const TENSE_CASES: TenseCase[] = [
  {
    kind: "PAST_TIME_MARKER",
    subject: "Astronomer Edwin Hubble",
    correctVerb: "confirmed",
    wrongVerb: "has confirmed",
    distractors: ["has confirmed", "confirming", "was confirm"],
    beforeBlank: "Astronomer Edwin Hubble",
    afterBlank: "galaxy expansion using Mount Wilson observations in 1929.",
    weAnchorA: "observations",
    weAnchorD: "1929",
    explanation:
      "Terdapat penanda waktu lampau spesifik ('in 1929'), sehingga wajib menggunakan Simple Past ('confirmed'), bukan Present Perfect.",
  },
  {
    kind: "PAST_TIME_MARKER",
    subject: "New York State",
    correctVerb: "opened",
    wrongVerb: "has opened",
    distractors: ["has opened", "opening", "is opened"],
    beforeBlank: "New York State",
    afterBlank: "the entire Erie Canal route to commercial barges in 1825.",
    weAnchorA: "entire",
    weAnchorD: "1825",
    explanation:
      "Tahun lampau pasti ('in 1825') mewajibkan Simple Past ('opened'), bukan 'has opened'.",
  },
  {
    kind: "PRESENT_PERFECT",
    subject: "Coastal sea levels",
    correctVerb: "have risen",
    wrongVerb: "rose",
    distractors: ["rose", "rising", "are risen"],
    beforeBlank: "Coastal sea levels",
    afterBlank: "steadily along the northern delta since 1980.",
    weAnchorA: "steadily",
    weAnchorD: "1980",
    explanation:
      "Penanda durasi hingga sekarang ('since 1980') membutuhkan Present Perfect: 'have risen'.",
  },
  {
    kind: "PAST_PERFECT",
    subject: "the archive crew",
    correctVerb: "had cataloged",
    wrongVerb: "has cataloged",
    distractors: ["has cataloged", "cataloging", "will catalog"],
    beforeBlank: "By the time the museum reopened, the archive crew",
    afterBlank: "nearly two thousand maritime charts.",
    weAnchorA: "nearly",
    weAnchorD: "charts",
    explanation:
      "Kejadian selesai sebelum titik lampau ('By the time ... reopened') membutuhkan Past Perfect: 'had cataloged'.",
  },
  {
    kind: "PASSIVE_V3",
    subject: "The ancient decree",
    correctVerb: "was written",
    wrongVerb: "was wrote",
    distractors: ["was wrote", "wrote", "is write"],
    beforeBlank: "The ancient decree",
    afterBlank: "on basalt slabs before the harbor collapsed.",
    weAnchorA: "basalt",
    weAnchorD: "collapsed",
    explanation:
      "Kalimat pasif ('be + V3') wajib menggunakan past participle 'written', bukan V2 'wrote'.",
  },
  {
    kind: "PASSIVE_V3",
    subject: "Three fragile instruments",
    correctVerb: "were broken",
    wrongVerb: "were broke",
    distractors: ["were broke", "broke", "was broken"],
    beforeBlank: "Three fragile instruments",
    afterBlank: "when the crate slipped during unloading.",
    weAnchorA: "slipped",
    weAnchorD: "unloading",
    explanation:
      "Pasif jamak membutuhkan 'were + V3': 'were broken', bukan V2 'broke'.",
  },
];

export interface ConditionalCase {
  prompt: string;
  correctOption: string;
  distractors: [string, string, string];
  explanation: string;
}

export const CONDITIONAL_CASES: ConditionalCase[] = [
  {
    prompt: "If the coastal tide _______ higher, the survey boat would cross the sandbar.",
    correctOption: "were",
    distractors: ["is", "will be", "has been"],
    explanation:
      "Conditional Tipe 2 ('would cross') memakai 'were' pada klausa 'If' untuk semua subjek.",
  },
  {
    prompt: "If engineers _______ the early tremor readings, they could have reinforced the levee.",
    correctOption: "had trusted",
    distractors: ["trusted", "would trust", "trust"],
    explanation:
      "Conditional Tipe 3 ('could have reinforced') membutuhkan Past Perfect ('had trusted') pada klausa 'If'.",
  },
  {
    prompt: "If sunlight strikes shallow coral reefs, algae inside the tissue _______ oxygen.",
    correctOption: "produce",
    distractors: ["would produce", "produced", "had produced"],
    explanation:
      "Conditional Tipe 0/1 untuk fakta ilmiah memakai Simple Present ('produce') pada klausa utama.",
  },
  {
    prompt: "If the observatory received additional funding, researchers _______ a wider infrared mirror.",
    correctOption: "would install",
    distractors: ["will install", "installed", "had installed"],
    explanation:
      "Conditional Tipe 2 ('If ... received') membutuhkan 'would + V1' ('would install') pada klausa utama.",
  },
  {
    prompt: "Had the vessel departed earlier, the crew _______ the severe gale.",
    correctOption: "would have avoided",
    distractors: ["will avoid", "avoided", "would avoid"],
    explanation:
      "Conditional Tipe 3 bentuk inversi ('Had + S + V3') berpasangan dengan 'would have + V3'.",
  },
];
