"use client";

import { motion, useReducedMotion } from "motion/react";

export default function CurvedWaveLine() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 260"
      fill="none"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-x-0 top-1/2 z-0 h-44 w-full -translate-y-1/2 sm:h-60 lg:h-72"
    >
      <motion.path
        d="M0 148 C 160 228, 420 225, 720 128 C 980 44, 1240 24, 1440 132"
        stroke="#ffa77f"
        strokeWidth="2"
        strokeLinecap="round"
        initial={prefersReducedMotion ? false : { pathLength: 0, opacity: 0.4 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}
