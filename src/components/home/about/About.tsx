"use client";

import { useRef } from "react";
import { motion } from "motion/react";
import CurvedWaveLine from "./components/CurvedWaveLine";
import FloatingPortrait from "./components/FloatingPortrait";
import { MANIFESTO_CARDS } from "./data/manifestoCards";
import {
  aboutBottomMaskReveal,
  aboutTopLineReveal,
} from "./animations/aboutMotion";
import { useAboutParallax } from "./hooks/useAboutParallax";

const TOP_LINES = ["NO FILTER", "NO GIMMICKS"];
const BOTTOM_LINES = ["JUST REAL", "SKIN CONFIDENCE"];

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const {
    prefersReducedMotion,
    topTextY,
    bottomTextY,
    centerY,
    leftY,
    rightY,
  } = useAboutParallax(sectionRef);
  const [leftCard, centerCard, rightCard] = MANIFESTO_CARDS;

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative overflow-hidden bg-white py-16 sm:py-24 lg:py-28"
    >
      {/* Curved Peach Line Spanning Section Width Behind Portraits */}
      <CurvedWaveLine />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-8">
        {/* Top Centered Serif Typography */}
        <motion.div
          style={{ y: topTextY }}
          className="relative z-20 -mb-2 text-center will-change-transform sm:-mb-3"
        >
          <h2 className="font-gambarino text-[28px] font-normal uppercase leading-[0.96] tracking-tight text-[#5c1f06] sm:text-[38px] md:text-[46px] lg:text-[52px]">
            {TOP_LINES.map((line, index) => (
              <motion.span
                key={line}
                variants={aboutTopLineReveal}
                initial={prefersReducedMotion ? false : "hidden"}
                whileInView="visible"
                viewport={{ once: true, amount: 0.4 }}
                custom={0.08 + index * 0.14}
                className="block will-change-transform"
              >
                {line}
              </motion.span>
            ))}
          </h2>
        </motion.div>

        {/* Floating Portrait Composition */}
        <div className="relative flex items-center justify-center py-2 sm:py-4">
          <FloatingPortrait
            card={leftCard}
            variant="left"
            parallaxY={leftY}
            prefersReducedMotion={prefersReducedMotion}
          />
          <FloatingPortrait
            card={centerCard}
            variant="center"
            parallaxY={centerY}
            prefersReducedMotion={prefersReducedMotion}
          />
          <FloatingPortrait
            card={rightCard}
            variant="right"
            parallaxY={rightY}
            prefersReducedMotion={prefersReducedMotion}
          />
        </div>

        {/* Bottom Centered Serif Typography (Masked Reveal) */}
        <motion.div
          style={{ y: bottomTextY }}
          className="relative z-20 -mt-2 text-center will-change-transform sm:-mt-3"
        >
          <p className="font-gambarino text-[28px] font-normal uppercase leading-[0.96] tracking-tight text-[#5c1f06] sm:text-[38px] md:text-[46px] lg:text-[52px]">
            {BOTTOM_LINES.map((line, index) => (
              <span
                key={line}
                className="-mb-[0.06em] block overflow-hidden pb-[0.06em]"
              >
                <motion.span
                  variants={aboutBottomMaskReveal}
                  initial={prefersReducedMotion ? false : "hidden"}
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.4 }}
                  custom={0.38 + index * 0.14}
                  className="block will-change-transform"
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
