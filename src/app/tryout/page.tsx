import { Suspense } from "react";
import { getTryoutQuestions } from "@/lib/itp-data";
import { TryoutRunner } from "@/components/TryoutRunner";

async function TryoutLoader() {
  const questions = await getTryoutQuestions();
  return <TryoutRunner questions={questions} />;
}

export default function TryoutPage() {
  return (
    <Suspense
      fallback={<div className="text-sm text-zinc-500">Menyiapkan simulasi...</div>}
    >
      <TryoutLoader />
    </Suspense>
  );
}
