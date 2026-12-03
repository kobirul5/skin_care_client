import type { Variants } from "motion/react";

export const LUXURY_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const aboutTopLineReveal: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.85,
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
      duration: 0.9,
      delay,
      ease: LUXURY_EASE,
    },
  }),
};

export const aboutCenterPortraitReveal: Variants = {
  hidden: { opacity: 0, y: 34, scale: 0.94, rotate: 6 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    rotate: 6,
    transition: {
      duration: 0.95,
      delay: 0.14,
      ease: LUXURY_EASE,
    },
  },
};

export const aboutLeftPortraitReveal: Variants = {
  hidden: { opacity: 0, x: -34, scale: 0.94, rotate: -11 },
  visible: {
    opacity: 1,
    x: 0,
    scale: 1,
    rotate: -11,
    transition: {
      duration: 0.85,
      delay: 0.24,
      ease: LUXURY_EASE,
    },
  },
};

export const aboutRightPortraitReveal: Variants = {
  hidden: { opacity: 0, x: 34, scale: 0.94, rotate: 14 },
  visible: {
    opacity: 1,
    x: 0,
    scale: 1,
    rotate: 14,
    transition: {
      duration: 0.85,
      delay: 0.34,
      ease: LUXURY_EASE,
    },
  },
};
