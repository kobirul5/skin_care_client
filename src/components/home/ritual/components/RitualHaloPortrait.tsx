"use client";

import Image from "next/image";
import { motion } from "motion/react";

export default function RitualHaloPortrait() {
  return (
    <div className="relative mx-auto flex w-full max-w-[440px] items-end justify-center pt-6 sm:pt-10">
      {/* Soft Peach Circular Disc Behind Model */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[-18%] left-1/2 size-[270px] -translate-x-1/2 rounded-full bg-gradient-to-b from-[#f8bfa3] via-[#fbd4bf] to-[#fdeee4] sm:bottom-[-16%] sm:size-[360px] lg:size-[420px]"
      />

      {/* Transparent Center Model Flush at Bottom */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-[250px] sm:w-[340px] lg:w-[395px]"
      >
        <div className="relative aspect-square w-full">
          <Image
            src="/images/ritual/center-model.png"
            alt="Calm, healthy skin achieved with DERMÉA daily care"
            fill
            sizes="(max-width: 640px) 250px, (max-width: 1024px) 340px, 395px"
            className="object-contain object-bottom"
          />
        </div>
      </motion.div>
    </div>
  );
}
