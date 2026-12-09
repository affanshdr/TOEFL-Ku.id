import { PrismaClient, ItpSection } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const modulesData = [
    {
      slug: "listening-short-conversations",
      section: ItpSection.LISTENING,
      title: "Listening: Part A — Short Conversations",
      summary: "Fokus pembicara kedua, parafrase, dan makna tersirat.",
      sortOrder: 1,
    },
    {
      slug: "structure-sentence-basics",
      section: ItpSection.STRUCTURE,
      title: "Structure: Subject-Verb & Clauses",
      summary: "Pola kalimat inti dan identifikasi error tata bahasa.",
      sortOrder: 1,
    },
    {
      slug: "reading-main-idea-detail",
      section: ItpSection.READING,
      title: "Reading: Main Idea & Vocabulary",
      summary: "Menentukan ide pokok paragraf dan makna kata dalam konteks.",
      sortOrder: 1,
    },
  ];

  const moduleMap = new Map<string, bigint>();

  for (const mod of modulesData) {
    const saved = await prisma.itpModule.upsert({
      where: { slug: mod.slug },
      update: {
        section: mod.section,
        title: mod.title,
        summary: mod.summary,
        sortOrder: mod.sortOrder,
      },
      create: mod,
    });
    moduleMap.set(mod.slug, saved.id);
  }

  const lessonsData = [
    {
      moduleSlug: "listening-short-conversations",
      slug: "template-listening-part-a",
      title: "Template Materi Listening Part A",
      sortOrder: 1,
      bodyMarkdown: [
        "## Pola Inti",
        "- Perhatikan ucapan **pembicara kedua**; jawaban hampir selalu merupakan parafrase dari baris ini.",
        "- Hindari pilihan jawaban yang hanya mengulang kata persis sama (*similar sound trap*).",
        "",
        "## Catatan Konten",
        "Slot ini siap diisi materi lengkap, daftar idiom, serta file audio Part A/B/C.",
      ].join("\n"),
    },
    {
      moduleSlug: "structure-sentence-basics",
      slug: "template-structure-clauses",
      title: "Template Materi Structure & Written Expression",
      sortOrder: 1,
      bodyMarkdown: [
        "## Rumus Cepat",
        "- Setiap klausa wajib memiliki minimal satu **Subject** dan satu **Main Verb**.",
        "- Untuk *Written Expression*, cek kesesuaian **Subject-Verb Agreement**, **Parallel Structure**, dan **Word Form**.",
        "",
        "## Catatan Konten",
        "Slot ini siap diisi ringkasan grammar per topik (Tenses, Clauses, Inversion, Participles).",
      ].join("\n"),
    },
    {
      moduleSlug: "reading-main-idea-detail",
      slug: "template-reading-main-idea",
      title: "Template Materi Reading Comprehension",
      sortOrder: 1,
      bodyMarkdown: [
        "## Strategi Baca Cepat",
        "- Baca **kalimat pertama** tiap paragraf untuk menangkap ide pokok sebelum membaca detail.",
        "- Pertanyaan *Vocabulary in Context* diuji berdasarkan makna di kalimat terkait, bukan arti umum saja.",
        "",
        "## Catatan Konten",
        "Slot ini siap diisi modul Reading dan bank teks akademik.",
      ].join("\n"),
    },
  ];

  for (const lesson of lessonsData) {
    const moduleId = moduleMap.get(lesson.moduleSlug);
    if (!moduleId) continue;

    await prisma.itpLesson.upsert({
      where: { slug: lesson.slug },
      update: {
        moduleId,
        title: lesson.title,
        bodyMarkdown: lesson.bodyMarkdown,
        sortOrder: lesson.sortOrder,
      },
      create: {
        moduleId,
        slug: lesson.slug,
        title: lesson.title,
        bodyMarkdown: lesson.bodyMarkdown,
        sortOrder: lesson.sortOrder,
      },
    });
  }

  const existingCount = await prisma.itpQuestion.count();
  if (existingCount === 0) {
    const readingPassage = await prisma.itpPassage.create({
      data: {
        section: ItpSection.READING,
        part: "READING",
        title: "Sample Passage — Urban Microclimates",
        content:
          "Urban areas consistently record higher temperatures than surrounding rural landscapes, a phenomenon known as the urban heat island effect. Concrete surfaces and dark asphalt absorb solar radiation throughout the day and release stored heat slowly after sunset.\n\nIntegrating street-level vegetation and reflective roofing materials can measurably reduce peak surface temperatures. Cities that expand tree canopy coverage often observe lower summer cooling demand and improved pedestrian comfort.",
      },
    });

    const listeningPassage = await prisma.itpPassage.create({
      data: {
        section: ItpSection.LISTENING,
        part: "PART_A",
        title: "Sample Transcript — Library Hours",
        content:
          "Woman: Are you heading to the science library before it closes at six?\nMan: Actually, they extended the hours until midnight during finals week.",
      },
    });

    await prisma.itpQuestion.createMany({
      data: [
        {
          section: ItpSection.LISTENING,
          part: "PART_A",
          moduleId: moduleMap.get("listening-short-conversations"),
          passageId: listeningPassage.id,
          prompt: "What does the man mean? (Sample placeholder — audio/script tersedia di panel atas)",
          optionA: "The library closes earlier than usual today.",
          optionB: "They have more time to study at the library tonight.",
          optionC: "He already finished his final exam.",
          optionD: "The science library is closed for renovation.",
          correctOption: "B",
          explanation:
            "Pembicara kedua menyatakan jam buka diperpanjang hingga tengah malam selama minggu ujian, artinya mereka masih punya banyak waktu.",
          isTryoutPool: true,
          sortOrder: 1,
        },
        {
          section: ItpSection.LISTENING,
          part: "PART_A",
          moduleId: moduleMap.get("listening-short-conversations"),
          prompt:
            "Sample Listening Question #2: What does the speaker imply about the registration deadline?",
          optionA: "Late submissions require instructor approval.",
          optionB: "The deadline was moved to next month.",
          optionC: "Online registration is temporarily unavailable.",
          optionD: "All seats have already been filled.",
          correctOption: "A",
          explanation:
            "Contoh soal placeholder untuk menguji flow pemutar audio dan pemilihan jawaban.",
          isTryoutPool: true,
          sortOrder: 2,
        },
        {
          section: ItpSection.STRUCTURE,
          part: "STRUCTURE",
          moduleId: moduleMap.get("structure-sentence-basics"),
          prompt:
            "_______ along the coastal ridge, the weather station records wind speed every ten minutes.",
          optionA: "Locating",
          optionB: "Located",
          optionC: "It is located",
          optionD: "To locate",
          correctOption: "B",
          explanation:
            "Kalimat sudah memiliki main clause ('the weather station records...'). Bagian depan membutuhkan reduced passive participle phrase: 'Located'.",
          isTryoutPool: true,
          sortOrder: 1,
        },
        {
          section: ItpSection.STRUCTURE,
          part: "WRITTEN_EXPRESSION",
          moduleId: moduleMap.get("structure-sentence-basics"),
          prompt:
            "The research team [A]have[/A] collected [B]enough[/B] water samples [C]to verify[/C] the [D]seasonal[/D] pattern.",
          optionA: "have",
          optionB: "enough",
          optionC: "to verify",
          optionD: "seasonal",
          correctOption: "A",
          explanation:
            "Subjek 'The research team' adalah singular collective noun dalam konteks ini, sehingga verb-nya harus 'has', bukan 'have'.",
          isTryoutPool: true,
          sortOrder: 2,
        },
        {
          section: ItpSection.READING,
          part: "READING",
          moduleId: moduleMap.get("reading-main-idea-detail"),
          passageId: readingPassage.id,
          prompt: "What is the main topic of the passage?",
          optionA: "The cost of manufacturing asphalt",
          optionB: "Causes and mitigation of urban heat islands",
          optionC: "Rural agricultural irrigation methods",
          optionD: "Solar panel efficiency in winter",
          correctOption: "B",
          explanation:
            "Paragraf pertama menjelaskan penyebab urban heat island effect, dan paragraf kedua membahas cara menguranginya.",
          isTryoutPool: true,
          sortOrder: 1,
        },
        {
          section: ItpSection.READING,
          part: "READING",
          moduleId: moduleMap.get("reading-main-idea-detail"),
          passageId: readingPassage.id,
          prompt:
            "The word \"measurably\" in paragraph 2 is closest in meaning to:",
          optionA: "noticeably",
          optionB: "accidentally",
          optionC: "temporarily",
          optionD: "secretly",
          correctOption: "A",
          explanation:
            "Dalam konteks menurunkan suhu permukaan secara signifikan/terukur, padanan terdekatnya adalah 'noticeably'.",
          isTryoutPool: true,
          sortOrder: 2,
        },
      ],
    });
  }

  console.log("Seed completed.");
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
