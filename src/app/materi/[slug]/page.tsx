import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getLessonBySlug } from "@/lib/itp-data";
import { SECTION_META } from "@/lib/itp-scoring";
import { MarkdownLite } from "@/components/MarkdownLite";
import { LessonMiniCheck } from "@/components/LessonMiniCheck";

async function LessonContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const lesson = await getLessonBySlug(slug);
  if (!lesson) notFound();

  const meta = SECTION_META[lesson.module.section];

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <aside className="lg:col-span-4">
        <div className="rounded-lg border border-zinc-200 bg-white p-4 lg:sticky lg:top-20">
          <p className="text-[11px] font-medium uppercase tracking-wider text-zinc-500">
            {meta.shortLabel}
          </p>
          <h2 className="mt-0.5 text-sm font-semibold text-zinc-950">
            {lesson.module.title}
          </h2>

          <ul className="mt-3 space-y-1 border-t border-zinc-100 pt-3">
            {lesson.moduleLessons.map((item, idx) => {
              const isCurrent = item.slug === lesson.slug;
              return (
                <li key={item.slug}>
                  <Link
                    href={`/materi/${item.slug}`}
                    className={`block rounded-md px-2.5 py-1.5 text-xs leading-snug transition-colors ${
                      isCurrent
                        ? "bg-zinc-900 font-medium text-white"
                        : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950"
                    }`}
                  >
                    <span className="mr-1.5 font-mono opacity-70">
                      {idx + 1}.
                    </span>
                    {item.title}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="mt-4 flex items-center justify-between border-t border-zinc-100 pt-3 text-xs">
            <Link
              href={`/materi?section=${meta.slug}`}
              className="text-zinc-600 hover:text-zinc-950"
            >
              ← Daftar Materi
            </Link>
            <Link
              href={`/latihan/${meta.slug}`}
              className="font-medium text-blue-700 hover:underline"
            >
              Latihan {meta.shortLabel} →
            </Link>
          </div>
        </div>
      </aside>

      <article className="space-y-6 lg:col-span-8">
        <header className="border-b border-zinc-200 pb-4">
          <div className="mb-2 flex items-center gap-2 text-xs text-zinc-500">
            <Link href="/materi" className="hover:text-zinc-900">
              Materi
            </Link>
            <span>/</span>
            <Link
              href={`/materi?section=${meta.slug}`}
              className="hover:text-zinc-900"
            >
              {meta.shortLabel}
            </Link>
          </div>
          <h1 className="text-2xl font-semibold tracking-tight text-zinc-950">
            {lesson.title}
          </h1>
        </header>

        <div className="rounded-lg border border-zinc-200 bg-white p-6">
          <MarkdownLite content={lesson.bodyMarkdown} />
        </div>

        <LessonMiniCheck questions={lesson.moduleQuestions} />

        <nav className="grid gap-3 border-t border-zinc-200 pt-4 sm:grid-cols-2">
          {lesson.prevLesson ? (
            <Link
              href={`/materi/${lesson.prevLesson.slug}`}
              className="rounded-lg border border-zinc-200 bg-white px-4 py-3 text-left transition-colors hover:border-zinc-400"
            >
              <span className="block text-[11px] uppercase tracking-wider text-zinc-400">
                ← Sebelumnya
              </span>
              <span className="mt-0.5 block text-sm font-medium text-zinc-900">
                {lesson.prevLesson.title}
              </span>
            </Link>
          ) : (
            <div />
          )}

          {lesson.nextLesson ? (
            <Link
              href={`/materi/${lesson.nextLesson.slug}`}
              className="rounded-lg border border-zinc-200 bg-white px-4 py-3 text-right transition-colors hover:border-zinc-400"
            >
              <span className="block text-[11px] uppercase tracking-wider text-zinc-400">
                Berikutnya →
              </span>
              <span className="mt-0.5 block text-sm font-medium text-zinc-900">
                {lesson.nextLesson.title}
              </span>
            </Link>
          ) : (
            <div />
          )}
        </nav>
      </article>
    </div>
  );
}

export default function LessonDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={<div className="text-sm text-zinc-500">Memuat pelajaran...</div>}
    >
      <LessonContent params={params} />
    </Suspense>
  );
}
