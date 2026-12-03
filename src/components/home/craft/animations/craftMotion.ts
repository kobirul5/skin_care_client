import type { Variants } from "motion/react";

export const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const craftBackgroundReveal: Variants = {
  hidden: { opacity: 0.35, scale: 1.07 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 1.55,
      ease: LUXURY_EASE,
    },
  },
};

export const craftLineReveal: Variants = {
  hidden: { opacity: 0, y: "105%" },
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

export const craftDescriptionReveal: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 1.15,
      delay: 0.42,
      ease: LUXURY_EASE,
    },
  },
};

export const craftButtonReveal: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 1.1,
      delay: 0.56,
      ease: LUXURY_EASE,
    },
  },
};
