import { Suspense } from "react";
import { getVocabItems } from "@/lib/itp-data";
import { VocabFilterList } from "@/components/VocabFilterList";

async function KosakataContent() {
  const items = await getVocabItems();
  return <VocabFilterList items={items} />;
}

export default function KosakataPage() {
  return (
    <div className="space-y-6">
      <div className="border-b border-zinc-200 pb-4">
        <h1 className="text-xl font-semibold tracking-tight text-zinc-950">
          Korpus Kosakata & Idiom
        </h1>
      </div>

      <Suspense
        fallback={<div className="text-sm text-zinc-500">Memuat kosakata...</div>}
      >
        <KosakataContent />
      </Suspense>
    </div>
  );
}
