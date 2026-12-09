import { Suspense } from "react";
import { connection } from "next/server";
import { getVocabItems } from "@/lib/itp-data";
import {
  generateStructureQuestions,
  generateVocabQuestions,
  type StructureRuleFilter,
} from "@/lib/question-generator";
import { GeneratedDrillRunner } from "@/components/GeneratedDrillRunner";

async function GeneratorLoader({
  searchParams,
}: {
  searchParams: Promise<{ type?: string; rule?: string }>;
}) {
  await connection();
  const sp = await searchParams;
  const type = sp.type === "vocab" ? "vocab" : "structure";
  const rule = (sp.rule ?? "ALL") as StructureRuleFilter;

  const initialItems =
    type === "vocab"
      ? generateVocabQuestions(await getVocabItems(), 10)
      : generateStructureQuestions(10, rule);

  return (
    <GeneratedDrillRunner
      initialType={type}
      initialRule={rule}
      initialItems={initialItems}
    />
  );
}

export default function GeneratorLatihanPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string; rule?: string }>;
}) {
  return (
    <div className="space-y-6">
      <div className="border-b border-zinc-200 pb-4">
        <h1 className="text-xl font-semibold tracking-tight text-zinc-950">
          Generator Latihan Otomatis
        </h1>
      </div>

      <Suspense
        fallback={
          <div className="text-sm text-zinc-500">Menyiapkan paket soal...</div>
        }
      >
        <GeneratorLoader searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
