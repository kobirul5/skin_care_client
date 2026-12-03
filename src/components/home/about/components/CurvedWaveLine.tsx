"use client";

import { motion } from "motion/react";

export default function CurvedWaveLine() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 260"
      fill="none"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-x-0 top-1/2 h-44 w-full -translate-y-1/2 sm:h-56 lg:h-64"
    >
      <motion.path
        d="M-40 128 C 220 225, 420 215, 720 130 C 1020 45, 1220 42, 1480 142"
        stroke="#e89b79"
        strokeWidth="1.6"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0.35 }}
        whileInView={{ pathLength: 1, opacity: 0.85 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}
