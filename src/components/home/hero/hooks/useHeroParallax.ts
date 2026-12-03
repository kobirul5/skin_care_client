"use client";

import type { RefObject } from "react";
import { useReducedMotion, useScroll, useTransform } from "motion/react";

export function useHeroParallax(targetRef: RefObject<HTMLElement | null>) {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end start"],
  });

  const modelY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [0, 44],
  );
  const wordmarkY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [0, 14],
  );
  const contentY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [0, -18],
  );

  return {
    prefersReducedMotion: Boolean(prefersReducedMotion),
    modelY,
    wordmarkY,
    contentY,
  };
}
