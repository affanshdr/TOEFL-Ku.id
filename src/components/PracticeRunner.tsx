"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { CheckCircle2, XCircle, Volume2, ChevronLeft, ChevronRight } from "lucide-react";
import type { PublicQuestion } from "@/lib/itp-data";
import { SECTION_META, type SectionKey } from "@/lib/itp-scoring";
import { WrittenExpressionText } from "./WrittenExpressionText";

interface CheckedState {
  isCorrect: boolean;
  correctOption: string;
  explanation: string;
}

const OPTION_KEYS = ["A", "B", "C", "D"] as const;

export function PracticeRunner({
  section,
  questions,
}: {
  section: SectionKey;
  questions: PublicQuestion[];
}) {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [checked, setChecked] = useState<Record<string, CheckedState>>({});
  const [checkingId, setCheckingId] = useState<string | null>(null);
  const [showTranscript, setShowTranscript] = useState(false);
  const [saving, setSaving] = useState(false);
  const [savedAttemptId, setSavedAttemptId] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const startedAtRef = useRef<number | null>(null);

  useEffect(() => {
    if (startedAtRef.current === null) {
      startedAtRef.current = Date.now();
    }
  }, []);

  if (questions.length === 0) {
    return (
      <div className="rounded-lg border border-zinc-200 bg-white p-6">
        <p className="text-sm text-zinc-600">
          Belum ada soal untuk bagian {SECTION_META[section].shortLabel}.
        </p>
        <Link
          href="/latihan"
          className="mt-4 inline-block text-sm font-medium text-blue-700 hover:underline"
        >
          Kembali ke daftar latihan
        </Link>
      </div>
    );
  }

  const current = questions[index];
  const selected = answers[current.id] ?? null;
  const result = checked[current.id] ?? null;
  const checkedCount = Object.keys(checked).length;
  const correctTotal = Object.values(checked).filter((c) => c.isCorrect).length;

  const optionTextMap: Record<(typeof OPTION_KEYS)[number], string> = {
    A: current.optionA,
    B: current.optionB,
    C: current.optionC,
    D: current.optionD,
  };

  async function handleSelectAndCheck(opt: (typeof OPTION_KEYS)[number]) {
    if (result || checkingId) return;
    setErrorMsg(null);
    setAnswers((prev) => ({ ...prev, [current.id]: opt }));
    setCheckingId(current.id);

    try {
      const res = await fetch("/api/practice/check", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ questionId: current.id, selectedOption: opt }),
      });
      if (!res.ok) throw new Error("Gagal memeriksa jawaban");
      const data = (await res.json()) as CheckedState;
      setChecked((prev) => ({ ...prev, [current.id]: data }));
    } catch {
      setErrorMsg("Gagal memeriksa jawaban. Coba lagi.");
    } finally {
      setCheckingId(null);
    }
  }

  async function handleFinishAndSave() {
    if (saving || savedAttemptId) return;
    setSaving(true);
    setErrorMsg(null);

    const durationSeconds = startedAtRef.current
      ? Math.round((Date.now() - startedAtRef.current) / 1000)
      : 0;

    try {
      const res = await fetch("/api/attempts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "PRACTICE",
          section,
          durationSeconds,
          answers: questions.map((q) => ({
            questionId: q.id,
            selectedOption: answers[q.id] ?? null,
          })),
        }),
      });
      if (!res.ok) throw new Error("Gagal menyimpan hasil");
      const data = (await res.json()) as { attemptId: string };
      setSavedAttemptId(data.attemptId);
    } catch {
      setErrorMsg("Gagal menyimpan riwayat latihan.");
    } finally {
      setSaving(false);
    }
  }

  const audioSrc = current.audioUrl ?? current.passage?.audioUrl ?? null;
  const hasReadingPassage =
    section === "READING" && Boolean(current.passage?.content);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-200 pb-3">
        <div className="flex items-center gap-3">
          <span className="text-xs font-medium uppercase tracking-wider text-zinc-500">
            {SECTION_META[section].label}
          </span>
          <span className="font-mono text-xs text-zinc-500">
            {index + 1} / {questions.length}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="font-mono text-xs text-zinc-600">
            Benar {correctTotal}/{checkedCount}
          </span>
          {!savedAttemptId ? (
            <button
              type="button"
              onClick={handleFinishAndSave}
              disabled={saving || checkedCount === 0}
              className="rounded-md border border-zinc-300 bg-white px-3 py-1 text-xs font-medium text-zinc-800 hover:bg-zinc-100 disabled:cursor-not-allowed disabled:opacity-40"
            >
              {saving ? "Menyimpan..." : "Simpan Skor"}
            </button>
          ) : (
            <Link
              href="/skor"
              className="rounded-md bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700 hover:bg-emerald-100"
            >
              Tersimpan · Lihat Skor
            </Link>
          )}
        </div>
      </div>

      <div
        className={
          hasReadingPassage
            ? "grid gap-6 lg:grid-cols-12"
            : "mx-auto max-w-3xl space-y-4"
        }
      >
        {hasReadingPassage && current.passage ? (
          <div className="rounded-lg border border-zinc-200 bg-white p-5 lg:col-span-6 lg:max-h-[70vh] lg:overflow-y-auto">
            {current.passage.title ? (
              <h2 className="mb-3 text-sm font-semibold text-zinc-900">
                {current.passage.title}
              </h2>
            ) : null}
            <div className="space-y-3 text-[15px] leading-relaxed text-zinc-800">
              {current.passage.content.split("\n\n").map((para, pIdx) => (
                <p key={pIdx}>{para}</p>
              ))}
            </div>
          </div>
        ) : null}

        <div
          className={
            hasReadingPassage ? "space-y-4 lg:col-span-6" : "space-y-4"
          }
        >
          {section === "LISTENING" ? (
            <div className="rounded-lg border border-zinc-200 bg-white p-4">
              {audioSrc ? (
                <audio controls className="w-full" src={audioSrc} />
              ) : (
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-xs text-zinc-600">
                    <Volume2 className="h-4 w-4 text-zinc-400" />
                    <span>Audio belum diunggah (mode teks)</span>
                  </div>
                  {current.passage?.content ? (
                    <button
                      type="button"
                      onClick={() => setShowTranscript((v) => !v)}
                      className="text-xs font-medium text-blue-700 hover:underline"
                    >
                      {showTranscript ? "Sembunyikan Transkrip" : "Lihat Transkrip"}
                    </button>
                  ) : null}
                </div>
              )}

              {showTranscript && current.passage?.content ? (
                <pre className="mt-3 whitespace-pre-wrap border-t border-zinc-100 pt-3 font-sans text-sm leading-relaxed text-zinc-700">
                  {current.passage.content}
                </pre>
              ) : null}
            </div>
          ) : null}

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
                const isSelected = selected === opt;
                const isCorrectOpt = result?.correctOption === opt;
                const isWrongSelected =
                  result && isSelected && !result.isCorrect;

                let btnStyle =
                  "border-zinc-200 bg-white text-zinc-800 hover:border-zinc-400 hover:bg-zinc-50";
                if (result) {
                  if (isCorrectOpt) {
                    btnStyle =
                      "border-emerald-600 bg-emerald-50 text-emerald-950";
                  } else if (isWrongSelected) {
                    btnStyle = "border-rose-600 bg-rose-50 text-rose-950";
                  } else {
                    btnStyle = "border-zinc-200 bg-white text-zinc-400";
                  }
                } else if (isSelected) {
                  btnStyle = "border-blue-700 bg-blue-50 text-blue-950";
                }

                return (
                  <button
                    key={opt}
                    type="button"
                    disabled={Boolean(result) || checkingId === current.id}
                    onClick={() => handleSelectAndCheck(opt)}
                    className={`flex w-full items-center justify-between gap-3 rounded-md border px-3.5 py-2.5 text-left text-sm transition-colors ${btnStyle}`}
                  >
                    <span className="flex items-start gap-2.5">
                      <span className="font-mono text-xs font-semibold opacity-70">
                        {opt}.
                      </span>
                      <span>{optionTextMap[opt]}</span>
                    </span>
                    {result && isCorrectOpt ? (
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

            {result ? (
              <div className="mt-4 border-t border-zinc-100 pt-3 text-sm text-zinc-700">
                <p className="font-medium text-zinc-900">Pembahasan</p>
                <p className="mt-1 leading-relaxed">{result.explanation}</p>
              </div>
            ) : null}
          </div>

          <div className="flex items-center justify-between">
            <button
              type="button"
              disabled={index === 0}
              onClick={() => {
                setShowTranscript(false);
                setIndex((i) => Math.max(0, i - 1));
              }}
              className="inline-flex items-center gap-1 rounded-md border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-700 hover:bg-zinc-100 disabled:opacity-40"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
              Sebelumnya
            </button>

            <button
              type="button"
              disabled={index === questions.length - 1}
              onClick={() => {
                setShowTranscript(false);
                setIndex((i) => Math.min(questions.length - 1, i + 1));
              }}
              className="inline-flex items-center gap-1 rounded-md bg-zinc-900 px-3 py-1.5 text-xs font-medium text-white hover:bg-zinc-800 disabled:opacity-40"
            >
              Berikutnya
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
