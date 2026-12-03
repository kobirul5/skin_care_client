"use client";

import type { RefObject } from "react";
import { useReducedMotion, useScroll, useTransform } from "motion/react";

export function useCraftParallax(targetRef: RefObject<HTMLElement | null>) {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start end", "end start"],
  });

  const bgY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [-20, 20],
  );
  const headingY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [14, -14],
  );
  const copyY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [22, -16],
  );

  return {
    prefersReducedMotion: Boolean(prefersReducedMotion),
    bgY,
    headingY,
    copyY,
  };
}
