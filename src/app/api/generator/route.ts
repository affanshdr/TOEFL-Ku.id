import { NextResponse } from "next/server";
import { getVocabItems } from "@/lib/itp-data";
import {
  generateStructureQuestions,
  generateVocabQuestions,
  type StructureRuleFilter,
} from "@/lib/question-generator";

const VALID_RULES = new Set<StructureRuleFilter>([
  "ALL",
  "TENSES_PASSIVE",
  "CONDITIONALS",
  "SV_AGREEMENT",
  "WORD_FORM",
  "INVERSION_PARALLEL",
  "MODALS_SUBJUNCTIVE",
  "COUNTABLE",
]);

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const type = searchParams.get("type") === "vocab" ? "vocab" : "structure";
    const rawCount = Number(searchParams.get("count") ?? "10");
    const count = Number.isFinite(rawCount)
      ? Math.max(5, Math.min(30, Math.round(rawCount)))
      : 10;

    if (type === "vocab") {
      const vocabItems = await getVocabItems();
      const items = generateVocabQuestions(vocabItems, count);
      return NextResponse.json({ type, items });
    }

    const rawRule = (searchParams.get("rule") ?? "ALL") as StructureRuleFilter;
    const rule = VALID_RULES.has(rawRule) ? rawRule : "ALL";
    const items = generateStructureQuestions(count, rule);
    return NextResponse.json({ type, rule, items });
  } catch {
    return NextResponse.json(
      { error: "Gagal men-generate soal." },
      { status: 500 }
    );
  }
}
