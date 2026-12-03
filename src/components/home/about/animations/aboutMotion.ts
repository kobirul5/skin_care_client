import type { Variants } from "motion/react";

export const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const aboutTopLineReveal: Variants = {
  hidden: { opacity: 0, y: 22 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 1.25,
      delay,
      ease: LUXURY_EASE,
    },
  }),
};

export const aboutBottomMaskReveal: Variants = {
  hidden: { opacity: 0, y: "105%" },
  visible: (delay = 0) => ({
    opacity: 1,
    y: "0%",
    transition: {
      duration: 1.35,
      delay,
      ease: LUXURY_EASE,
    },
  }),
};

export const aboutCenterPortraitReveal: Variants = {
  hidden: { opacity: 0, y: 36, scale: 0.94, rotate: 6 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    rotate: 6,
    transition: {
      duration: 1.45,
      delay: 0.22,
      ease: LUXURY_EASE,
    },
  },
};

export const aboutLeftPortraitReveal: Variants = {
  hidden: { opacity: 0, x: -36, scale: 0.94, rotate: -11 },
  visible: {
    opacity: 1,
    x: 0,
    scale: 1,
    rotate: -11,
    transition: {
      duration: 1.3,
      delay: 0.38,
      ease: LUXURY_EASE,
    },
  },
};

export const aboutRightPortraitReveal: Variants = {
  hidden: { opacity: 0, x: 36, scale: 0.94, rotate: 14 },
  visible: {
    opacity: 1,
    x: 0,
    scale: 1,
    rotate: 14,
    transition: {
      duration: 1.3,
      delay: 0.52,
      ease: LUXURY_EASE,
    },
  },
};
