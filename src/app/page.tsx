import { Suspense } from "react";
import Link from "next/link";
import { getHomeStats, getAttemptsBySession } from "@/lib/itp-data";
import { getSessionKey } from "@/lib/session";
import { SECTION_META, SECTION_ORDER } from "@/lib/itp-scoring";

async function HomeContent() {
  const sessionKey = await getSessionKey();
  const [stats, attempts] = await Promise.all([
    getHomeStats(),
    getAttemptsBySession(sessionKey),
  ]);

  const latestTryout = attempts.find((a) => a.mode === "TRYOUT");

  return (
    <div className="space-y-8">
      <section className="flex flex-wrap items-end justify-between gap-4 border-b border-zinc-200 pb-6">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-zinc-950">
            Persiapan TOEFL ITP
          </h1>
          <p className="mt-1 text-sm text-zinc-600">
            140 soal · 115 menit · Skala 310–677
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Link
            href="/latihan"
            className="rounded-md border border-zinc-300 bg-white px-3.5 py-2 text-sm font-medium text-zinc-800 hover:bg-zinc-100"
          >
            Latihan Soal
          </Link>
          <Link
            href="/tryout"
            className="rounded-md bg-zinc-900 px-3.5 py-2 text-sm font-medium text-white hover:bg-zinc-800"
          >
            Mulai Tryout
          </Link>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        {SECTION_ORDER.map((key) => {
          const meta = SECTION_META[key];
          const lessonCount = stats.lessonsBySection[key];
          const questionCount = stats.questionsBySection[key];

          return (
            <div
              key={key}
              className="flex flex-col justify-between rounded-lg border border-zinc-200 bg-white p-5"
            >
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">
                  {meta.shortLabel}
                </p>
                <h2 className="mt-1 text-base font-semibold text-zinc-950">
                  {meta.label}
                </h2>
                <p className="mt-2 font-mono text-xs text-zinc-500">
                  {meta.standardQuestions} soal · {meta.standardMinutes} mnt
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-zinc-100 pt-3 text-xs">
                <span className="text-zinc-500">
                  {lessonCount} materi · {questionCount} soal
                </span>
                <div className="flex items-center gap-3 font-medium">
                  <Link
                    href={`/materi?section=${meta.slug}`}
                    className="text-zinc-700 hover:text-zinc-950 hover:underline"
                  >
                    Materi
                  </Link>
                  <Link
                    href={`/latihan/${meta.slug}`}
                    className="text-blue-700 hover:underline"
                  >
                    Latihan
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </section>

      {latestTryout ? (
        <section className="flex items-center justify-between rounded-lg border border-zinc-200 bg-white px-5 py-4">
          <div className="flex items-center gap-4">
            <span className="text-xs font-medium uppercase tracking-wider text-zinc-500">
              Tryout Terakhir
            </span>
            <span className="font-mono text-lg font-semibold text-zinc-950">
              {latestTryout.totalScore ?? "-"}
            </span>
            <span className="font-mono text-xs text-zinc-500">
              L:{latestTryout.listeningScaled ?? "-"} · S:
              {latestTryout.structureScaled ?? "-"} · R:
              {latestTryout.readingScaled ?? "-"}
            </span>
          </div>
          <Link
            href="/skor"
            className="text-xs font-medium text-blue-700 hover:underline"
          >
            Semua Riwayat
          </Link>
        </section>
      ) : null}
    </div>
  );
}

export default function HomePage() {
  return (
    <Suspense
      fallback={
        <div className="text-sm text-zinc-500">Memuat ringkasan...</div>
      }
    >
      <HomeContent />
    </Suspense>
  );
}
