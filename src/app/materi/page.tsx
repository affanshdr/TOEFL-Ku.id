import { Suspense } from "react";
import Link from "next/link";
import { getModulesWithLessons } from "@/lib/itp-data";
import { SECTION_META, SECTION_ORDER, slugToSection } from "@/lib/itp-scoring";

async function MateriList({
  searchParams,
}: {
  searchParams: Promise<{ section?: string }>;
}) {
  const { section: sectionParam } = await searchParams;
  const activeSection = sectionParam ? slugToSection(sectionParam) : null;
  const modules = await getModulesWithLessons(activeSection ?? undefined);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-200 pb-4">
        <h1 className="text-xl font-semibold tracking-tight text-zinc-950">
          Materi TOEFL ITP
        </h1>

        <div className="flex flex-wrap gap-1.5 text-xs">
          <Link
            href="/materi"
            className={`rounded-md px-3 py-1.5 font-medium ${
              !activeSection
                ? "bg-zinc-900 text-white"
                : "border border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-100"
            }`}
          >
            Semua
          </Link>
          {SECTION_ORDER.map((key) => {
            const meta = SECTION_META[key];
            const isActive = activeSection === key;
            return (
              <Link
                key={key}
                href={`/materi?section=${meta.slug}`}
                className={`rounded-md px-3 py-1.5 font-medium ${
                  isActive
                    ? "bg-zinc-900 text-white"
                    : "border border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-100"
                }`}
              >
                {meta.shortLabel}
              </Link>
            );
          })}
        </div>
      </div>

      {modules.length === 0 ? (
        <p className="text-sm text-zinc-600">Belum ada modul materi.</p>
      ) : (
        <div className="space-y-4">
          {modules.map((mod) => (
            <div
              key={mod.id}
              className="rounded-lg border border-zinc-200 bg-white p-5"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <span className="text-[11px] font-medium uppercase tracking-wider text-zinc-500">
                    {SECTION_META[mod.section].shortLabel}
                  </span>
                  <h2 className="text-base font-semibold text-zinc-950">
                    {mod.title}
                  </h2>
                </div>
                <span className="font-mono text-xs text-zinc-500">
                  {mod.lessons.length} materi · {mod.questionCount} soal
                </span>
              </div>

              <p className="mt-1 text-sm text-zinc-600">{mod.summary}</p>

              {mod.lessons.length > 0 ? (
                <ul className="mt-4 divide-y divide-zinc-100 border-t border-zinc-100">
                  {mod.lessons.map((lesson) => (
                    <li key={lesson.id}>
                      <Link
                        href={`/materi/${lesson.slug}`}
                        className="flex items-center justify-between py-2.5 text-sm text-zinc-800 hover:text-blue-700"
                      >
                        <span>{lesson.title}</span>
                        <span className="text-xs text-zinc-400">Buka →</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function MateriPage({
  searchParams,
}: {
  searchParams: Promise<{ section?: string }>;
}) {
  return (
    <Suspense
      fallback={<div className="text-sm text-zinc-500">Memuat materi...</div>}
    >
      <MateriList searchParams={searchParams} />
    </Suspense>
  );
}
