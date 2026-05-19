export type JlptLevel = {
  level: "N5" | "N4" | "N3" | "N2" | "N1";
  title: string;
  description: string;
  focusAreas: string[];
};

export const jlptLevels: JlptLevel[] = [
  {
    level: "N5",
    title: "First steps",
    description: "Start with core words, everyday kanji, and basic sentence patterns.",
    focusAreas: ["Vocabulary", "Kanji", "Grammar"],
  },
  {
    level: "N4",
    title: "Daily basics",
    description: "Build confidence with common conversations and beginner reading.",
    focusAreas: ["Vocabulary", "Kanji", "Grammar"],
  },
  {
    level: "N3",
    title: "Bridge level",
    description: "Move into longer passages, nuance, and intermediate grammar.",
    focusAreas: ["Vocabulary", "Kanji", "Grammar"],
  },
  {
    level: "N2",
    title: "Advanced fluency",
    description: "Practice formal writing, broader kanji, and complex expressions.",
    focusAreas: ["Vocabulary", "Kanji", "Grammar"],
  },
  {
    level: "N1",
    title: "Expert reading",
    description: "Sharpen advanced comprehension, dense text, and precise usage.",
    focusAreas: ["Vocabulary", "Kanji", "Grammar"],
  },
];
