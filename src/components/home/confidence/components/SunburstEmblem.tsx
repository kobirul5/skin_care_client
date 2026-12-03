"use client";

import { motion } from "motion/react";

export default function SunburstEmblem() {
  const rays = Array.from({ length: 16 }, (_, index) => index * 22.5);

  return (
    <motion.svg
      aria-hidden="true"
      viewBox="0 0 100 100"
      className="size-20 text-[#f5ae8b] sm:size-24"
      animate={{ rotate: 360 }}
      transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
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
          strokeWidth={index % 2 === 0 ? "2" : "1.2"}
          strokeLinecap="round"
          transform={`rotate(${angle} 50 50)`}
        />
      ))}
    </motion.svg>
  );
}
