import type { Variants } from "motion/react";

export const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const heroLineReveal: Variants = {
  hidden: { opacity: 0, y: "100%" },
  visible: (delay = 0) => ({
    opacity: 1,
    y: "0%",
    transition: {
      duration: 1.25,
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
      duration: 1.45,
      delay: 0.22,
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
      duration: 1.55,
      delay: 0.34,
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
      duration: 1.15,
      delay: 0.42,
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
      duration: 1.1,
      delay: 0.58,
      ease: LUXURY_EASE,
    },
  },
};
