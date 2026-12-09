export type SectionKey = "LISTENING" | "STRUCTURE" | "READING";

export interface SectionMeta {
  key: SectionKey;
  slug: "listening" | "structure" | "reading";
  label: string;
  shortLabel: string;
  standardQuestions: number;
  standardMinutes: number;
}

export const SECTION_META: Record<SectionKey, SectionMeta> = {
  LISTENING: {
    key: "LISTENING",
    slug: "listening",
    label: "Listening Comprehension",
    shortLabel: "Listening",
    standardQuestions: 50,
    standardMinutes: 35,
  },
  STRUCTURE: {
    key: "STRUCTURE",
    slug: "structure",
    label: "Structure & Written Expression",
    shortLabel: "Structure",
    standardQuestions: 40,
    standardMinutes: 25,
  },
  READING: {
    key: "READING",
    slug: "reading",
    label: "Reading Comprehension",
    shortLabel: "Reading",
    standardQuestions: 50,
    standardMinutes: 55,
  },
};

export const SECTION_ORDER: SectionKey[] = ["LISTENING", "STRUCTURE", "READING"];

export function slugToSection(slug: string): SectionKey | null {
  switch (slug.toLowerCase()) {
    case "listening":
      return "LISTENING";
    case "structure":
      return "STRUCTURE";
    case "reading":
      return "READING";
    default:
      return null;
  }
}

function interpolateScale(
  raw: number,
  maxRaw: number,
  minScale: number,
  maxScale: number
): number {
  if (maxRaw <= 0) return minScale;
  const clamped = Math.max(0, Math.min(raw, maxRaw));
  const ratio = clamped / maxRaw;
  // Standard ITP tables curve gently near the middle and steepen at extremes
  return Math.round(minScale + ratio * (maxScale - minScale));
}

export interface TryoutScoreInput {
  listeningCorrect: number;
  listeningTotal: number;
  structureCorrect: number;
  structureTotal: number;
  readingCorrect: number;
  readingTotal: number;
}

export interface TryoutScoreResult {
  listeningScaled: number;
  structureScaled: number;
  readingScaled: number;
  totalScore: number;
  isProportional: boolean;
}

export function calculateItpScore(input: TryoutScoreInput): TryoutScoreResult {
  const isFullLength =
    input.listeningTotal === 50 &&
    input.structureTotal === 40 &&
    input.readingTotal === 50;

  const listeningScaled = interpolateScale(
    input.listeningCorrect,
    input.listeningTotal || 1,
    31,
    68
  );
  const structureScaled = interpolateScale(
    input.structureCorrect,
    input.structureTotal || 1,
    31,
    68
  );
  const readingScaled = interpolateScale(
    input.readingCorrect,
    input.readingTotal || 1,
    31,
    67
  );

  const totalScore = Math.round(
    ((listeningScaled + structureScaled + readingScaled) * 10) / 3
  );

  return {
    listeningScaled,
    structureScaled,
    readingScaled,
    totalScore: Math.max(310, Math.min(677, totalScore)),
    isProportional: !isFullLength,
  };
}
