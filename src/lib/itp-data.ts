import { connection } from "next/server";
import { ItpSection } from "@prisma/client";
import { prisma } from "./prisma";
import type { SectionKey } from "./itp-scoring";

export interface ModuleItem {
  id: string;
  slug: string;
  section: SectionKey;
  title: string;
  summary: string;
  lessons: {
    id: string;
    slug: string;
    title: string;
  }[];
  questionCount: number;
}

export interface LessonDetail {
  id: string;
  slug: string;
  title: string;
  bodyMarkdown: string;
  module: {
    slug: string;
    title: string;
    section: SectionKey;
  };
}

export interface PublicQuestion {
  id: string;
  section: SectionKey;
  part: string;
  prompt: string;
  audioUrl: string | null;
  optionA: string;
  optionB: string;
  optionC: string;
  optionD: string;
  passage: {
    id: string;
    title: string | null;
    content: string;
    audioUrl: string | null;
  } | null;
}

export interface VocabItem {
  id: string;
  term: string;
  category: "ACADEMIC_WORD" | "CAMPUS_IDIOM";
  partOfSpeech: string;
  meaningId: string;
  synonyms: string;
  exampleEn: string;
}

export interface AttemptSummary {
  id: string;
  mode: "PRACTICE" | "TRYOUT";
  section: SectionKey | null;
  listeningScaled: number | null;
  structureScaled: number | null;
  readingScaled: number | null;
  totalScore: number | null;
  totalQuestions: number;
  correctCount: number;
  durationSeconds: number;
  createdAt: string;
}

export async function getHomeStats() {
  await connection();

  const [lessonCounts, questionCounts] = await Promise.all([
    prisma.itpModule.findMany({
      select: {
        section: true,
        _count: { select: { lessons: true } },
      },
    }),
    prisma.itpQuestion.groupBy({
      by: ["section"],
      _count: { id: true },
    }),
  ]);

  const lessonsBySection: Record<SectionKey, number> = {
    LISTENING: 0,
    STRUCTURE: 0,
    READING: 0,
  };
  for (const row of lessonCounts) {
    lessonsBySection[row.section] += row._count.lessons;
  }

  const questionsBySection: Record<SectionKey, number> = {
    LISTENING: 0,
    STRUCTURE: 0,
    READING: 0,
  };
  for (const row of questionCounts) {
    questionsBySection[row.section] = row._count.id;
  }

  return { lessonsBySection, questionsBySection };
}

export async function getVocabItems(): Promise<VocabItem[]> {
  await connection();

  const rows = await prisma.itpVocab.findMany({
    orderBy: [{ category: "asc" }, { sortOrder: "asc" }],
    select: {
      id: true,
      term: true,
      category: true,
      partOfSpeech: true,
      meaningId: true,
      synonyms: true,
      exampleEn: true,
    },
  });

  return rows.map((v) => ({
    id: v.id.toString(),
    term: v.term,
    category: v.category,
    partOfSpeech: v.partOfSpeech,
    meaningId: v.meaningId,
    synonyms: v.synonyms,
    exampleEn: v.exampleEn,
  }));
}

export async function getModulesWithLessons(
  sectionFilter?: SectionKey
): Promise<ModuleItem[]> {
  await connection();

  const rows = await prisma.itpModule.findMany({
    where: sectionFilter ? { section: sectionFilter as ItpSection } : undefined,
    orderBy: [{ section: "asc" }, { sortOrder: "asc" }],
    include: {
      lessons: {
        where: { isPublished: true },
        orderBy: { sortOrder: "asc" },
        select: { id: true, slug: true, title: true },
      },
      _count: { select: { questions: true } },
    },
  });

  return rows.map((m) => ({
    id: m.id.toString(),
    slug: m.slug,
    section: m.section,
    title: m.title,
    summary: m.summary,
    lessons: m.lessons.map((l) => ({
      id: l.id.toString(),
      slug: l.slug,
      title: l.title,
    })),
    questionCount: m._count.questions,
  }));
}

export async function getLessonBySlug(
  slug: string
): Promise<LessonDetail | null> {
  await connection();

  const lesson = await prisma.itpLesson.findUnique({
    where: { slug },
    include: {
      module: {
        select: { slug: true, title: true, section: true },
      },
    },
  });

  if (!lesson || !lesson.isPublished) return null;

  return {
    id: lesson.id.toString(),
    slug: lesson.slug,
    title: lesson.title,
    bodyMarkdown: lesson.bodyMarkdown,
    module: lesson.module,
  };
}

export async function getQuestionsBySection(
  section: SectionKey
): Promise<PublicQuestion[]> {
  await connection();

  const rows = await prisma.itpQuestion.findMany({
    where: { section: section as ItpSection },
    orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
    select: {
      id: true,
      section: true,
      part: true,
      prompt: true,
      audioUrl: true,
      optionA: true,
      optionB: true,
      optionC: true,
      optionD: true,
      passage: {
        select: {
          id: true,
          title: true,
          content: true,
          audioUrl: true,
        },
      },
    },
  });

  return rows.map((q) => ({
    id: q.id.toString(),
    section: q.section,
    part: q.part,
    prompt: q.prompt,
    audioUrl: q.audioUrl,
    optionA: q.optionA,
    optionB: q.optionB,
    optionC: q.optionC,
    optionD: q.optionD,
    passage: q.passage
      ? {
          id: q.passage.id.toString(),
          title: q.passage.title,
          content: q.passage.content,
          audioUrl: q.passage.audioUrl,
        }
      : null,
  }));
}

export async function getTryoutQuestions(): Promise<PublicQuestion[]> {
  await connection();

  const rows = await prisma.itpQuestion.findMany({
    where: { isTryoutPool: true },
    orderBy: [{ section: "asc" }, { sortOrder: "asc" }, { id: "asc" }],
    select: {
      id: true,
      section: true,
      part: true,
      prompt: true,
      audioUrl: true,
      optionA: true,
      optionB: true,
      optionC: true,
      optionD: true,
      passage: {
        select: {
          id: true,
          title: true,
          content: true,
          audioUrl: true,
        },
      },
    },
  });

  return rows.map((q) => ({
    id: q.id.toString(),
    section: q.section,
    part: q.part,
    prompt: q.prompt,
    audioUrl: q.audioUrl,
    optionA: q.optionA,
    optionB: q.optionB,
    optionC: q.optionC,
    optionD: q.optionD,
    passage: q.passage
      ? {
          id: q.passage.id.toString(),
          title: q.passage.title,
          content: q.passage.content,
          audioUrl: q.passage.audioUrl,
        }
      : null,
  }));
}

export async function getAttemptsBySession(
  sessionKey: string | null
): Promise<AttemptSummary[]> {
  await connection();
  if (!sessionKey) return [];

  const rows = await prisma.testAttempt.findMany({
    where: { sessionKey },
    orderBy: { createdAt: "desc" },
    take: 30,
    select: {
      id: true,
      mode: true,
      section: true,
      listeningScaled: true,
      structureScaled: true,
      readingScaled: true,
      totalScore: true,
      totalQuestions: true,
      correctCount: true,
      durationSeconds: true,
      createdAt: true,
    },
  });

  return rows.map((r) => ({
    id: r.id.toString(),
    mode: r.mode,
    section: r.section,
    listeningScaled: r.listeningScaled,
    structureScaled: r.structureScaled,
    readingScaled: r.readingScaled,
    totalScore: r.totalScore,
    totalQuestions: r.totalQuestions,
    correctCount: r.correctCount,
    durationSeconds: r.durationSeconds,
    createdAt: r.createdAt.toISOString(),
  }));
}
