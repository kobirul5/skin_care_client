"use client";

import { motion, useReducedMotion } from "motion/react";
import { LUXURY_EASE } from "../animations/aboutMotion";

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
        pathLength={1}
        strokeDasharray="1"
        initial={
          prefersReducedMotion ? false : { strokeDashoffset: 1, opacity: 0.35 }
        }
        whileInView={{ strokeDashoffset: 0, opacity: 1 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 1.35, delay: 0.12, ease: LUXURY_EASE }}
      />
    </svg>
  );
}
