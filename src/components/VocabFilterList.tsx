"use client";

import { useState, useMemo } from "react";
import type { VocabItem } from "@/lib/itp-data";

type FilterType = "ALL" | "ACADEMIC_WORD" | "CAMPUS_IDIOM";

export function VocabFilterList({ items }: { items: VocabItem[] }) {
  const [filter, setFilter] = useState<FilterType>("ALL");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      if (filter !== "ALL" && item.category !== filter) return false;
      if (!q) return true;
      return (
        item.term.toLowerCase().includes(q) ||
        item.meaningId.toLowerCase().includes(q) ||
        item.synonyms.toLowerCase().includes(q)
      );
    });
  }, [items, filter, query]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5 text-xs">
          {(
            [
              ["ALL", "Semua"],
              ["ACADEMIC_WORD", "Kosakata Akademik"],
              ["CAMPUS_IDIOM", "Idiom Kampus"],
            ] as const
          ).map(([val, label]) => (
            <button
              key={val}
              type="button"
              onClick={() => setFilter(val)}
              className={`rounded-md px-3 py-1.5 font-medium transition-colors ${
                filter === val
                  ? "bg-zinc-900 text-white"
                  : "border border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-100"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Cari kata, arti, atau sinonim..."
          className="w-full rounded-md border border-zinc-300 bg-white px-3 py-1.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-900 focus:outline-none sm:w-64"
        />
      </div>

      <p className="font-mono text-xs text-zinc-500">
        {filtered.length} entri
      </p>

      <div className="overflow-x-auto rounded-lg border border-zinc-200 bg-white">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-zinc-200 bg-zinc-50 text-xs uppercase text-zinc-500">
            <tr>
              <th className="px-4 py-2.5 font-medium">Kata / Idiom</th>
              <th className="px-4 py-2.5 font-medium">Arti</th>
              <th className="px-4 py-2.5 font-medium">Sinonim TOEFL</th>
              <th className="hidden px-4 py-2.5 font-medium md:table-cell">
                Contoh
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-100">
            {filtered.map((item) => (
              <tr key={item.id}>
                <td className="whitespace-nowrap px-4 py-3 align-top">
                  <span className="font-medium text-zinc-950">{item.term}</span>
                  <span className="ml-1.5 font-mono text-[11px] text-zinc-400">
                    {item.partOfSpeech}
                  </span>
                </td>
                <td className="px-4 py-3 align-top text-zinc-800">
                  {item.meaningId}
                </td>
                <td className="px-4 py-3 align-top text-zinc-600">
                  {item.synonyms}
                </td>
                <td className="hidden px-4 py-3 align-top text-xs leading-relaxed text-zinc-500 md:table-cell">
                  {item.exampleEn}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
