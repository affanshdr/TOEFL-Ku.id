import { ItpSection } from "@prisma/client";

export interface CorpusModule {
  slug: string;
  section: ItpSection;
  title: string;
  summary: string;
  sortOrder: number;
  lessons: {
    slug: string;
    title: string;
    sortOrder: number;
    bodyMarkdown: string;
  }[];
}

export const CORPUS_MODULES: CorpusModule[] = [
  {
    slug: "listening-short-conversations",
    section: ItpSection.LISTENING,
    title: "Listening Part A: Short Conversations",
    summary: "Strategi dialog 2 baris: fokus pembicara kedua, parafrase, dan makna tersirat.",
    sortOrder: 1,
    lessons: [
      {
        slug: "listening-part-a-second-speaker",
        title: "Fokus Pembicara Kedua & Parafrase",
        sortOrder: 1,
        bodyMarkdown: [
          "## Aturan Inti",
          "- Jawaban hampir selalu berasal dari ucapan **pembicara kedua**.",
          "- Pilihan jawaban yang benar biasanya berbentuk **parafrase (restatement)**, bukan pengulangan kata persis.",
          "- Waspadai jebakan bunyi mirip (*similar sound trap*), misalnya *tall* vs *call* atau *read* vs *red*.",
          "",
          "## Contoh Singkat",
          "- **Audio:** *Man: Are you going to the concert?* / *Woman: I have a chemistry exam tomorrow morning.*",
          "- **Makna:** Ia menolak secara halus karena harus belajar untuk ujian.",
        ].join("\n"),
      },
      {
        slug: "listening-part-a-negatives",
        title: "Bentuk Negatif, Double Negative & Almost Negative",
        sortOrder: 2,
        bodyMarkdown: [
          "## Pola yang Sering Muncul",
          "- **Double Negative (`not` + awalan negatif `un-/in-/im-` atau `not` + `never`):** Bermakna positif. Contoh: *It's not impossible* = *possible*.",
          "- **Almost Negative:** Kata seperti *hardly, barely, scarcely, rarely, seldom* bermakna **hampir tidak / sangat jarang**.",
          "- **Negative with Comparatives:** *No one works harder than Maya* = Maya pekerja paling keras.",
        ].join("\n"),
      },
      {
        slug: "listening-part-a-idioms",
        title: "Idiom & Phrasal Verbs Konteks Kampus",
        sortOrder: 3,
        bodyMarkdown: [
          "## Cara Menjawab Soal Idiom",
          "- Jangan artikan idiom secara harfiah kata per kata.",
          "- Tangkap nada kalimat (setuju, batal, lelah, terlambat) dari keseluruhan respons pembicara kedua.",
          "",
          "## Contoh Idiom Sering Keluar",
          "- **call off** = membatalkan (*cancel*)",
          "- **put off** = menunda (*postpone*)",
          "- **run into** = bertemu tanpa sengaja (*meet unexpectedly*)",
          "- **get out of hand** = tidak terkendali (*become uncontrollable*)",
        ].join("\n"),
      },
      {
        slug: "listening-part-a-suggestions-assumptions",
        title: "Saran, Tawaran, & Makna Tersirat",
        sortOrder: 4,
        bodyMarkdown: [
          "## Penanda Saran & Tawaran",
          "- *Why don't you...*, *Let's...*, *How about...*, *If I were you...*",
          "",
          "## Penanda Ketidakpastian / Asumsi",
          "- Penekanan intonasi pada kata kerja bantu: *So you DID finish the report!* berarti pembicara awalnya mengira laporan belum selesai.",
          "- *I'll say!* / *You can say that again!* berarti **sangat setuju**.",
        ].join("\n"),
      },
    ],
  },
  {
    slug: "listening-longer-conversations",
    section: ItpSection.LISTENING,
    title: "Listening Part B: Longer Conversations",
    summary: "Strategi menangkap topik, lokasi, dan detail pada percakapan panjang.",
    sortOrder: 2,
    lessons: [
      {
        slug: "listening-part-b-topic-and-detail",
        title: "Topik Utama & Alur Percakapan",
        sortOrder: 1,
        bodyMarkdown: [
          "## Strategi Part B",
          "- Pertanyaan nomor pertama biasanya menanyakan **topik utama** atau **tujuan percakapan** (terjawab di 2–3 kalimat awal).",
          "- Pertanyaan selanjutnya mengikuti **urutan kronologis** isi percakapan.",
          "- Manfaatkan waktu jeda sebelum audio mulai untuk memindai pilihan jawaban agar tahu informasi apa yang harus didengar (siapa, kapan, masalah apa).",
        ].join("\n"),
      },
      {
        slug: "listening-part-b-campus-contexts",
        title: "Konteks Khas Kampus (Pendaftaran, Perpustakaan, Riset)",
        sortOrder: 2,
        bodyMarkdown: [
          "## Skenario Umum",
          "- Mahasiswa berkonsultasi dengan dosen/pembimbing mengenai tugas, izin terlambat, atau topik makalah.",
          "- Mahasiswa mengurus administrasi kampus (registrasi mata kuliah, kartu perpustakaan, jadwal lab).",
          "- Fokus pada **solusi atau tindakan berikutnya** yang disepakati di akhir dialog.",
        ].join("\n"),
      },
    ],
  },
  {
    slug: "listening-academic-talks",
    section: ItpSection.LISTENING,
    title: "Listening Part C: Academic Talks",
    summary: "Strategi menyimak kuliah singkat dan pengumuman akademik.",
    sortOrder: 3,
    lessons: [
      {
        slug: "listening-part-c-lectures",
        title: "Struktur Kuliah Singkat & Pertanyaan Inferensi",
        sortOrder: 1,
        bodyMarkdown: [
          "## Struktur Monolog Part C",
          "- **Pembuka:** Memperkenalkan definisi atau topik utama (*Today we will examine...*).",
          "- **Isi:** Penjelasan sebab-akibat, klasifikasi, atau perbandingan dua konsep.",
          "- **Penutup:** Rangkuman atau instruksi tugas (*For next class, please read...*).",
          "- Catat kata penanda transisi seperti *however, in contrast, as a result, for instance* karena detail soal sering muncul tepat setelahnya.",
        ].join("\n"),
      },
    ],
  },
  {
    slug: "structure-sentence-core",
    section: ItpSection.STRUCTURE,
    title: "Structure: Inti Kalimat, S-V Agreement & Participles",
    summary: "Fondasi kalimat bahasa Inggris: Subject, Verb, Appositive, dan Frasa Preposisi.",
    sortOrder: 1,
    lessons: [
      {
        slug: "structure-subject-verb-agreement",
        title: "Subject-Verb Agreement & Jebakan Frasa Preposisi",
        sortOrder: 1,
        bodyMarkdown: [
          "## Prinsip Dasar",
          "- Setiap kalimat lengkap wajib punya minimal 1 **Subject** dan 1 **Main Verb**.",
          "- Kata benda setelah preposisi (*of, in, on, at, with, by, along*) adalah **Object of Preposition**, bukan Subject.",
          "",
          "## Pola Penting",
          "- `The collection of rare manuscripts [is] on display.` (Subject = *collection*, tunggal).",
          "- Ekspresi jumlah: `A number of students [are]...` (jamak) vs `The number of students [is]...` (tunggal).",
          "- Indefinite pronouns (*each, every, everyone, neither, either*) selalu diikuti verb **tunggal**.",
        ].join("\n"),
      },
      {
        slug: "structure-appositives-participles",
        title: "Appositives & Participle Phrases",
        sortOrder: 2,
        bodyMarkdown: [
          "## Appositive",
          "- Frasa kata benda yang menjelaskan kata benda di sebelahnya, diapit koma. Appositive **tidak** memiliki verb utama.",
          "- Contoh: *George Washington, **the first U.S. president**, served two terms.*",
          "",
          "## Present vs. Past Participle",
          "- **V-ing (Active):** Subjek melakukan aksi (*The boy **wearing** a blue coat is my brother*).",
          "- **V3 (Passive):** Subjek dikenai aksi (*The report **submitted** yesterday was approved*).",
          "- Hati-hati: V-ing tanpa `to be` dan V3 tanpa `have/be` **bukan** main verb.",
        ].join("\n"),
      },
    ],
  },
  {
    slug: "structure-clauses-inversion",
    section: ItpSection.STRUCTURE,
    title: "Structure: Clauses, Reduced Clauses & Inversion",
    summary: "Penggabungan klausa majemuk, reduksi klausa, dan pembalikan posisi S-V.",
    sortOrder: 2,
    lessons: [
      {
        slug: "structure-noun-adjective-clauses",
        title: "Noun Clause & Adjective Clause",
        sortOrder: 1,
        bodyMarkdown: [
          "## Noun Clause",
          "- Berfungsi sebagai Subject atau Object dengan urutan **Connector + S + V** (bukan urutan tanya).",
          "- Salah: *I don't know where **did he go**.*",
          "- Benar: *I don't know where **he went**.*",
          "",
          "## Adjective Clause",
          "- Menerangkan noun menggunakan *who, whom, whose, which, that, where, when*.",
          "- `who` untuk subjek orang; `whom` untuk objek orang; `whose` untuk kepemilikan.",
        ].join("\n"),
      },
      {
        slug: "structure-adverb-reduced-clauses",
        title: "Adverb Clause & Reduced Clauses",
        sortOrder: 2,
        bodyMarkdown: [
          "## Adverb Clause",
          "- Menghubungkan waktu (*when, while, since*), sebab (*because, since*), pertentangan (*although, even though*), atau syarat (*if, unless*).",
          "- Jangan gunakan dua konektor sekaligus dalam satu kalimat (*Although ... but ...* adalah SALAH).",
          "",
          "## Reduced Clauses",
          "- Klausa dapat diringkas jika subjek kedua klausa sama: hapus subjek dan ubah verb menjadi **V-ing** (aktif) atau **V3** (pasif).",
          "- Contoh: *When **(it is) heated**, water expands.* -> *When **heated**, water expands.*",
        ].join("\n"),
      },
      {
        slug: "structure-inversion",
        title: "Inversion (Pembalikan Posisi Auxiliary + Subject)",
        sortOrder: 3,
        bodyMarkdown: [
          "## Kapan Terjadi Inversion?",
          "Posisi berubah menjadi **Auxiliary/Be + Subject + Main Verb** pada kondisi berikut:",
          "- **Negative/Restrictive Adverbs di awal kalimat:** *Never, Rarely, Seldom, Hardly, Scarcely, Not only, Only after, Little, Neither*.",
          "  Contoh: *Rarely **have scientists observed** such a rapid shift.*",
          "- **Conditional tanpa `if`:** *Were I..., Had she known..., Should you need...*",
          "- **Place expression di awal kalimat:** *On the desk **sat** an old microscope.*",
        ].join("\n"),
      },
    ],
  },
  {
    slug: "structure-parallel-comparison",
    section: ItpSection.STRUCTURE,
    title: "Structure: Parallelism & Comparisons",
    summary: "Kesetaraan bentuk kata/frasa serta struktur perbandingan baku.",
    sortOrder: 3,
    lessons: [
      {
        slug: "structure-parallel-structure",
        title: "Parallel Structure & Paired Conjunctions",
        sortOrder: 1,
        bodyMarkdown: [
          "## Aturan Kesetaraan",
          "- Item yang dihubungkan oleh *and, or, but* wajib memiliki bentuk gramatikal sama (noun dengan noun, V-ing dengan V-ing, to-infinitive dengan to-infinitive).",
          "",
          "## Paired Conjunctions (Wajib Berpasangan Tepat)",
          "- `both ... and ...` (verb jamak)",
          "- `either ... or ...` / `neither ... nor ...` (verb mengikuti subjek terdekat)",
          "- `not only ... but also ...`",
        ].join("\n"),
      },
      {
        slug: "structure-comparisons",
        title: "Degrees of Comparison & Double Comparatives",
        sortOrder: 2,
        bodyMarkdown: [
          "## Pola Baku Perbandingan",
          "- **Equal:** `as + adj/adv + as` atau `the same + noun + as`.",
          "- **Comparative:** `adj-er / more + adj + than` (jangan gabungkan keduanya, misal *more faster*).",
          "- **Superlative:** `the + adj-est / most + adj + (in/of)`.",
          "- **Double Comparative:** `The more ..., the more ...` / `The higher ..., the colder ...`.",
        ].join("\n"),
      },
    ],
  },
  {
    slug: "structure-verb-forms",
    section: ItpSection.STRUCTURE,
    title: "Written Expression: Tenses, Passive, Modals & Verbals",
    summary: "Mengenali kesalahan bentuk kata kerja, modal, gerund, dan infinitive.",
    sortOrder: 4,
    lessons: [
      {
        slug: "structure-tenses-and-passive",
        title: "Tenses, Time Markers & Active vs. Passive",
        sortOrder: 1,
        bodyMarkdown: [
          "## Penanda Waktu Utama",
          "- `since / for` -> Present Perfect (`has/have + V3`).",
          "- `ago / in 1995 / yesterday` -> Simple Past (`V2`).",
          "- `by + waktu lampau` -> Past Perfect (`had + V3`).",
          "",
          "## Active vs. Passive",
          "- Cek apakah subjek pelaku atau penerima aksi. Kalimat pasif wajib memakai **`be + V3`**.",
          "- Setelah `by + pelaku`, kalimat hampir pasti pasif.",
        ].join("\n"),
      },
      {
        slug: "structure-modals-causative-subjunctive",
        title: "Modals, Causatives & Subjunctive",
        sortOrder: 2,
        bodyMarkdown: [
          "## Modals",
          "- Modal (*can, could, may, might, must, should, will, would*) selalu diikuti **base form (V1)** tanpa `to` atau `-s/-ed`.",
          "",
          "## Causatives",
          "- `have / make / let + object + V1` (aktif).",
          "- `get + object + to V1` (aktif).",
          "- `have / get + object + V3` (pasif).",
          "",
          "## Subjunctive",
          "- Setelah kata kerja/sifat seperti *suggest, recommend, insist, demand, require, essential, necessary + that*, gunakan **base form (V1)**.",
        ].join("\n"),
      },
      {
        slug: "structure-gerund-infinitive",
        title: "Gerunds vs. Infinitives",
        sortOrder: 3,
        bodyMarkdown: [
          "## Kapan Pakai Gerund (`V-ing`)?",
          "- Sebagai subjek kalimat (*Swimming is good exercise*).",
          "- Setelah semua preposisi (*interested in learning, instead of going, look forward to meeting*).",
          "- Setelah verb tertentu: *avoid, enjoy, finish, consider, postpone, suggest, admit*.",
          "",
          "## Kapan Pakai Infinitive (`to + V1`)?",
          "- Setelah adjective (*easy to understand*), atau verb tertentu: *decide, hope, plan, expect, refuse, afford*.",
        ].join("\n"),
      },
    ],
  },
  {
    slug: "structure-word-usage",
    section: ItpSection.STRUCTURE,
    title: "Written Expression: Word Form, Pronouns, Determiners & Prepositions",
    summary: "Kesalahan jenis kata, kata ganti, artikel, dan preposisi.",
    sortOrder: 5,
    lessons: [
      {
        slug: "structure-word-form",
        title: "Word Form (Noun, Verb, Adjective, Adverb)",
        sortOrder: 1,
        bodyMarkdown: [
          "## Ciri Posisi Kata",
          "- **Noun (`-tion, -ment, -ness, -ity, -ance`):** setelah artikel/determiner atau preposisi.",
          "- **Adjective (`-ful, -less, -ous, -ive, -al, -able`):** sebelum noun atau setelah linking verb (*be, seem, become, appear, feel*).",
          "- **Adverb (`-ly`):** menerangkan verb, adjective, atau kalimat.",
          "- Jebakan klasik: memakai adjective padahal menerangkan verb (*performs quick* seharusnya *performs quickly*).",
        ].join("\n"),
      },
      {
        slug: "structure-pronouns-determiners-prepositions",
        title: "Pronouns, Countable/Uncountable & Prepositions",
        sortOrder: 2,
        bodyMarkdown: [
          "## Pronouns",
          "- Bedakan *Subject* (`they, he`), *Object* (`them, him`), *Possessive Adjective* (`their, his` + noun), dan *Possessive Pronoun* (`theirs, his`).",
          "",
          "## Countable vs. Uncountable",
          "- **Countable plural:** *many, few, a number of, fewer*.",
          "- **Uncountable:** *much, little, an amount of, less* (contoh uncountable di TOEFL: *information, equipment, research, advice, luggage, furniture*).",
          "",
          "## Paired Prepositions & Idioms",
          "- `between` (2 pihak) vs `among` (3+ pihak); `despite` (tanpa *of*) vs `in spite of`.",
        ].join("\n"),
      },
    ],
  },
  {
    slug: "reading-main-and-detail",
    section: ItpSection.READING,
    title: "Reading: Main Idea, Detail & Reference",
    summary: "Menentukan ide pokok, detail tersurat/tersirat pengecualian, dan rujukan kata ganti.",
    sortOrder: 1,
    lessons: [
      {
        slug: "reading-main-idea-title",
        title: "Main Idea, Topic & Best Title",
        sortOrder: 1,
        bodyMarkdown: [
          "## Teknik Cepat",
          "- Baca **kalimat pertama setiap paragraf** untuk melihat benang merah seluruh teks.",
          "- Pilihan jawaban benar tidak boleh **terlalu sempit** (hanya bahas 1 paragraf) dan tidak boleh **terlalu luas** (di luar cakupan teks).",
          "- Kata kunci soal: *What is the main topic...*, *What does the passage mainly discuss...*, *Which of the following is the best title...*",
        ].join("\n"),
      },
      {
        slug: "reading-stated-unstated-detail",
        title: "Stated Detail & Unstated Detail (EXCEPT / NOT)",
        sortOrder: 2,
        bodyMarkdown: [
          "## Stated Detail",
          "- Cari kata kunci dari pertanyaan di dalam teks, baca 1–2 kalimat di sekitarnya, lalu pilih **parafrase** yang maknanya sama persis.",
          "",
          "## Unstated Detail (`NOT mentioned` / `EXCEPT`)",
          "- 3 pilihan jawaban ada/benar di teks, 1 pilihan bertentangan atau tidak disebutkan. Gunakan eliminasi sistematis.",
        ].join("\n"),
      },
      {
        slug: "reading-pronoun-reference",
        title: "Pronoun Reference",
        sortOrder: 3,
        bodyMarkdown: [
          "## Cara Menjawab",
          "- Cari kata ganti yang ditunjuk (*it, they, them, its, their, which, those*) di teks.",
          "- Baca kalimat sebelumnya dan cocokkan jumlahnya (**tunggal** vs **jamak**) serta jenisnya (benda vs orang).",
          "- Uji pilihan jawaban dengan memasukkannya langsung menggantikan kata ganti tersebut.",
        ].join("\n"),
      },
    ],
  },
  {
    slug: "reading-vocab-and-inference",
    section: ItpSection.READING,
    title: "Reading: Vocabulary in Context, Inference & Organization",
    summary: "Menebak makna kata dari konteks, menarik kesimpulan logis, dan memahami fungsi paragraf.",
    sortOrder: 2,
    lessons: [
      {
        slug: "reading-vocabulary-in-context",
        title: "Vocabulary in Context",
        sortOrder: 1,
        bodyMarkdown: [
          "## Jangan Hanya Mengandalkan Arti Kamus",
          "- Satu kata bahasa Inggris bisa punya banyak arti; TOEFL menguji arti kata **sesuai kalimat di teks**.",
          "- Cari petunjuk konteks: tanda koma/penjelasan (*or, such as, known as*), kontras (*whereas, however, unlike*), atau sebab-akibat.",
          "- Uji dengan mengganti kata target di teks dengan tiap opsi jawaban.",
        ].join("\n"),
      },
      {
        slug: "reading-inference-questions",
        title: "Inference & Implied Information",
        sortOrder: 2,
        bodyMarkdown: [
          "## Prinsip Inferensi",
          "- Kata kunci soal: *implied, inferred, most likely, probably*.",
          "- Kesimpulan harus **didukung langsung oleh fakta di teks**, bukan asumsi pribadi atau pengetahuan umum di luar teks.",
          "- Hindari opsi ekstrem dengan kata mutlak (*always, never, completely, impossible*) kecuali teks menyatakan demikian.",
        ].join("\n"),
      },
      {
        slug: "reading-purpose-tone-organization",
        title: "Author's Purpose, Tone & Organization",
        sortOrder: 3,
        bodyMarkdown: [
          "## Tipe Soal Analisis Teks",
          "- **Organization:** Bagaimana paragraf 2 berhubungan dengan paragraf 1 (misal *provides an example*, *contrasts two theories*, *describes a process*).",
          "- **Tone:** Sikap penulis di teks akademik TOEFL hampir selalu **objective, informative, neutral, atau analytical** (jarang emosional/marah).",
          "- **Preceding / Following Topic:** Untuk *preceding*, lihat kalimat pertama paragraf 1; untuk *following*, lihat kalimat terakhir paragraf akhir.",
        ].join("\n"),
      },
    ],
  },
];
