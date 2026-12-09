import { NextResponse } from "next/server";
import { AttemptMode, ItpSection } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { getOrCreateSessionKey } from "@/lib/session";
import { calculateItpScore } from "@/lib/itp-scoring";

const VALID_OPTIONS = new Set(["A", "B", "C", "D"]);
const VALID_SECTIONS = new Set(["LISTENING", "STRUCTURE", "READING"]);

interface AnswerInput {
  questionId: string;
  selectedOption: string | null;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      mode?: string;
      section?: string | null;
      durationSeconds?: number;
      answers?: AnswerInput[];
    };

    if (
      (body.mode !== "PRACTICE" && body.mode !== "TRYOUT") ||
      !Array.isArray(body.answers) ||
      body.answers.length === 0
    ) {
      return NextResponse.json(
        { error: "Data submission tidak valid." },
        { status: 400 }
      );
    }

    if (body.section && !VALID_SECTIONS.has(body.section)) {
      return NextResponse.json(
        { error: "Section tidak valid." },
        { status: 400 }
      );
    }

    const questionIds = body.answers.map((a) => BigInt(a.questionId));
    const questions = await prisma.itpQuestion.findMany({
      where: { id: { in: questionIds } },
      select: {
        id: true,
        section: true,
        prompt: true,
        optionA: true,
        optionB: true,
        optionC: true,
        optionD: true,
        correctOption: true,
        explanation: true,
      },
    });

    const questionMap = new Map(questions.map((q) => [q.id.toString(), q]));

    let listeningCorrect = 0;
    let listeningTotal = 0;
    let structureCorrect = 0;
    let structureTotal = 0;
    let readingCorrect = 0;
    let readingTotal = 0;
    let correctCount = 0;

    const gradedRows: {
      questionId: bigint;
      selectedOption: string | null;
      isCorrect: boolean;
      correctOption: string;
      explanation: string;
      prompt: string;
      section: ItpSection;
    }[] = [];

    for (const item of body.answers) {
      const q = questionMap.get(item.questionId);
      if (!q) continue;

      const selected =
        item.selectedOption && VALID_OPTIONS.has(item.selectedOption)
          ? item.selectedOption
          : null;
      const isCorrect = selected === q.correctOption;

      if (isCorrect) correctCount += 1;

      if (q.section === ItpSection.LISTENING) {
        listeningTotal += 1;
        if (isCorrect) listeningCorrect += 1;
      } else if (q.section === ItpSection.STRUCTURE) {
        structureTotal += 1;
        if (isCorrect) structureCorrect += 1;
      } else if (q.section === ItpSection.READING) {
        readingTotal += 1;
        if (isCorrect) readingCorrect += 1;
      }

      gradedRows.push({
        questionId: q.id,
        selectedOption: selected,
        isCorrect,
        correctOption: q.correctOption,
        explanation: q.explanation,
        prompt: q.prompt,
        section: q.section,
      });
    }

    if (gradedRows.length === 0) {
      return NextResponse.json(
        { error: "Tidak ada soal valid yang dikirim." },
        { status: 400 }
      );
    }

    const mode = body.mode as AttemptMode;
    const scoreResult =
      mode === AttemptMode.TRYOUT
        ? calculateItpScore({
            listeningCorrect,
            listeningTotal,
            structureCorrect,
            structureTotal,
            readingCorrect,
            readingTotal,
          })
        : null;

    const sessionKey = await getOrCreateSessionKey();
    const durationSeconds = Math.max(0, Math.round(body.durationSeconds ?? 0));

    const saved = await prisma.testAttempt.create({
      data: {
        sessionKey,
        mode,
        section: body.section ? (body.section as ItpSection) : null,
        listeningRaw: listeningCorrect,
        structureRaw: structureCorrect,
        readingRaw: readingCorrect,
        listeningScaled: scoreResult?.listeningScaled ?? null,
        structureScaled: scoreResult?.structureScaled ?? null,
        readingScaled: scoreResult?.readingScaled ?? null,
        totalScore: scoreResult?.totalScore ?? null,
        totalQuestions: gradedRows.length,
        correctCount,
        durationSeconds,
        answers: {
          create: gradedRows.map((row) => ({
            questionId: row.questionId,
            selectedOption: row.selectedOption,
            isCorrect: row.isCorrect,
          })),
        },
      },
      select: {
        id: true,
        totalScore: true,
        listeningScaled: true,
        structureScaled: true,
        readingScaled: true,
        correctCount: true,
        totalQuestions: true,
      },
    });

    return NextResponse.json({
      attemptId: saved.id.toString(),
      mode,
      correctCount: saved.correctCount,
      totalQuestions: saved.totalQuestions,
      score: scoreResult
        ? {
            listeningScaled: saved.listeningScaled,
            structureScaled: saved.structureScaled,
            readingScaled: saved.readingScaled,
            totalScore: saved.totalScore,
            isProportional: scoreResult.isProportional,
          }
        : null,
      review: gradedRows.map((r) => ({
        questionId: r.questionId.toString(),
        section: r.section,
        prompt: r.prompt,
        selectedOption: r.selectedOption,
        correctOption: r.correctOption,
        isCorrect: r.isCorrect,
        explanation: r.explanation,
      })),
    });
  } catch {
    return NextResponse.json(
      { error: "Gagal menyimpan hasil." },
      { status: 500 }
    );
  }
}
