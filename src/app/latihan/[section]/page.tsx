import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getQuestionsBySection } from "@/lib/itp-data";
import { slugToSection } from "@/lib/itp-scoring";
import { PracticeRunner } from "@/components/PracticeRunner";

async function PracticeSectionLoader({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section: sectionSlug } = await params;
  const section = slugToSection(sectionSlug);
  if (!section) notFound();

  const questions = await getQuestionsBySection(section);
  return <PracticeRunner section={section} questions={questions} />;
}

export default function LatihanSectionPage({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  return (
    <Suspense
      fallback={<div className="text-sm text-zinc-500">Memuat soal...</div>}
    >
      <PracticeSectionLoader params={params} />
    </Suspense>
  );
}
