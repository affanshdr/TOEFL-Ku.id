import { Suspense } from "react";
import Link from "next/link";
import { getVocabItems } from "@/lib/itp-data";
import { VocabFilterList } from "@/components/VocabFilterList";

async function KosakataContent() {
  const items = await getVocabItems();
  return <VocabFilterList items={items} />;
}

export default function KosakataPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4 border-b border-zinc-200 pb-4">
        <h1 className="text-xl font-semibold tracking-tight text-zinc-950">
          Korpus Kosakata & Idiom
        </h1>
        <Link
          href="/latihan/generator?type=vocab"
          className="rounded-md bg-zinc-900 px-3 py-1.5 text-xs font-medium text-white hover:bg-zinc-800"
        >
          Kuis Kosakata →
        </Link>
      </div>

      <Suspense
        fallback={<div className="text-sm text-zinc-500">Memuat kosakata...</div>}
      >
        <KosakataContent />
      </Suspense>
    </div>
  );
}
