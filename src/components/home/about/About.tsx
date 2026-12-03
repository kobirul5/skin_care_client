"use client";

import { motion, useReducedMotion } from "motion/react";
import CurvedWaveLine from "./components/CurvedWaveLine";
import FloatingPortrait from "./components/FloatingPortrait";
import { MANIFESTO_CARDS } from "./data/manifestoCards";

export default function About() {
  const prefersReducedMotion = useReducedMotion();
  const [leftCard, centerCard, rightCard] = MANIFESTO_CARDS;

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-white py-16 sm:py-24 lg:py-28"
    >
      {/* Curved Peach Line Spanning Section Width Behind Portraits */}
      <CurvedWaveLine />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-8">
        {/* Top Centered Serif Typography */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-20 -mb-2 text-center sm:-mb-3"
        >
          <h2 className="font-gambarino text-[28px] font-normal uppercase leading-[0.96] tracking-tight text-[#5c1f06] sm:text-[38px] md:text-[46px] lg:text-[52px]">
            NO FILTER
            <br />
            NO GIMMICKS
          </h2>
        </motion.div>

        {/* Floating Portrait Composition */}
        <div className="relative flex items-center justify-center py-2 sm:py-4">
          <FloatingPortrait card={leftCard} variant="left" />
          <FloatingPortrait card={centerCard} variant="center" />
          <FloatingPortrait card={rightCard} variant="right" />
        </div>

        {/* Bottom Centered Serif Typography */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-20 -mt-2 text-center sm:-mt-3"
        >
          <p className="font-gambarino text-[28px] font-normal uppercase leading-[0.96] tracking-tight text-[#5c1f06] sm:text-[38px] md:text-[46px] lg:text-[52px]">
            JUST REAL
            <br />
            SKIN CONFIDENCE
          </p>
        </motion.div>
      </div>
    </section>
  );
}
