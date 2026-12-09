import { Suspense } from "react";
import { getTryoutQuestions } from "@/lib/itp-data";
import { getSessionKey } from "@/lib/session";
import { TryoutRunner } from "@/components/TryoutRunner";

async function TryoutLoader() {
  const sessionKey = await getSessionKey();
  const questions = await getTryoutQuestions(sessionKey);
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
