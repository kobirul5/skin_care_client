"use client";

import { motion } from "motion/react";
import CurvedWaveLine from "./components/CurvedWaveLine";
import FloatingPortrait from "./components/FloatingPortrait";
import { MANIFESTO_CARDS } from "./data/manifestoCards";

export default function About() {
  const [leftCard, centerCard, rightCard] = MANIFESTO_CARDS;

  return (
    <section id="about" className="relative overflow-hidden bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        {/* Upper Editorial Statement */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="text-center"
        >
          <h2 className="font-serif text-4xl font-normal uppercase leading-[1.02] tracking-tight text-[#4e1a04] sm:text-5xl lg:text-6xl">
            NO FILTER
            <br />
            NO GIMMICKS
          </h2>
        </motion.div>

        {/* Wave Connector + Floating Editorial Portraits */}
        <div className="relative my-10 flex items-center justify-center sm:my-14 sm:justify-between sm:px-6 lg:px-14">
          <CurvedWaveLine />

          <div className="sm:translate-y-12">
            <FloatingPortrait card={leftCard} variant="left" />
          </div>

          <FloatingPortrait card={centerCard} variant="center" />

          <div className="sm:-translate-y-12">
            <FloatingPortrait card={rightCard} variant="right" />
          </div>
        </div>

        {/* Lower Editorial Statement */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="text-center"
        >
          <p className="font-serif text-4xl font-normal uppercase leading-[1.02] tracking-tight text-[#4e1a04] sm:text-5xl lg:text-6xl">
            JUST REAL
            <br />
            SKIN CONFIDENCE
          </p>
        </motion.div>
      </div>
    </section>
  );
}
