import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getLessonBySlug } from "@/lib/itp-data";
import { SECTION_META } from "@/lib/itp-scoring";
import { MarkdownLite } from "@/components/MarkdownLite";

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
    <article className="mx-auto max-w-3xl space-y-6">
      <div className="flex items-center gap-2 text-xs text-zinc-500">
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

      <header className="border-b border-zinc-200 pb-4">
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-950">
          {lesson.title}
        </h1>
        <p className="mt-1 text-xs text-zinc-500">{lesson.module.title}</p>
      </header>

      <div className="rounded-lg border border-zinc-200 bg-white p-6">
        <MarkdownLite content={lesson.bodyMarkdown} />
      </div>

      <div className="flex items-center justify-between pt-2">
        <Link
          href="/materi"
          className="text-sm text-zinc-600 hover:text-zinc-950"
        >
          ← Semua Materi
        </Link>
        <Link
          href={`/latihan/${meta.slug}`}
          className="rounded-md bg-zinc-900 px-3.5 py-2 text-xs font-medium text-white hover:bg-zinc-800"
        >
          Latihan {meta.shortLabel}
        </Link>
      </div>
    </article>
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
