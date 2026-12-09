import { NextResponse } from "next/server";
import { AttemptMode, ItpSection } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { getOrCreateSessionKey } from "@/lib/session";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      section?: string | null;
      totalQuestions?: number;
      correctCount?: number;
      durationSeconds?: number;
    };

    const totalQuestions = Math.max(
      1,
      Math.min(100, Math.round(body.totalQuestions ?? 0))
    );
    const correctCount = Math.max(
      0,
      Math.min(totalQuestions, Math.round(body.correctCount ?? 0))
    );
    const durationSeconds = Math.max(0, Math.round(body.durationSeconds ?? 0));

    const section =
      body.section === "STRUCTURE" ? ItpSection.STRUCTURE : null;

    const sessionKey = await getOrCreateSessionKey();

    const saved = await prisma.testAttempt.create({
      data: {
        sessionKey,
        mode: AttemptMode.PRACTICE,
        section,
        totalQuestions,
        correctCount,
        durationSeconds,
      },
      select: { id: true },
    });

    return NextResponse.json({ attemptId: saved.id.toString() });
  } catch {
    return NextResponse.json(
      { error: "Gagal menyimpan skor drill." },
      { status: 500 }
    );
  }
}
