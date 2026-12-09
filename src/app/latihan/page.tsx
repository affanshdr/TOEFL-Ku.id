import { Suspense } from "react";
import Link from "next/link";
import { getHomeStats } from "@/lib/itp-data";
import { SECTION_META, SECTION_ORDER } from "@/lib/itp-scoring";

async function LatihanIndexContent() {
  const stats = await getHomeStats();

  return (
    <div className="space-y-6">
      <div className="border-b border-zinc-200 pb-4">
        <h1 className="text-xl font-semibold tracking-tight text-zinc-950">
          Latihan per Bagian
        </h1>
      </div>

      <div className="divide-y divide-zinc-200 overflow-hidden rounded-lg border border-zinc-200 bg-white">
        {SECTION_ORDER.map((key) => {
          const meta = SECTION_META[key];
          const count = stats.questionsBySection[key];

          return (
            <Link
              key={key}
              href={`/latihan/${meta.slug}`}
              className="flex items-center justify-between gap-4 px-5 py-4 transition-colors hover:bg-zinc-50"
            >
              <div>
                <p className="text-base font-medium text-zinc-950">
                  {meta.label}
                </p>
                <p className="mt-0.5 font-mono text-xs text-zinc-500">
                  Standar tes: {meta.standardQuestions} soal ·{" "}
                  {meta.standardMinutes} mnt
                </p>
              </div>
              <div className="flex items-center gap-4">
                <span className="font-mono text-xs text-zinc-600">
                  {count} soal
                </span>
                <span className="text-sm font-medium text-blue-700">
                  Mulai →
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

export default function LatihanPage() {
  return (
    <Suspense
      fallback={<div className="text-sm text-zinc-500">Memuat latihan...</div>}
    >
      <LatihanIndexContent />
    </Suspense>
  );
}
