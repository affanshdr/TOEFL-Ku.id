"use client";

import { useState } from "react";
import { CheckCircle2, XCircle, ChevronLeft, ChevronRight } from "lucide-react";
import type { PublicQuestion } from "@/lib/itp-data";
import { WrittenExpressionText } from "./WrittenExpressionText";
import { ListeningAudioPlayer } from "./ListeningAudioPlayer";

interface CheckedState {
  isCorrect: boolean;
  correctOption: string;
  explanation: string;
}

const OPTION_KEYS = ["A", "B", "C", "D"] as const;

export function LessonMiniCheck({
  questions,
}: {
  questions: PublicQuestion[];
}) {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [checked, setChecked] = useState<Record<string, CheckedState>>({});
  const [checkingId, setCheckingId] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  if (questions.length === 0) return null;

  const current = questions[index];
  const selected = answers[current.id] ?? null;
  const result = checked[current.id] ?? null;
  const audioSrc = current.audioUrl ?? current.passage?.audioUrl ?? null;

  const optionTextMap: Record<(typeof OPTION_KEYS)[number], string> = {
    A: current.optionA,
    B: current.optionB,
    C: current.optionC,
    D: current.optionD,
  };

  async function handleSelect(opt: (typeof OPTION_KEYS)[number]) {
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
      if (!res.ok) throw new Error("Gagal memeriksa");
      const data = (await res.json()) as CheckedState;
      setChecked((prev) => ({ ...prev, [current.id]: data }));
    } catch {
      setErrorMsg("Gagal memeriksa jawaban.");
    } finally {
      setCheckingId(null);
    }
  }

  return (
    <section className="space-y-3 rounded-lg border border-zinc-200 bg-white p-5">
      <div className="flex items-center justify-between border-b border-zinc-100 pb-3">
        <h2 className="text-sm font-semibold text-zinc-950">
          Cek Pemahaman Modul
        </h2>
        <span className="font-mono text-xs text-zinc-500">
          {index + 1} / {questions.length}
        </span>
      </div>

      {current.section === "LISTENING" ? (
        <ListeningAudioPlayer
          key={current.id}
          audioUrl={audioSrc}
          transcript={current.passage?.content ?? null}
        />
      ) : null}

      {current.section === "READING" && current.passage?.content ? (
        <details className="rounded-md border border-zinc-200 bg-zinc-50 p-3 text-sm">
          <summary className="cursor-pointer text-xs font-medium text-zinc-700">
            {current.passage.title ?? "Teks Bacaan"}
          </summary>
          <div className="mt-2 max-h-52 space-y-2 overflow-y-auto border-t border-zinc-200 pt-2 text-[13px] leading-relaxed text-zinc-700">
            {current.passage.content.split("\n\n").map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>
        </details>
      ) : null}

      <div>
        {current.part === "WRITTEN_EXPRESSION" ? (
          <WrittenExpressionText text={current.prompt} />
        ) : (
          <p className="text-[15px] leading-relaxed text-zinc-900">
            {current.prompt}
          </p>
        )}
      </div>

      <div className="space-y-2">
        {OPTION_KEYS.map((opt) => {
          const isSelected = selected === opt;
          const isCorrectOpt = result?.correctOption === opt;
          const isWrongSelected = result && isSelected && !result.isCorrect;

          let btnStyle =
            "border-zinc-200 bg-white text-zinc-800 hover:border-zinc-400 hover:bg-zinc-50";
          if (result) {
            if (isCorrectOpt) {
              btnStyle = "border-emerald-600 bg-emerald-50 text-emerald-950";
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
              disabled={Boolean(result) || checkingId === current.id}
              onClick={() => void handleSelect(opt)}
              className={`flex w-full items-center justify-between gap-3 rounded-md border px-3 py-2 text-left text-sm transition-colors ${btnStyle}`}
            >
              <span className="flex items-start gap-2">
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

      {errorMsg ? <p className="text-xs text-rose-600">{errorMsg}</p> : null}

      {result ? (
        <div className="border-t border-zinc-100 pt-3 text-sm text-zinc-700">
          <p className="font-medium text-zinc-900">Pembahasan</p>
          <p className="mt-1 leading-relaxed">{result.explanation}</p>
        </div>
      ) : null}

      {questions.length > 1 ? (
        <div className="flex items-center justify-between border-t border-zinc-100 pt-3">
          <button
            type="button"
            disabled={index === 0}
            onClick={() => setIndex((i) => Math.max(0, i - 1))}
            className="inline-flex items-center gap-1 rounded border border-zinc-200 px-2.5 py-1 text-xs font-medium text-zinc-700 hover:bg-zinc-100 disabled:opacity-40"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
            Sebelumnya
          </button>
          <button
            type="button"
            disabled={index === questions.length - 1}
            onClick={() =>
              setIndex((i) => Math.min(questions.length - 1, i + 1))
            }
            className="inline-flex items-center gap-1 rounded bg-zinc-900 px-2.5 py-1 text-xs font-medium text-white hover:bg-zinc-800 disabled:opacity-40"
          >
            Berikutnya
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      ) : null}
    </section>
  );
}
