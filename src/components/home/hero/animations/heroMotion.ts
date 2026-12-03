import type { Variants } from "motion/react";

export const heroFadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      delay,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

export const heroPortraitReveal: Variants = {
  hidden: { opacity: 0, scale: 0.97, y: 24 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 0.85,
      delay: 0.12,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};
