import { Suspense } from "react";
import Link from "next/link";
import { getAttemptsBySession } from "@/lib/itp-data";
import { getSessionKey } from "@/lib/session";
import { SECTION_META } from "@/lib/itp-scoring";

function formatDate(iso: string) {
  return new Intl.DateTimeFormat("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(iso));
}

async function SkorTable() {
  const sessionKey = await getSessionKey();
  const attempts = await getAttemptsBySession(sessionKey);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-zinc-200 pb-4">
        <h1 className="text-xl font-semibold tracking-tight text-zinc-950">
          Riwayat Skor
        </h1>
        <Link
          href="/tryout"
          className="rounded-md bg-zinc-900 px-3 py-1.5 text-xs font-medium text-white hover:bg-zinc-800"
        >
          Tryout Baru
        </Link>
      </div>

      {attempts.length === 0 ? (
        <div className="rounded-lg border border-zinc-200 bg-white p-6">
          <p className="text-sm text-zinc-600">
            Belum ada riwayat latihan atau tryout pada sesi browser ini.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-lg border border-zinc-200 bg-white">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-zinc-200 bg-zinc-50 text-xs uppercase text-zinc-500">
              <tr>
                <th className="px-4 py-2.5 font-medium">Waktu</th>
                <th className="px-4 py-2.5 font-medium">Mode</th>
                <th className="px-4 py-2.5 font-medium">L / S / R</th>
                <th className="px-4 py-2.5 font-medium">Benar</th>
                <th className="px-4 py-2.5 font-medium">Skor ITP</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100">
              {attempts.map((a) => (
                <tr key={a.id}>
                  <td className="whitespace-nowrap px-4 py-3 text-xs text-zinc-600">
                    {formatDate(a.createdAt)}
                  </td>
                  <td className="px-4 py-3 font-medium text-zinc-900">
                    {a.mode === "TRYOUT"
                      ? "Tryout ITP"
                      : `Latihan · ${
                          a.section
                            ? SECTION_META[a.section].shortLabel
                            : "Kosakata"
                        }`}
                  </td>
                  <td className="px-4 py-3 font-mono text-xs text-zinc-600">
                    {a.mode === "TRYOUT"
                      ? `${a.listeningScaled ?? "-"} / ${
                          a.structureScaled ?? "-"
                        } / ${a.readingScaled ?? "-"}`
                      : "-"}
                  </td>
                  <td className="px-4 py-3 font-mono text-xs text-zinc-700">
                    {a.correctCount}/{a.totalQuestions}
                  </td>
                  <td className="px-4 py-3 font-mono font-semibold text-zinc-950">
                    {a.totalScore ?? "-"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default function SkorPage() {
  return (
    <Suspense
      fallback={<div className="text-sm text-zinc-500">Memuat riwayat...</div>}
    >
      <SkorTable />
    </Suspense>
  );
}
