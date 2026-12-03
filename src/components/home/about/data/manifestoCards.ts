export interface ManifestoCard {
  id: string;
  src: string;
  alt: string;
  caption: string;
}

export const MANIFESTO_CARDS: ManifestoCard[] = [
  {
    id: "left",
    src: "/images/about/man-left.jpg",
    alt: "Man gently applying eye cream",
    caption: "Morning Prep",
  },
  {
    id: "center",
    src: "/images/about/man-center.jpg",
    alt: "Man applying moisturizer with confidence",
    caption: "Real Skin, Zero Filters",
  },
  {
    id: "right",
    src: "/images/about/man-right.jpg",
    alt: "Man with fresh, hydrated skin",
    caption: "Effortless Finish",
  },
];
