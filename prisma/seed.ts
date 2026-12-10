import { PrismaClient, ItpSection } from "@prisma/client";
import { CORPUS_MODULES } from "./corpus/modules-lessons.ts";
import { CORPUS_VOCAB } from "./corpus/vocab.ts";
import { LISTENING_PASSAGES, LISTENING_QUESTIONS } from "./corpus/questions-listening.ts";
import { STRUCTURE_QUESTIONS } from "./corpus/questions-structure.ts";
import { READING_PASSAGES, READING_QUESTIONS } from "./corpus/questions-reading.ts";

const prisma = new PrismaClient({
  datasources: {
    db: {
      url: process.env.DIRECT_URL ?? process.env.DATABASE_URL,
    },
  },
});

async function main() {
  const moduleMap = new Map<string, bigint>();

  // 1. Upsert all modules & lessons
  for (const mod of CORPUS_MODULES) {
    const savedMod = await prisma.itpModule.upsert({
      where: { slug: mod.slug },
      update: {
        section: mod.section,
        title: mod.title,
        summary: mod.summary,
        sortOrder: mod.sortOrder,
      },
      create: {
        slug: mod.slug,
        section: mod.section,
        title: mod.title,
        summary: mod.summary,
        sortOrder: mod.sortOrder,
      },
    });
    moduleMap.set(mod.slug, savedMod.id);

    for (const lesson of mod.lessons) {
      await prisma.itpLesson.upsert({
        where: { slug: lesson.slug },
        update: {
          moduleId: savedMod.id,
          title: lesson.title,
          bodyMarkdown: lesson.bodyMarkdown,
          sortOrder: lesson.sortOrder,
          isPublished: true,
        },
        create: {
          moduleId: savedMod.id,
          slug: lesson.slug,
          title: lesson.title,
          bodyMarkdown: lesson.bodyMarkdown,
          sortOrder: lesson.sortOrder,
          isPublished: true,
        },
      });
    }
  }

  // Remove old starter placeholder lessons & obsolete module slugs if they exist
  await prisma.itpLesson.deleteMany({
    where: {
      slug: {
        in: [
          "template-listening-part-a",
          "template-structure-clauses",
          "template-reading-main-idea",
        ],
      },
    },
  });
  await prisma.itpModule.deleteMany({
    where: {
      slug: {
        in: ["structure-sentence-basics", "reading-main-idea-detail"],
      },
    },
  });

  const tensesModId = moduleMap.get("structure-tenses-conditionals");
  if (tensesModId) {
    await prisma.itpQuestion.updateMany({
      where: {
        OR: [
          { prompt: { startsWith: "By the time the rescue vessel" } },
          { prompt: { startsWith: "Several rare manuscripts" } },
        ],
      },
      data: { moduleId: tensesModId },
    });
  }

  // 2. Batch seed vocabulary & campus idioms corpus
  await prisma.itpVocab.deleteMany({});
  await prisma.itpVocab.createMany({
    data: CORPUS_VOCAB,
    skipDuplicates: true,
  });

  // 3. Batch seed full 140-question corpus & passages
  const currentQuestionCount = await prisma.itpQuestion.count();
  if (currentQuestionCount < 140) {
    await prisma.attemptAnswer.deleteMany({});
    await prisma.itpQuestion.deleteMany({});
    await prisma.itpPassage.deleteMany({});

    const createdListeningPassages = await prisma.itpPassage.createManyAndReturn({
      data: LISTENING_PASSAGES.map((lp) => ({
        section: ItpSection.LISTENING,
        part: lp.part,
        title: lp.title,
        content: lp.content,
      })),
    });

    const createdReadingPassages = await prisma.itpPassage.createManyAndReturn({
      data: READING_PASSAGES.map((rp) => ({
        section: ItpSection.READING,
        part: "READING",
        title: rp.title,
        content: rp.content,
      })),
    });

    const passageMap = new Map<string, bigint>();
    LISTENING_PASSAGES.forEach((lp, idx) => {
      passageMap.set(lp.key, createdListeningPassages[idx].id);
    });
    READING_PASSAGES.forEach((rp, idx) => {
      passageMap.set(rp.key, createdReadingPassages[idx].id);
    });

    await prisma.itpQuestion.createMany({
      data: [
        ...LISTENING_QUESTIONS.map((q) => ({
          section: ItpSection.LISTENING,
          part: q.part,
          moduleId: moduleMap.get(q.moduleSlug) ?? null,
          passageId: passageMap.get(q.passageKey) ?? null,
          prompt: q.prompt,
          optionA: q.optionA,
          optionB: q.optionB,
          optionC: q.optionC,
          optionD: q.optionD,
          correctOption: q.correctOption,
          explanation: q.explanation,
          isTryoutPool: true,
          sortOrder: q.sortOrder,
        })),
        ...STRUCTURE_QUESTIONS.map((q) => ({
          section: ItpSection.STRUCTURE,
          part: q.part,
          moduleId: moduleMap.get(q.moduleSlug) ?? null,
          passageId: null,
          prompt: q.prompt,
          optionA: q.optionA,
          optionB: q.optionB,
          optionC: q.optionC,
          optionD: q.optionD,
          correctOption: q.correctOption,
          explanation: q.explanation,
          isTryoutPool: true,
          sortOrder: q.sortOrder,
        })),
        ...READING_QUESTIONS.map((q) => ({
          section: ItpSection.READING,
          part: "READING",
          moduleId: moduleMap.get(q.moduleSlug) ?? null,
          passageId: passageMap.get(q.passageKey) ?? null,
          prompt: q.prompt,
          optionA: q.optionA,
          optionB: q.optionB,
          optionC: q.optionC,
          optionD: q.optionD,
          correctOption: q.correctOption,
          explanation: q.explanation,
          isTryoutPool: true,
          sortOrder: q.sortOrder,
        })),
      ],
    });
  }

  console.log("Full TOEFL ITP corpus seed completed.");
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
