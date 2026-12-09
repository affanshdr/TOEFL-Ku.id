import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

const VALID_OPTIONS = new Set(["A", "B", "C", "D"]);

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      questionId?: string;
      selectedOption?: string;
    };

    if (!body.questionId || !body.selectedOption || !VALID_OPTIONS.has(body.selectedOption)) {
      return NextResponse.json(
        { error: "Parameter soal tidak valid." },
        { status: 400 }
      );
    }

    const question = await prisma.itpQuestion.findUnique({
      where: { id: BigInt(body.questionId) },
      select: {
        correctOption: true,
        explanation: true,
      },
    });

    if (!question) {
      return NextResponse.json(
        { error: "Soal tidak ditemukan." },
        { status: 404 }
      );
    }

    return NextResponse.json({
      isCorrect: body.selectedOption === question.correctOption,
      correctOption: question.correctOption,
      explanation: question.explanation,
    });
  } catch {
    return NextResponse.json(
      { error: "Gagal memeriksa jawaban." },
      { status: 500 }
    );
  }
}
