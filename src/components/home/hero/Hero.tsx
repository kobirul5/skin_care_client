"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import HeroActionCircle from "./components/HeroActionCircle";
import HeroWordmark from "./components/HeroWordmark";
import { heroLineReveal, heroPortraitReveal } from "./animations/heroMotion";
import { useHeroParallax } from "./hooks/useHeroParallax";

const HEADLINE_LINES = ["Refined", "Skincare for", "Modern Men"];

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const { prefersReducedMotion, modelY, wordmarkY, contentY } =
    useHeroParallax(sectionRef);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative h-[600px] w-full max-w-full overflow-hidden bg-[#FFA77F] sm:h-[540px] md:h-[640px] lg:h-[760px] xl:h-[780px] 2xl:h-[800px]"
    >
      {/* Main Container Aligned With Site Width */}
      <div className="relative mx-auto h-full w-full max-w-7xl px-4 sm:px-8 lg:px-10">
        {/* Layer 2: Center-Right Transparent Model PNG (Cinematic Reveal + Depth Parallax) */}
        <motion.div
          style={{ y: modelY }}
          className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex h-[60%] justify-center will-change-transform sm:h-[88%] lg:h-[94%] xl:h-[96%]"
        >
          <motion.div
            variants={heroPortraitReveal}
            initial={prefersReducedMotion ? false : "hidden"}
            animate="visible"
            style={{ transformOrigin: "bottom center" }}
            className="relative h-full w-full max-w-[902px] will-change-transform lg:max-w-[1060px] xl:max-w-[1380px]"
          >
            <Image
              src="/images/hero/hero.png"
              alt="Man applying DERMÉA skincare"
              fill
              priority
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 85vw, 1180px"
              className="object-contain object-bottom"
            />
          </motion.div>
        </motion.div>

        {/* Upper-Left Three-Line Editorial Headline */}
        <motion.div
          style={{ y: contentY }}
          className="absolute top-[76px] left-4 z-30 will-change-transform sm:top-[84px] sm:left-8 lg:top-[150px] lg:left-10"
        >
          <h1 className="font-gambarino text-[28px] font-normal leading-[1.02] tracking-[-0.015em] text-[#4b1a05] sm:text-[34px] md:text-[42px] lg:text-[52px] xl:text-[58px]">
            {HEADLINE_LINES.map((line, index) => (
              <span
                key={line}
                className="-mb-[0.06em] block overflow-hidden pb-[0.06em]"
              >
                <motion.span
                  variants={heroLineReveal}
                  initial={prefersReducedMotion ? false : "hidden"}
                  animate="visible"
                  custom={0.06 + index * 0.08}
                  className="block will-change-transform"
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>
        </motion.div>

        {/* Upper-Right Circular CTA & Compact Description */}
        <motion.div
          style={{ y: contentY }}
          className="absolute top-[76px] right-4 z-30 will-change-transform sm:top-[80px] sm:right-8 lg:top-[150px] lg:right-28"
        >
          <HeroActionCircle />
        </motion.div>

        {/* Layer 3 (Foreground): Oversized White DERMÉA Wordmark */}
        <HeroWordmark
          parallaxY={wordmarkY}
          prefersReducedMotion={prefersReducedMotion}
        />
      </div>
    </section>
  );
}
