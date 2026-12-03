"use client";

import { motion, useReducedMotion } from "motion/react";

export default function SunburstEmblem() {
  const prefersReducedMotion = useReducedMotion();
  const rays = Array.from({ length: 24 }, (_, index) => index * 15);

  return (
    <motion.svg
      aria-hidden="true"
      viewBox="0 0 100 100"
      className="size-16 text-[#fdf2ea] sm:size-20"
      animate={prefersReducedMotion ? undefined : { rotate: 360 }}
      transition={
        prefersReducedMotion
          ? undefined
          : { duration: 45, repeat: Infinity, ease: "linear" }
      }
    >
      <circle cx="50" cy="50" r="6" fill="currentColor" />
      {rays.map((angle, index) => (
        <line
          key={angle}
          x1="50"
          y1={index % 2 === 0 ? "8" : "18"}
          x2="50"
          y2="37"
          stroke="currentColor"
          strokeWidth={index % 2 === 0 ? "1.6" : "1.1"}
          strokeLinecap="round"
          transform={`rotate(${angle} 50 50)`}
        />
      ))}
    </motion.svg>
  );
}
