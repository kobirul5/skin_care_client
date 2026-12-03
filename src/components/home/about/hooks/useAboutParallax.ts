"use client";

import type { RefObject } from "react";
import { useReducedMotion, useScroll, useTransform } from "motion/react";

export function useAboutParallax(targetRef: RefObject<HTMLElement | null>) {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start end", "end start"],
  });

  const topTextY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [14, -14],
  );
  const bottomTextY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [18, -10],
  );
  const centerY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [26, -24],
  );
  const leftY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [36, -16],
  );
  const rightY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [16, -32],
  );

  return {
    prefersReducedMotion: Boolean(prefersReducedMotion),
    topTextY,
    bottomTextY,
    centerY,
    leftY,
    rightY,
  };
}
