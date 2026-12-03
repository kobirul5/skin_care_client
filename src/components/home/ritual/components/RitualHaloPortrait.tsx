"use client";

import Image from "next/image";
import { motion } from "motion/react";

export default function RitualHaloPortrait() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.94 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto flex items-center justify-center py-4"
    >
      {/* Warm Peach Halo Disc */}
      <div
        aria-hidden="true"
        className="absolute size-64 rounded-full bg-gradient-to-b from-[#f7bca0] via-[#fbd8c6] to-transparent blur-[2px] sm:size-80 lg:size-96"
      />

      {/* Serene Center Portrait */}
      <div className="relative z-10 size-60 overflow-hidden rounded-full border-4 border-white/70 shadow-[0_24px_60px_rgba(103,35,6,0.14)] sm:size-72 lg:size-80">
        <Image
          src="/images/ritual/center-model.jpg"
          alt="Calm, healthy skin achieved with DERMÉA daily ritual"
          fill
          sizes="(max-width: 768px) 288px, 320px"
          className="object-cover"
        />
      </div>
    </motion.div>
  );
}
