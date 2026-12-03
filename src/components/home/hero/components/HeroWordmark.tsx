"use client";

import { motion } from "motion/react";

export default function HeroWordmark() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.85, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      aria-hidden="true"
      className="pointer-events-none relative z-20 -mt-12 w-full select-none overflow-hidden text-center sm:-mt-20 md:-mt-28 lg:-mt-36"
    >
      <span className="block font-serif text-[21.5vw] font-normal uppercase leading-[0.8] tracking-[-0.03em] text-white/95 drop-shadow-[0_6px_28px_rgba(103,35,6,0.12)] sm:text-[18.5vw] lg:text-[17vw]">
        DERMÉA
      </span>
    </motion.div>
  );
}
