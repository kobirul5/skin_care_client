import type { Variants } from "motion/react";

export const LUXURY_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const heroLineReveal: Variants = {
  hidden: { opacity: 0, y: "100%" },
  visible: (delay = 0) => ({
    opacity: 1,
    y: "0%",
    transition: {
      duration: 0.85,
      delay,
      ease: LUXURY_EASE,
    },
  }),
};

export const heroWordmarkMaskReveal: Variants = {
  hidden: { opacity: 0, y: "92%" },
  visible: {
    opacity: 1,
    y: "0%",
    transition: {
      duration: 1.05,
      delay: 0.14,
      ease: LUXURY_EASE,
    },
  },
};

export const heroPortraitReveal: Variants = {
  hidden: { opacity: 0, scale: 0.955, y: 42 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 1.15,
      delay: 0.24,
      ease: LUXURY_EASE,
    },
  },
};

export const heroActionCtaReveal: Variants = {
  hidden: { opacity: 0, scale: 0.88, y: 12 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 0.75,
      delay: 0.28,
      ease: LUXURY_EASE,
    },
  },
};

export const heroActionCopyReveal: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      delay: 0.4,
      ease: LUXURY_EASE,
    },
  },
};
