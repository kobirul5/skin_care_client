export interface FaqEntry {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqEntry[] = [
  {
    id: "results",
    question: "How long does it take to see results?",
    answer:
      "Most skin feels calmer and noticeably better hydrated within the first week. Clearer tone, smoother texture, and stronger barrier balance typically develop over 3 to 4 weeks of consistent daily use.",
  },
  {
    id: "complete-routine",
    question: "Do I need a complete routine?",
    answer:
      "No. You don't need a complicated regimen to see real progress. Starting with just our Gentle Cleanser and Daily Hydra Lotion already builds a resilient, healthy baseline.",
  },
  {
    id: "sensitive-skin",
    question: "Is it suitable for sensitive skin?",
    answer:
      "Yes. Every DERMÉA formula is fragrance-balanced, free from drying alcohols and harsh sulfates, and enriched with soothing oat extract and ceramides for reactive or post-shave skin.",
  },
  {
    id: "steps-count",
    question: "How many steps are in the routine?",
    answer:
      "Our core system is intentionally streamlined to three steps: Cleanse, Treat, and Hydrate—taking under two minutes morning and night.",
  },
  {
    id: "shaving",
    question: "Can I use these products while shaving?",
    answer:
      "Absolutely. Cleansing before shaving softens facial hair, while applying Barrier Recovery Drops or Daily Hydra Lotion afterward helps calm razor irritation and lock in moisture.",
  },
];
