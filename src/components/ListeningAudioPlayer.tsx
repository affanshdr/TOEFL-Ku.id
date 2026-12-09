"use client";

import { useState, useEffect, useCallback } from "react";
import { Play, Square, Volume2 } from "lucide-react";

export function ListeningAudioPlayer({
  audioUrl,
  transcript,
}: {
  audioUrl: string | null;
  transcript: string | null;
}) {
  const [speaking, setSpeaking] = useState(false);
  const [showTranscript, setShowTranscript] = useState(false);

  const stopSpeech = useCallback(() => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setSpeaking(false);
  }, []);

  useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  function handlePlayTts() {
    if (!transcript) return;
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      setShowTranscript(true);
      return;
    }

    if (speaking) {
      stopSpeech();
      return;
    }

    const synth = window.speechSynthesis;
    synth.cancel();

    const lines = transcript
      .split("\n")
      .map((l) => l.trim())
      .filter(Boolean);

    const voices = synth.getVoices();
    const enVoices = voices.filter((v) => v.lang.toLowerCase().startsWith("en"));

    setSpeaking(true);

    lines.forEach((rawLine, idx) => {
      const isWoman = rawLine.startsWith("Woman:");
      const isMan = rawLine.startsWith("Man:");
      const cleanText = rawLine.replace(/^(Woman|Man):\s*/i, "");

      const utterance = new SpeechSynthesisUtterance(cleanText);
      utterance.lang = "en-US";
      utterance.rate = 0.96;

      if (enVoices.length > 1 && isMan) {
        utterance.voice = enVoices[1];
        utterance.pitch = 0.92;
      } else if (enVoices.length > 0) {
        utterance.voice = enVoices[0];
        utterance.pitch = isWoman ? 1.08 : 1.0;
      }

      if (idx === lines.length - 1) {
        utterance.onend = () => setSpeaking(false);
        utterance.onerror = () => setSpeaking(false);
      }

      synth.speak(utterance);
    });
  }

  if (audioUrl) {
    return (
      <div className="rounded-lg border border-zinc-200 bg-white p-4">
        <audio controls className="w-full" src={audioUrl} />
      </div>
    );
  }

  return (
    <div className="rounded-lg border border-zinc-200 bg-white p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          {transcript ? (
            <button
              type="button"
              onClick={handlePlayTts}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                speaking
                  ? "bg-rose-600 text-white hover:bg-rose-700"
                  : "bg-zinc-900 text-white hover:bg-zinc-800"
              }`}
            >
              {speaking ? (
                <>
                  <Square className="h-3 w-3 fill-current" />
                  Hentikan Audio
                </>
              ) : (
                <>
                  <Play className="h-3 w-3 fill-current" />
                  Putar Audio (TTS)
                </>
              )}
            </button>
          ) : (
            <span className="inline-flex items-center gap-1.5 text-xs text-zinc-500">
              <Volume2 className="h-4 w-4 text-zinc-400" />
              Audio belum tersedia
            </span>
          )}
        </div>

        {transcript ? (
          <button
            type="button"
            onClick={() => setShowTranscript((v) => !v)}
            className="text-xs font-medium text-blue-700 hover:underline"
          >
            {showTranscript ? "Sembunyikan Transkrip" : "Lihat Transkrip"}
          </button>
        ) : null}
      </div>

      {showTranscript && transcript ? (
        <pre className="mt-3 whitespace-pre-wrap border-t border-zinc-100 pt-3 font-sans text-sm leading-relaxed text-zinc-700">
          {transcript}
        </pre>
      ) : null}
    </div>
  );
}
