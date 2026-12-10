"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  XCircle,
  ChevronLeft,
  ChevronRight,
  RefreshCw,
} from "lucide-react";
import type {
  GeneratedQuestion,
  OptionLetter,
  StructureRuleFilter,
} from "@/lib/question-generator";
import { WrittenExpressionText } from "./WrittenExpressionText";

const OPTION_KEYS: OptionLetter[] = ["A", "B", "C", "D"];

const RULE_OPTIONS: { value: StructureRuleFilter; label: string }[] = [
  { value: "ALL", label: "Semua Aturan" },
  { value: "TENSES_PASSIVE", label: "Tenses & Passive" },
  { value: "CONDITIONALS", label: "Conditionals" },
  { value: "SV_AGREEMENT", label: "Subject-Verb" },
  { value: "WORD_FORM", label: "Word Form" },
  { value: "INVERSION_PARALLEL", label: "Inversion & Parallel" },
  { value: "MODALS_SUBJUNCTIVE", label: "Modals & Subjunctive" },
  { value: "COUNTABLE", label: "Countable / Uncountable" },
];

export function GeneratedDrillRunner({
  initialType,
  initialRule,
  initialItems,
}: {
  initialType: "structure" | "vocab";
  initialRule: StructureRuleFilter;
  initialItems: GeneratedQuestion[];
}) {
  const [drillType, setDrillType] = useState<"structure" | "vocab">(
    initialType
  );
  const [rule, setRule] = useState<StructureRuleFilter>(initialRule);
  const [count, setCount] = useState<number>(initialItems.length || 10);
  const [items, setItems] = useState<GeneratedQuestion[]>(initialItems);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, OptionLetter>>({});
  const [loadingNew, setLoadingNew] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const startedAtRef = useRef<number | null>(null);

  useEffect(() => {
    if (startedAtRef.current === null) {
      startedAtRef.current = Date.now();
    }
  }, []);

  async function regenerate(
    nextType: "structure" | "vocab",
    nextRule: StructureRuleFilter,
    nextCount: number
  ) {
    setLoadingNew(true);
    setErrorMsg(null);
    try {
      const params = new URLSearchParams({
        type: nextType,
        count: String(nextCount),
      });
      if (nextType === "structure") {
        params.set("rule", nextRule);
      }
      const res = await fetch(`/api/generator?${params.toString()}`);
      if (!res.ok) throw new Error("Gagal membuat soal baru");
      const data = (await res.json()) as { items: GeneratedQuestion[] };
      setItems(data.items);
      setIndex(0);
      setAnswers({});
      setSaved(false);
      startedAtRef.current = Date.now();
    } catch {
      setErrorMsg("Gagal membuat paket soal baru.");
    } finally {
      setLoadingNew(false);
    }
  }

  async function handleSaveDrill() {
    if (saving || saved) return;
    const answeredEntries = Object.entries(answers);
    if (answeredEntries.length === 0) return;

    setSaving(true);
    setErrorMsg(null);
    const correctCount = items.filter(
      (q) => answers[q.id] === q.correctOption
    ).length;
    const durationSeconds = startedAtRef.current
      ? Math.round((Date.now() - startedAtRef.current) / 1000)
      : 0;

    try {
      const res = await fetch("/api/attempts/drill", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          section: drillType === "structure" ? "STRUCTURE" : null,
          totalQuestions: items.length,
          correctCount,
          durationSeconds,
        }),
      });
      if (!res.ok) throw new Error("Gagal menyimpan skor");
      setSaved(true);
    } catch {
      setErrorMsg("Gagal menyimpan skor latihan.");
    } finally {
      setSaving(false);
    }
  }

  const current = items[index];
  const answeredCount = Object.keys(answers).length;
  const correctTotal = items.filter(
    (q) => answers[q.id] === q.correctOption
  ).length;

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-200 pb-4">
        <div className="flex flex-wrap items-center gap-1.5 text-xs">
          <button
            type="button"
            disabled={loadingNew}
            onClick={() => {
              setDrillType("structure");
              void regenerate("structure", rule, count);
            }}
            className={`rounded-md px-3 py-1.5 font-medium ${
              drillType === "structure"
                ? "bg-zinc-900 text-white"
                : "border border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-100"
            }`}
          >
            Structure
          </button>
          <button
            type="button"
            disabled={loadingNew}
            onClick={() => {
              setDrillType("vocab");
              void regenerate("vocab", rule, count);
            }}
            className={`rounded-md px-3 py-1.5 font-medium ${
              drillType === "vocab"
                ? "bg-zinc-900 text-white"
                : "border border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-100"
            }`}
          >
            Kosakata & Idiom
          </button>

          {drillType === "structure" ? (
            <select
              aria-label="Filter aturan grammar"
              value={rule}
              disabled={loadingNew}
              onChange={(e) => {
                const nextRule = e.target.value as StructureRuleFilter;
                setRule(nextRule);
                void regenerate("structure", nextRule, count);
              }}
              className="rounded-md border border-zinc-300 bg-white px-2.5 py-1.5 text-xs text-zinc-800 focus:border-zinc-900 focus:outline-none"
            >
              {RULE_OPTIONS.map((r) => (
                <option key={r.value} value={r.value}>
                  {r.label}
                </option>
              ))}
            </select>
          ) : null}

          <select
            aria-label="Jumlah soal"
            value={count}
            disabled={loadingNew}
            onChange={(e) => {
              const nextCount = Number(e.target.value);
              setCount(nextCount);
              void regenerate(drillType, rule, nextCount);
            }}
            className="rounded-md border border-zinc-300 bg-white px-2.5 py-1.5 font-mono text-xs text-zinc-800 focus:border-zinc-900 focus:outline-none"
          >
            <option value={10}>10 soal</option>
            <option value={20}>20 soal</option>
          </select>
        </div>

        <button
          type="button"
          disabled={loadingNew}
          onClick={() => void regenerate(drillType, rule, count)}
          className="inline-flex items-center gap-1.5 rounded-md border border-zinc-300 bg-white px-3 py-1.5 text-xs font-medium text-zinc-800 hover:bg-zinc-100 disabled:opacity-50"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${loadingNew ? "animate-spin" : ""}`} />
          Buat Paket Baru
        </button>
      </div>

      {!current ? (
        <div className="rounded-lg border border-zinc-200 bg-white p-6 text-sm text-zinc-600">
          Tidak ada soal yang dapat dibuat.
        </div>
      ) : (
        <>
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-3">
              <span className="rounded bg-zinc-100 px-2 py-0.5 font-medium text-zinc-700">
                {current.ruleLabel}
              </span>
              <span className="font-mono text-zinc-500">
                {index + 1} / {items.length}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <span className="font-mono text-zinc-600">
                Benar {correctTotal}/{answeredCount}
              </span>
              {!saved ? (
                <button
                  type="button"
                  disabled={saving || answeredCount === 0}
                  onClick={() => void handleSaveDrill()}
                  className="rounded-md border border-zinc-300 bg-white px-3 py-1 font-medium text-zinc-800 hover:bg-zinc-100 disabled:opacity-40"
                >
                  {saving ? "Menyimpan..." : "Simpan Skor"}
                </button>
              ) : (
                <Link
                  href="/skor"
                  className="rounded-md bg-emerald-50 px-3 py-1 font-medium text-emerald-700 hover:bg-emerald-100"
                >
                  Tersimpan · Lihat Skor
                </Link>
              )}
            </div>
          </div>

          <div className="rounded-lg border border-zinc-200 bg-white p-5">
            <div className="mb-4">
              {current.part === "WRITTEN_EXPRESSION" ? (
                <WrittenExpressionText text={current.prompt} />
              ) : (
                <p className="text-base leading-relaxed text-zinc-900">
                  {current.prompt}
                </p>
              )}
            </div>

            <div className="space-y-2">
              {OPTION_KEYS.map((opt) => {
                const selected = answers[current.id] ?? null;
                const isRevealed = Boolean(selected);
                const isSelected = selected === opt;
                const isCorrectOpt = current.correctOption === opt;
                const isWrongSelected = isRevealed && isSelected && !isCorrectOpt;

                const optionText =
                  opt === "A"
                    ? current.optionA
                    : opt === "B"
                    ? current.optionB
                    : opt === "C"
                    ? current.optionC
                    : current.optionD;

                let btnStyle =
                  "border-zinc-200 bg-white text-zinc-800 hover:border-zinc-400 hover:bg-zinc-50";
                if (isRevealed) {
                  if (isCorrectOpt) {
                    btnStyle =
                      "border-emerald-600 bg-emerald-50 text-emerald-950";
                  } else if (isWrongSelected) {
                    btnStyle = "border-rose-600 bg-rose-50 text-rose-950";
                  } else {
                    btnStyle = "border-zinc-200 bg-white text-zinc-400";
                  }
                }

                return (
                  <button
                    key={opt}
                    type="button"
                    disabled={isRevealed}
                    onClick={() =>
                      setAnswers((prev) => ({ ...prev, [current.id]: opt }))
                    }
                    className={`flex w-full items-center justify-between gap-3 rounded-md border px-3.5 py-2.5 text-left text-sm transition-colors ${btnStyle}`}
                  >
                    <span className="flex items-start gap-2.5">
                      <span className="font-mono text-xs font-semibold opacity-70">
                        {opt}.
                      </span>
                      <span>{optionText}</span>
                    </span>
                    {isRevealed && isCorrectOpt ? (
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                    ) : null}
                    {isWrongSelected ? (
                      <XCircle className="h-4 w-4 shrink-0 text-rose-600" />
                    ) : null}
                  </button>
                );
              })}
            </div>

            {errorMsg ? (
              <p className="mt-3 text-xs text-rose-600">{errorMsg}</p>
            ) : null}

            {answers[current.id] ? (
              <div className="mt-4 border-t border-zinc-100 pt-3 text-sm text-zinc-700">
                <p className="font-medium text-zinc-900">Pembahasan</p>
                <p className="mt-1 leading-relaxed">{current.explanation}</p>
              </div>
            ) : null}
          </div>

          <div className="flex items-center justify-between">
            <button
              type="button"
              disabled={index === 0}
              onClick={() => setIndex((i) => Math.max(0, i - 1))}
              className="inline-flex items-center gap-1 rounded-md border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-700 hover:bg-zinc-100 disabled:opacity-40"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
              Sebelumnya
            </button>

            <button
              type="button"
              disabled={index === items.length - 1}
              onClick={() =>
                setIndex((i) => Math.min(items.length - 1, i + 1))
              }
              className="inline-flex items-center gap-1 rounded-md bg-zinc-900 px-3 py-1.5 text-xs font-medium text-white hover:bg-zinc-800 disabled:opacity-40"
            >
              Berikutnya
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="flex flex-wrap gap-1 border-t border-zinc-200 pt-4">
            {items.map((q, qIdx) => {
              const ans = answers[q.id];
              const isCurrent = qIdx === index;
              let dotStyle =
                "border-zinc-200 bg-white text-zinc-600 hover:border-zinc-400";
              if (isCurrent) {
                dotStyle = "border-zinc-900 bg-zinc-900 text-white";
              } else if (ans && ans === q.correctOption) {
                dotStyle = "border-emerald-300 bg-emerald-50 text-emerald-800";
              } else if (ans && ans !== q.correctOption) {
                dotStyle = "border-rose-300 bg-rose-50 text-rose-800";
              }
              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => setIndex(qIdx)}
                  className={`h-7 w-7 rounded border font-mono text-[11px] transition-colors ${dotStyle}`}
                >
                  {qIdx + 1}
                </button>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
