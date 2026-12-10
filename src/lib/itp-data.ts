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
    id: string;
    slug: string;
    title: string;
    section: SectionKey;
  };
  moduleLessons: {
    slug: string;
    title: string;
  }[];
  prevLesson: {
    slug: string;
    title: string;
  } | null;
  nextLesson: {
    slug: string;
    title: string;
  } | null;
  moduleQuestions: PublicQuestion[];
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
        select: { id: true, slug: true, title: true, section: true },
      },
    },
  });

  if (!lesson || !lesson.isPublished) return null;

  const [allLessons, questionRows] = await Promise.all([
    prisma.itpLesson.findMany({
      where: { isPublished: true },
      orderBy: [
        { module: { section: "asc" } },
        { module: { sortOrder: "asc" } },
        { sortOrder: "asc" },
      ],
      select: {
        slug: true,
        title: true,
        moduleId: true,
      },
    }),
    prisma.itpQuestion.findMany({
      where: { moduleId: lesson.moduleId },
      orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
      take: 5,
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
    }),
  ]);

  const currentIdx = allLessons.findIndex((l) => l.slug === lesson.slug);
  const prev = currentIdx > 0 ? allLessons[currentIdx - 1] : null;
  const next =
    currentIdx >= 0 && currentIdx < allLessons.length - 1
      ? allLessons[currentIdx + 1]
      : null;

  const moduleLessons = allLessons
    .filter((l) => l.moduleId === lesson.moduleId)
    .map((l) => ({ slug: l.slug, title: l.title }));

  return {
    id: lesson.id.toString(),
    slug: lesson.slug,
    title: lesson.title,
    bodyMarkdown: lesson.bodyMarkdown,
    module: {
      id: lesson.module.id.toString(),
      slug: lesson.module.slug,
      title: lesson.module.title,
      section: lesson.module.section,
    },
    moduleLessons,
    prevLesson: prev ? { slug: prev.slug, title: prev.title } : null,
    nextLesson: next ? { slug: next.slug, title: next.title } : null,
    moduleQuestions: questionRows.map((q) => ({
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
    })),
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

function shuffleList<T>(items: readonly T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function pickPrioritizingUnseen<T>(
  items: readonly T[],
  limit: number,
  isSeen: (item: T) => boolean
): T[] {
  const unseen = shuffleList(items.filter((item) => !isSeen(item)));
  const seen = shuffleList(items.filter((item) => isSeen(item)));
  return [...unseen, ...seen].slice(0, limit);
}

export async function getTryoutQuestions(
  sessionKey?: string | null
): Promise<PublicQuestion[]> {
  await connection();

  const [rows, seenRows] = await Promise.all([
    prisma.itpQuestion.findMany({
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
    }),
    sessionKey
      ? prisma.attemptAnswer.findMany({
          where: { attempt: { sessionKey } },
          select: { questionId: true },
          distinct: ["questionId"],
        })
      : Promise.resolve([]),
  ]);

  const seenIds = new Set(seenRows.map((r) => r.questionId.toString()));

  const mapped: PublicQuestion[] = rows.map((q) => ({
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

  const groupByPassage = (items: PublicQuestion[]): PublicQuestion[][] => {
    const groups = new Map<string, PublicQuestion[]>();
    for (const item of items) {
      const key = item.passage?.id ?? `solo-${item.id}`;
      const list = groups.get(key) ?? [];
      list.push(item);
      groups.set(key, list);
    }
    return Array.from(groups.values());
  };

  // Listening: 30 Part A + 2 Part B passages + 3 Part C passages
  const partA = pickPrioritizingUnseen(
    mapped.filter((q) => q.section === "LISTENING" && q.part === "PART_A"),
    30,
    (q) => seenIds.has(q.id)
  );
  const partBGroups = pickPrioritizingUnseen(
    groupByPassage(
      mapped.filter((q) => q.section === "LISTENING" && q.part === "PART_B")
    ),
    2,
    (group) => group.every((q) => seenIds.has(q.id))
  ).flat();
  const partCGroups = pickPrioritizingUnseen(
    groupByPassage(
      mapped.filter((q) => q.section === "LISTENING" && q.part === "PART_C")
    ),
    3,
    (group) => group.every((q) => seenIds.has(q.id))
  ).flat();

  // Structure: 15 Structure + 25 Written Expression
  const structureItems = pickPrioritizingUnseen(
    mapped.filter((q) => q.section === "STRUCTURE" && q.part === "STRUCTURE"),
    15,
    (q) => seenIds.has(q.id)
  );
  const writtenExprItems = pickPrioritizingUnseen(
    mapped.filter(
      (q) => q.section === "STRUCTURE" && q.part === "WRITTEN_EXPRESSION"
    ),
    25,
    (q) => seenIds.has(q.id)
  );

  // Reading: 5 passages (keeping each passage's questions grouped together)
  const readingGroups = pickPrioritizingUnseen(
    groupByPassage(mapped.filter((q) => q.section === "READING")),
    5,
    (group) => group.every((q) => seenIds.has(q.id))
  ).flat();

  return [
    ...partA,
    ...partBGroups,
    ...partCGroups,
    ...structureItems,
    ...writtenExprItems,
    ...readingGroups,
  ];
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
