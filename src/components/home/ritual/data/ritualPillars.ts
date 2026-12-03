export interface RitualPillar {
  id: string;
  step: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  positionClass: string;
  shapeClass: string;
}

export const RITUAL_PILLARS: RitualPillar[] = [
  {
    id: "cleanse",
    step: "01",
    title: "Calm Prep",
    description:
      "Purifies oil and daily buildup without stripping moisture before or after shaving.",
    image: "/images/about/man-left.jpg",
    alt: "Morning grooming preparation",
    positionClass: "lg:top-10 lg:left-6",
    shapeClass: "rounded-full",
  },
  {
    id: "balance",
    step: "02",
    title: "Minimalist Ritual",
    description:
      "Three deliberate steps engineered to fit effortlessly into any morning or night schedule.",
    image: "/images/ritual/pillar-flatlay.jpg",
    alt: "Minimalist skincare flatlay on stone tray",
    positionClass: "lg:top-6 lg:right-8",
    shapeClass: "rounded-2xl",
  },
  {
    id: "treat",
    step: "03",
    title: "Precision Actives",
    description:
      "Concentrated peptides and hyaluronic complexes sink cleanly on contact.",
    image: "/images/ritual/pillar-dropper.jpg",
    alt: "Serum dropper releasing drop onto skin",
    positionClass: "lg:bottom-12 lg:left-16",
    shapeClass: "rounded-full",
  },
  {
    id: "protect",
    step: "04",
    title: "Botanical Resilience",
    description:
      "Vitamin-rich citrus antioxidants shield skin against urban stress and dullness.",
    image: "/images/ritual/pillar-botanical.jpg",
    alt: "Natural citrus slices and amber skincare bottle",
    positionClass: "lg:bottom-10 lg:right-14",
    shapeClass: "rounded-full",
  },
];
