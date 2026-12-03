"use client";

import Image from "next/image";
import { motion } from "motion/react";
import SunburstEmblem from "./components/SunburstEmblem";

export default function Confidence() {
  return (
    <section
      id="confidence"
      className="relative overflow-hidden bg-[#672306] text-white"
    >
      <div className="relative grid grid-cols-1 lg:grid-cols-3">
        {/* Left Portrait */}
        <div className="relative min-h-[360px] sm:min-h-[460px] lg:min-h-[540px]">
          <Image
            src="/images/confidence/left-model.jpg"
            alt="Man with hydrating skincare cream on cheeks"
            fill
            sizes="(max-width: 1024px) 100vw, 33vw"
            className="object-cover object-top"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-black/35 via-black/15 to-transparent"
          />
        </div>

        {/* Center Espresso Editorial Panel */}
        <div className="relative flex min-h-[340px] flex-col items-center justify-between bg-[#672306] px-6 py-12 text-center sm:min-h-[420px] lg:min-h-[540px] lg:px-8 lg:py-16">
          <div className="hidden lg:block lg:h-16" />

          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="my-auto"
          >
            <SunburstEmblem />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-xs text-xs leading-relaxed text-[#fdf2ea]/85"
          >
            True skin confidence starts with honest daily care—balanced
            hydration, zero clutter, and formulas that work with your skin.
          </motion.p>
        </div>

        {/* Right Portrait */}
        <div className="relative min-h-[360px] sm:min-h-[460px] lg:min-h-[540px]">
          <Image
            src="/images/confidence/right-model.jpg"
            alt="Smiling man enjoying healthy glowing skin"
            fill
            sizes="(max-width: 1024px) 100vw, 33vw"
            className="object-cover object-top"
          />
        </div>

        {/* Overlapping Architectural Serif Headline */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute top-10 left-6 z-20 max-w-md sm:top-14 sm:left-10 lg:top-16 lg:left-[18%]"
        >
          <h2 className="font-serif text-3xl font-normal uppercase leading-[1.04] tracking-wide text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.45)] sm:text-4xl lg:text-[2.65rem]">
            CONFIDENCE STARTS
            <br />
            WITH SKIN
          </h2>
        </motion.div>
      </div>
    </section>
  );
}
