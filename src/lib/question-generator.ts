import {
  WORD_FAMILIES,
  SV_CONTAINERS,
  UNCOUNTABLE_CASES,
  MODAL_CASES,
  SUBJUNCTIVE_CAUSATIVE_CASES,
  INVERSION_CASES,
  PARALLEL_TRIPLETS,
  DOUBLE_COMPARATIVE_CASES,
  TENSE_CASES,
  CONDITIONAL_CASES,
} from "./grammar-corpus";
import type { VocabItem } from "./itp-data";

export type OptionLetter = "A" | "B" | "C" | "D";

export type StructureRuleFilter =
  | "ALL"
  | "TENSES_PASSIVE"
  | "CONDITIONALS"
  | "SV_AGREEMENT"
  | "WORD_FORM"
  | "INVERSION_PARALLEL"
  | "MODALS_SUBJUNCTIVE"
  | "COUNTABLE";

export interface GeneratedQuestion {
  id: string;
  kind: "STRUCTURE" | "VOCAB";
  part: "STRUCTURE" | "WRITTEN_EXPRESSION" | "VOCAB";
  ruleLabel: string;
  prompt: string;
  optionA: string;
  optionB: string;
  optionC: string;
  optionD: string;
  correctOption: OptionLetter;
  explanation: string;
}

const LETTERS: OptionLetter[] = ["A", "B", "C", "D"];

function shuffleArray<T>(arr: readonly T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function pickRandom<T>(arr: readonly T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function buildShuffledOptions(
  correctText: string,
  distractors: [string, string, string]
): {
  optionA: string;
  optionB: string;
  optionC: string;
  optionD: string;
  correctOption: OptionLetter;
} {
  const entries = shuffleArray([
    { text: correctText, isCorrect: true },
    { text: distractors[0], isCorrect: false },
    { text: distractors[1], isCorrect: false },
    { text: distractors[2], isCorrect: false },
  ]);
  const correctIdx = entries.findIndex((e) => e.isCorrect);
  return {
    optionA: entries[0].text,
    optionB: entries[1].text,
    optionC: entries[2].text,
    optionD: entries[3].text,
    correctOption: LETTERS[correctIdx],
  };
}

function genSubjectVerb(seq: number): GeneratedQuestion {
  const item = pickRandom(SV_CONTAINERS);
  const useWrittenExpression = Math.random() < 0.5;

  if (useWrittenExpression) {
    const words = item.complement.split(" ");
    const tailWord = words[words.length - 1];
    const prefix = words.slice(0, -1).join(" ");
    return {
      id: `gen-sv-${seq}-${Math.random().toString(36).slice(2, 6)}`,
      kind: "STRUCTURE",
      part: "WRITTEN_EXPRESSION",
      ruleLabel: "Subject-Verb Agreement",
      prompt: `[A]${item.singularNoun}[/A] of [B]${item.pluralItems}[/B] [C]${item.wrongPluralVerb}[/C] ${prefix} [D]${tailWord}[/D].`,
      optionA: item.singularNoun,
      optionB: item.pluralItems,
      optionC: item.wrongPluralVerb,
      optionD: tailWord,
      correctOption: "C",
      explanation: `Subjek inti adalah '${item.singularNoun}' (tunggal), bukan kata benda setelah preposisi 'of'. Gunakan '${item.singularVerb}', bukan '${item.wrongPluralVerb}'.`,
    };
  }

  const distractors: [string, string, string] = [
    item.wrongPluralVerb,
    `${item.singularVerb} being`,
    `to ${item.singularVerb === "is" || item.singularVerb === "was" ? "be" : item.singularVerb}`,
  ];
  const opts = buildShuffledOptions(item.singularVerb, distractors);

  return {
    id: `gen-sv-${seq}-${Math.random().toString(36).slice(2, 6)}`,
    kind: "STRUCTURE",
    part: "STRUCTURE",
    ruleLabel: "Subject-Verb Agreement",
    prompt: `${item.singularNoun} of ${item.pluralItems} _______ ${item.complement}.`,
    ...opts,
    explanation: `Subjek inti kalimat adalah '${item.singularNoun}' (tunggal), sehingga membutuhkan verb tunggal '${item.singularVerb}'.`,
  };
}

function genWordForm(seq: number): GeneratedQuestion {
  const wf = pickRandom(WORD_FAMILIES);
  const variant = Math.floor(Math.random() * 3);

  if (variant === 0) {
    // Structure completion: adjective before noun
    const opts = buildShuffledOptions(wf.adj, [wf.noun, wf.adv, wf.verb]);
    return {
      id: `gen-wf-${seq}-${Math.random().toString(36).slice(2, 6)}`,
      kind: "STRUCTURE",
      part: "STRUCTURE",
      ruleLabel: "Word Form (Adjective)",
      prompt: `${wf.adjFrame.before} _______ ${wf.adjFrame.after}`,
      ...opts,
      explanation: `Posisi sebelum kata benda membutuhkan adjective '${wf.adj}' (bukan noun '${wf.noun}' atau adverb '${wf.adv}').`,
    };
  }

  if (variant === 1) {
    // Written Expression: adjective mistakenly used instead of adverb after verb
    const prompt = `[A]${wf.advFrame.subject}[/A] [B]${wf.advFrame.verbPresent3sg}[/B] ${wf.advFrame.object} [C]${wf.adj}[/C] in recent [D]trials[/D].`;
    return {
      id: `gen-wf-${seq}-${Math.random().toString(36).slice(2, 6)}`,
      kind: "STRUCTURE",
      part: "WRITTEN_EXPRESSION",
      ruleLabel: "Word Form (Adverb)",
      prompt,
      optionA: wf.advFrame.subject,
      optionB: wf.advFrame.verbPresent3sg,
      optionC: wf.adj,
      optionD: "trials",
      correctOption: "C",
      explanation: `Untuk menerangkan kata kerja '${wf.advFrame.verbPresent3sg}', gunakan bentuk adverb '${wf.adv}', bukan adjective '${wf.adj}'.`,
    };
  }

  // Structure completion: noun after determiner 'the'
  const opts = buildShuffledOptions(wf.noun, [wf.adj, wf.adv, wf.verb]);
  return {
    id: `gen-wf-${seq}-${Math.random().toString(36).slice(2, 6)}`,
    kind: "STRUCTURE",
    part: "STRUCTURE",
    ruleLabel: "Word Form (Noun)",
    prompt: `${wf.nounFrame.before} _______ ${wf.nounFrame.after}`,
    ...opts,
    explanation: `Posisi kata benda ini membutuhkan noun '${wf.noun}' (bukan adjective '${wf.adj}' atau adverb '${wf.adv}').`,
  };
}

function genInversionOrParallel(seq: number): GeneratedQuestion {
  const mode = Math.floor(Math.random() * 3);

  if (mode === 0) {
    const inv = pickRandom(INVERSION_CASES);
    const correct = `${inv.auxiliary} ${inv.subject} ${inv.verbPhrase}`;
    const opts = buildShuffledOptions(correct, [
      inv.wrongOrderA,
      inv.wrongOrderB,
      inv.wrongOrderC,
    ]);
    return {
      id: `gen-inv-${seq}-${Math.random().toString(36).slice(2, 6)}`,
      kind: "STRUCTURE",
      part: "STRUCTURE",
      ruleLabel: "Inversion",
      prompt: `${inv.adverb} _______ ${inv.tail}`,
      ...opts,
      explanation: `Adverb negatif '${inv.adverb}' di awal kalimat memicu inversion: Auxiliary ('${inv.auxiliary}') + Subject ('${inv.subject}') + Verb ('${inv.verbPhrase}').`,
    };
  }

  if (mode === 1) {
    const par = pickRandom(PARALLEL_TRIPLETS);
    const opts = buildShuffledOptions(par.correct3, par.wrong3);
    return {
      id: `gen-par-${seq}-${Math.random().toString(36).slice(2, 6)}`,
      kind: "STRUCTURE",
      part: "STRUCTURE",
      ruleLabel: "Parallel Structure",
      prompt: `${par.subjectVerb} ${par.item1}, ${par.item2}, and _______.`,
      ...opts,
      explanation: par.explanation,
    };
  }

  const cmp = pickRandom(DOUBLE_COMPARATIVE_CASES);
  const opts = buildShuffledOptions(cmp.correctClause2Start, cmp.wrongStarts);
  return {
    id: `gen-cmp-${seq}-${Math.random().toString(36).slice(2, 6)}`,
    kind: "STRUCTURE",
    part: "STRUCTURE",
    ruleLabel: "Double Comparative",
    prompt: `${cmp.clause1} _______ ${cmp.clause2Rest}`,
    ...opts,
    explanation: `Pola double comparative wajib diawali 'the + comparative' pada kedua klausa ('${cmp.correctClause2Start}').`,
  };
}

function genModalsOrSubjunctive(seq: number): GeneratedQuestion {
  if (Math.random() < 0.55) {
    const m = pickRandom(MODAL_CASES);
    const wrong = pickRandom(m.wrongForms);
    const words = m.tail.split(" ");
    const lastWord = words[words.length - 1].replace(/\.$/, "");
    const mid = words.slice(0, -1).join(" ");
    const prompt = `[A]${m.subject}[/A] [B]${m.modal}[/B] [C]${wrong}[/C] ${mid} [D]${lastWord}[/D].`;

    return {
      id: `gen-mod-${seq}-${Math.random().toString(36).slice(2, 6)}`,
      kind: "STRUCTURE",
      part: "WRITTEN_EXPRESSION",
      ruleLabel: "Modals + Base Verb",
      prompt,
      optionA: m.subject,
      optionB: m.modal,
      optionC: wrong,
      optionD: lastWord,
      correctOption: "C",
      explanation: `Setelah modal '${m.modal}', kata kerja harus selalu berbentuk base form (V1): '${m.baseVerb}', bukan '${wrong}'.`,
    };
  }

  const sc = pickRandom(SUBJUNCTIVE_CAUSATIVE_CASES);
  const prompt = sc.promptTemplate.replace("{V}", sc.wrongVerb);
  return {
    id: `gen-sub-${seq}-${Math.random().toString(36).slice(2, 6)}`,
    kind: "STRUCTURE",
    part: "WRITTEN_EXPRESSION",
    ruleLabel: sc.kind === "SUBJUNCTIVE" ? "Subjunctive" : "Causative",
    prompt,
    optionA: sc.otherWords[0],
    optionB: sc.wrongVerb,
    optionC: sc.otherWords[1],
    optionD: sc.otherWords[2],
    correctOption: "B",
    explanation: sc.explanation,
  };
}

function genCountableUncountable(seq: number): GeneratedQuestion {
  const c = pickRandom(UNCOUNTABLE_CASES);
  const testPluralTrap = Boolean(c.wrongPluralNoun) && Math.random() < 0.5;

  if (testPluralTrap && c.wrongPluralNoun) {
    const tailWords = c.sentenceAfter.replace(/\.$/, "").split(" ");
    const tailAnchor = tailWords[tailWords.length - 1];
    const tailPrefix = tailWords.slice(0, -1).join(" ");

    return {
      id: `gen-cnt-${seq}-${Math.random().toString(36).slice(2, 6)}`,
      kind: "STRUCTURE",
      part: "WRITTEN_EXPRESSION",
      ruleLabel: "Uncountable Nouns",
      prompt: `[A]${c.sentenceBefore}[/A] [B]${c.goodQuantifier}[/B] [C]${c.wrongPluralNoun}[/C] ${tailPrefix} [D]${tailAnchor}[/D].`,
      optionA: c.sentenceBefore,
      optionB: c.goodQuantifier,
      optionC: c.wrongPluralNoun,
      optionD: tailAnchor,
      correctOption: "C",
      explanation: `'${c.uncountableNoun}' adalah uncountable noun sehingga tidak pernah berbentuk jamak ('${c.wrongPluralNoun}').`,
    };
  }

  const tailWords = c.sentenceAfter.replace(/\.$/, "").split(" ");
  const tailAnchor = tailWords[tailWords.length - 1];
  const tailPrefix = tailWords.slice(0, -1).join(" ");

  return {
    id: `gen-cnt-${seq}-${Math.random().toString(36).slice(2, 6)}`,
    kind: "STRUCTURE",
    part: "WRITTEN_EXPRESSION",
    ruleLabel: "Quantifier Agreement",
    prompt: `[A]${c.sentenceBefore}[/A] [B]${c.wrongQuantifier}[/B] [C]${c.uncountableNoun}[/C] ${tailPrefix} [D]${tailAnchor}[/D].`,
    optionA: c.sentenceBefore,
    optionB: c.wrongQuantifier,
    optionC: c.uncountableNoun,
    optionD: tailAnchor,
    correctOption: "B",
    explanation: `Karena '${c.uncountableNoun}' tidak dapat dihitung (uncountable), gunakan quantifier '${c.goodQuantifier}', bukan '${c.wrongQuantifier}'.`,
  };
}

function genTensesPassive(seq: number): GeneratedQuestion {
  const t = pickRandom(TENSE_CASES);
  const useWrittenExpr = Math.random() < 0.5;

  if (useWrittenExpr) {
    const annotatedTail = t.afterBlank
      .replace(t.weAnchorA, `[C]${t.weAnchorA}[/C]`)
      .replace(t.weAnchorD, `[D]${t.weAnchorD}[/D]`);
    return {
      id: `gen-tns-${seq}-${Math.random().toString(36).slice(2, 6)}`,
      kind: "STRUCTURE",
      part: "WRITTEN_EXPRESSION",
      ruleLabel: "Tenses & Passive",
      prompt: `[A]${t.beforeBlank}[/A] [B]${t.wrongVerb}[/B] ${annotatedTail}`,
      optionA: t.beforeBlank,
      optionB: t.wrongVerb,
      optionC: t.weAnchorA,
      optionD: t.weAnchorD,
      correctOption: "B",
      explanation: t.explanation,
    };
  }

  const opts = buildShuffledOptions(t.correctVerb, t.distractors);
  return {
    id: `gen-tns-${seq}-${Math.random().toString(36).slice(2, 6)}`,
    kind: "STRUCTURE",
    part: "STRUCTURE",
    ruleLabel: "Tenses & Passive",
    prompt: `${t.beforeBlank} _______ ${t.afterBlank}`,
    ...opts,
    explanation: t.explanation,
  };
}

function genConditionals(seq: number): GeneratedQuestion {
  const c = pickRandom(CONDITIONAL_CASES);
  const opts = buildShuffledOptions(c.correctOption, c.distractors);
  return {
    id: `gen-cnd-${seq}-${Math.random().toString(36).slice(2, 6)}`,
    kind: "STRUCTURE",
    part: "STRUCTURE",
    ruleLabel: "Conditionals",
    prompt: c.prompt,
    ...opts,
    explanation: c.explanation,
  };
}

export function generateStructureQuestions(
  count = 10,
  rule: StructureRuleFilter = "ALL"
): GeneratedQuestion[] {
  const generatorsByRule: Record<
    Exclude<StructureRuleFilter, "ALL">,
    (seq: number) => GeneratedQuestion
  > = {
    TENSES_PASSIVE: genTensesPassive,
    CONDITIONALS: genConditionals,
    SV_AGREEMENT: genSubjectVerb,
    WORD_FORM: genWordForm,
    INVERSION_PARALLEL: genInversionOrParallel,
    MODALS_SUBJUNCTIVE: genModalsOrSubjunctive,
    COUNTABLE: genCountableUncountable,
  };

  const allGenerators = Object.values(generatorsByRule);
  const results: GeneratedQuestion[] = [];
  const seenPrompts = new Set<string>();

  let attempts = 0;
  const maxAttempts = count * 12;

  while (results.length < count && attempts < maxAttempts) {
    attempts += 1;
    const fn =
      rule === "ALL"
        ? allGenerators[(results.length + attempts) % allGenerators.length]
        : generatorsByRule[rule];
    const item = fn(results.length + 1);
    if (!seenPrompts.has(item.prompt)) {
      seenPrompts.add(item.prompt);
      results.push(item);
    }
  }

  return results;
}

export function generateVocabQuestions(
  vocabItems: VocabItem[],
  count = 10
): GeneratedQuestion[] {
  if (vocabItems.length < 4) return [];

  const pool = shuffleArray(vocabItems);
  const selected = pool.slice(0, Math.min(count, pool.length));

  return selected.map((item, idx) => {
    const primarySynonym = item.synonyms.split(",")[0].trim();

    // Pick distractors from the same category and partOfSpeech first
    const samePos = vocabItems.filter(
      (v) =>
        v.id !== item.id &&
        v.category === item.category &&
        v.partOfSpeech === item.partOfSpeech
    );
    const sameCat = vocabItems.filter(
      (v) => v.id !== item.id && v.category === item.category
    );

    const distractorSource = shuffleArray(
      samePos.length >= 3 ? samePos : sameCat.length >= 3 ? sameCat : vocabItems.filter((v) => v.id !== item.id)
    );

    const distractorTexts: string[] = [];
    for (const d of distractorSource) {
      const syn = d.synonyms.split(",")[0].trim();
      if (
        syn.toLowerCase() !== primarySynonym.toLowerCase() &&
        !distractorTexts.includes(syn)
      ) {
        distractorTexts.push(syn);
      }
      if (distractorTexts.length === 3) break;
    }

    while (distractorTexts.length < 3) {
      distractorTexts.push(`option ${distractorTexts.length + 1}`);
    }

    const opts = buildShuffledOptions(primarySynonym, [
      distractorTexts[0],
      distractorTexts[1],
      distractorTexts[2],
    ]);

    const prompt =
      item.category === "ACADEMIC_WORD"
        ? `In the sentence "${item.exampleEn}", the word "${item.term}" is closest in meaning to:`
        : `In the expression "${item.exampleEn}", the phrase "${item.term}" is closest in meaning to:`;

    return {
      id: `gen-voc-${idx + 1}-${item.id}`,
      kind: "VOCAB",
      part: "VOCAB",
      ruleLabel:
        item.category === "ACADEMIC_WORD"
          ? `Academic Word (${item.partOfSpeech})`
          : "Campus Idiom",
      prompt,
      ...opts,
      explanation: `"${item.term}" (${item.partOfSpeech}) berarti "${item.meaningId}". Sinonim TOEFL: ${item.synonyms}.`,
    };
  });
}
