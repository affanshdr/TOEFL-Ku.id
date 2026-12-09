"use client";

import { useState, useEffect, useMemo, useRef, useCallback } from "react";
import Link from "next/link";
import { Clock, Volume2 } from "lucide-react";
import type { PublicQuestion } from "@/lib/itp-data";
import {
  SECTION_META,
  SECTION_ORDER,
  type SectionKey,
} from "@/lib/itp-scoring";
import { WrittenExpressionText } from "./WrittenExpressionText";

interface TryoutResult {
  attemptId: string;
  correctCount: number;
  totalQuestions: number;
  score: {
    listeningScaled: number;
    structureScaled: number;
    readingScaled: number;
    totalScore: number;
    isProportional: boolean;
  };
  review: {
    questionId: string;
    section: SectionKey;
    prompt: string;
    selectedOption: string | null;
    correctOption: string;
    isCorrect: boolean;
    explanation: string;
  }[];
}

const OPTION_KEYS = ["A", "B", "C", "D"] as const;

function formatTimer(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

export function TryoutRunner({
  questions,
}: {
  questions: PublicQuestion[];
}) {
  const sectionsPresent = useMemo(() => {
    const grouped: Record<SectionKey, PublicQuestion[]> = {
      LISTENING: [],
      STRUCTURE: [],
      READING: [],
    };
    for (const q of questions) {
      grouped[q.section].push(q);
    }
    return SECTION_ORDER.filter((s) => grouped[s].length > 0).map((s) => ({
      section: s,
      items: grouped[s],
      seconds:
        grouped[s].length >= SECTION_META[s].standardQuestions
          ? SECTION_META[s].standardMinutes * 60
          : Math.max(120, grouped[s].length * 60),
    }));
  }, [questions]);

  const [phase, setPhase] = useState<"READY" | "RUNNING" | "DONE">("READY");
  const [sectionIdx, setSectionIdx] = useState(0);
  const [questionIdx, setQuestionIdx] = useState(0);
  const [timeLeft, setTimeLeft] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [showTranscript, setShowTranscript] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<TryoutResult | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const startedAtRef = useRef<number | null>(null);

  const submitTryout = useCallback(
    async (finalAnswers: Record<string, string>) => {
      if (submitting) return;
      setSubmitting(true);
      setErrorMsg(null);
      const durationSeconds = startedAtRef.current
        ? Math.round((Date.now() - startedAtRef.current) / 1000)
        : 0;

      try {
        const res = await fetch("/api/attempts", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            mode: "TRYOUT",
            durationSeconds,
            answers: questions.map((q) => ({
              questionId: q.id,
              selectedOption: finalAnswers[q.id] ?? null,
            })),
          }),
        });
        if (!res.ok) throw new Error("Gagal mengirim hasil tryout");
        const data = (await res.json()) as TryoutResult;
        setResult(data);
        setPhase("DONE");
      } catch {
        setErrorMsg("Gagal menyimpan hasil tryout.");
      } finally {
        setSubmitting(false);
      }
    },
    [questions, submitting]
  );

  const handleAdvanceSection = useCallback(() => {
    setShowTranscript(false);
    if (sectionIdx + 1 < sectionsPresent.length) {
      const nextIdx = sectionIdx + 1;
      setSectionIdx(nextIdx);
      setQuestionIdx(0);
      setTimeLeft(sectionsPresent[nextIdx].seconds);
    } else {
      void submitTryout(answers);
    }
  }, [answers, sectionIdx, sectionsPresent, submitTryout]);

  useEffect(() => {
    if (phase !== "RUNNING" || submitting) return;
    const id = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(id);
          setTimeout(() => handleAdvanceSection(), 0);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [phase, submitting, handleAdvanceSection]);

  if (sectionsPresent.length === 0) {
    return (
      <div className="rounded-lg border border-zinc-200 bg-white p-6">
        <p className="text-sm text-zinc-600">
          Bank soal tryout belum tersedia.
        </p>
      </div>
    );
  }

  if (phase === "READY") {
    return (
      <div className="mx-auto max-w-2xl space-y-5">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-zinc-950">
            Simulasi TOEFL ITP
          </h1>
          <p className="mt-1 text-sm text-zinc-600">
            Bagian dikerjakan berurutan dan terkunci setelah berpindah.
          </p>
        </div>

        <div className="overflow-hidden rounded-lg border border-zinc-200 bg-white">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-zinc-200 bg-zinc-50 text-xs uppercase text-zinc-500">
              <tr>
                <th className="px-4 py-2.5 font-medium">Bagian</th>
                <th className="px-4 py-2.5 font-medium">Soal Tersedia</th>
                <th className="px-4 py-2.5 font-medium">Durasi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100">
              {sectionsPresent.map((s) => (
                <tr key={s.section}>
                  <td className="px-4 py-3 font-medium text-zinc-900">
                    {SECTION_META[s.section].label}
                  </td>
                  <td className="px-4 py-3 font-mono text-zinc-600">
                    {s.items.length} soal
                  </td>
                  <td className="px-4 py-3 font-mono text-zinc-600">
                    {Math.round(s.seconds / 60)} mnt
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <button
          type="button"
          onClick={() => {
            startedAtRef.current = Date.now();
            setSectionIdx(0);
            setQuestionIdx(0);
            setTimeLeft(sectionsPresent[0].seconds);
            setPhase("RUNNING");
          }}
          className="rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800"
        >
          Mulai Simulasi
        </button>
      </div>
    );
  }

  if (phase === "DONE" && result) {
    return (
      <div className="mx-auto max-w-3xl space-y-6">
        <div className="rounded-lg border border-zinc-200 bg-white p-6">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-zinc-100 pb-4">
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">
                Estimasi Skor TOEFL ITP
              </p>
              <p className="mt-1 font-mono text-4xl font-semibold text-zinc-950">
                {result.score.totalScore}
              </p>
            </div>
            <div className="text-right text-xs text-zinc-500">
              <p>
                Akurasi: {result.correctCount} / {result.totalQuestions}
              </p>
              {result.score.isProportional ? (
                <p className="mt-0.5">Skala proporsional (bank soal sampel)</p>
              ) : null}
            </div>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-3 text-center">
            <div className="rounded-md bg-zinc-50 p-3">
              <p className="text-xs text-zinc-500">Listening</p>
              <p className="mt-1 font-mono text-lg font-semibold text-zinc-900">
                {result.score.listeningScaled}
              </p>
            </div>
            <div className="rounded-md bg-zinc-50 p-3">
              <p className="text-xs text-zinc-500">Structure</p>
              <p className="mt-1 font-mono text-lg font-semibold text-zinc-900">
                {result.score.structureScaled}
              </p>
            </div>
            <div className="rounded-md bg-zinc-50 p-3">
              <p className="text-xs text-zinc-500">Reading</p>
              <p className="mt-1 font-mono text-lg font-semibold text-zinc-900">
                {result.score.readingScaled}
              </p>
            </div>
          </div>

          <div className="mt-5 flex gap-3">
            <Link
              href="/skor"
              className="rounded-md bg-zinc-900 px-3.5 py-2 text-xs font-medium text-white hover:bg-zinc-800"
            >
              Lihat Riwayat Skor
            </Link>
            <button
              type="button"
              onClick={() => {
                setAnswers({});
                setResult(null);
                setPhase("READY");
              }}
              className="rounded-md border border-zinc-300 bg-white px-3.5 py-2 text-xs font-medium text-zinc-800 hover:bg-zinc-100"
            >
              Ulangi Simulasi
            </button>
          </div>
        </div>

        <div className="space-y-2">
          <h2 className="text-sm font-semibold text-zinc-900">
            Ringkasan Pembahasan
          </h2>
          {result.review.map((item, idx) => (
            <details
              key={item.questionId}
              className="rounded-lg border border-zinc-200 bg-white p-4"
            >
              <summary className="flex cursor-pointer items-center justify-between gap-3 text-sm">
                <span className="font-medium text-zinc-900">
                  #{idx + 1} · {SECTION_META[item.section].shortLabel}
                </span>
                <span
                  className={`font-mono text-xs font-medium ${
                    item.isCorrect ? "text-emerald-700" : "text-rose-700"
                  }`}
                >
                  {item.selectedOption ?? "-"} / Kunci {item.correctOption}
                </span>
              </summary>
              <div className="mt-3 space-y-2 border-t border-zinc-100 pt-3 text-sm text-zinc-700">
                <p className="text-zinc-900">{item.prompt}</p>
                <p>{item.explanation}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    );
  }

  const activeGroup = sectionsPresent[sectionIdx];
  const current = activeGroup.items[questionIdx];
  const selected = answers[current.id] ?? null;
  const audioSrc = current.audioUrl ?? current.passage?.audioUrl ?? null;
  const hasReadingPassage =
    activeGroup.section === "READING" && Boolean(current.passage?.content);

  const optionTextMap: Record<(typeof OPTION_KEYS)[number], string> = {
    A: current.optionA,
    B: current.optionB,
    C: current.optionC,
    D: current.optionD,
  };

  const isLastQuestionInSection = questionIdx === activeGroup.items.length - 1;
  const isLastSection = sectionIdx === sectionsPresent.length - 1;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-200 pb-3">
        <div className="flex items-center gap-3">
          <span className="text-xs font-semibold uppercase tracking-wider text-zinc-900">
            Section {sectionIdx + 1}: {SECTION_META[activeGroup.section].shortLabel}
          </span>
          <span className="font-mono text-xs text-zinc-500">
            {questionIdx + 1} / {activeGroup.items.length}
          </span>
        </div>

        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-zinc-800">
            <Clock className="h-3.5 w-3.5 text-zinc-500" />
            {formatTimer(timeLeft)}
          </span>
          <button
            type="button"
            disabled={submitting}
            onClick={handleAdvanceSection}
            className="rounded-md bg-zinc-900 px-3 py-1 text-xs font-medium text-white hover:bg-zinc-800 disabled:opacity-50"
          >
            {submitting
              ? "Mengirim..."
              : isLastSection
              ? "Selesai & Hitung Skor"
              : "Lanjut Section"}
          </button>
        </div>
      </div>

      {errorMsg ? (
        <p className="text-xs text-rose-600">{errorMsg}</p>
      ) : null}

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
          {activeGroup.section === "LISTENING" ? (
            <div className="rounded-lg border border-zinc-200 bg-white p-4">
              {audioSrc ? (
                <audio controls className="w-full" src={audioSrc} />
              ) : (
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-xs text-zinc-600">
                    <Volume2 className="h-4 w-4 text-zinc-400" />
                    <span>Audio placeholder</span>
                  </div>
                  {current.passage?.content ? (
                    <button
                      type="button"
                      onClick={() => setShowTranscript((v) => !v)}
                      className="text-xs font-medium text-blue-700 hover:underline"
                    >
                      {showTranscript ? "Tutup Transkrip" : "Buka Transkrip"}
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
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() =>
                      setAnswers((prev) => ({ ...prev, [current.id]: opt }))
                    }
                    className={`flex w-full items-start gap-2.5 rounded-md border px-3.5 py-2.5 text-left text-sm transition-colors ${
                      isSelected
                        ? "border-blue-700 bg-blue-50 text-blue-950"
                        : "border-zinc-200 bg-white text-zinc-800 hover:border-zinc-400 hover:bg-zinc-50"
                    }`}
                  >
                    <span className="font-mono text-xs font-semibold opacity-70">
                      {opt}.
                    </span>
                    <span>{optionTextMap[opt]}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-center justify-between">
            <button
              type="button"
              disabled={questionIdx === 0}
              onClick={() => setQuestionIdx((i) => Math.max(0, i - 1))}
              className="rounded-md border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-700 hover:bg-zinc-100 disabled:opacity-40"
            >
              Sebelumnya
            </button>

            {isLastQuestionInSection ? (
              <button
                type="button"
                disabled={submitting}
                onClick={handleAdvanceSection}
                className="rounded-md bg-blue-700 px-3.5 py-1.5 text-xs font-medium text-white hover:bg-blue-800 disabled:opacity-50"
              >
                {submitting
                  ? "Mengirim..."
                  : isLastSection
                  ? "Selesai & Hitung Skor"
                  : "Kunci & Lanjut Section"}
              </button>
            ) : (
              <button
                type="button"
                onClick={() =>
                  setQuestionIdx((i) =>
                    Math.min(activeGroup.items.length - 1, i + 1)
                  )
                }
                className="rounded-md bg-zinc-900 px-3 py-1.5 text-xs font-medium text-white hover:bg-zinc-800"
              >
                Berikutnya
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
