"use client";

import Image from "next/image";
import { motion } from "motion/react";
import HeroActionCircle from "./components/HeroActionCircle";
import HeroWordmark from "./components/HeroWordmark";
import { heroFadeUp, heroPortraitReveal } from "./animations/heroMotion";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative h-[600px] w-full overflow-hidden bg-[#FFA77F] sm:h-[520px] md:h-[620px] lg:h-[720px] xl:h-[780px]"
    >
      {/* Layer 2: Center-Right Transparent Model PNG */}
      <motion.div
        variants={heroPortraitReveal}
        initial="hidden"
        animate="visible"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex h-[60%] justify-center sm:h-[88%] lg:h-[90%]"
      >
        <div className="relative h-full w-full max-w-[960px] sm:translate-x-[3%] lg:translate-x-[4%]">
          <Image
            src="/images/hero/hero.png"
            alt="Man applying DERMÉA skincare"
            fill
            priority
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 85vw, 960px"
            className="object-contain object-bottom"
          />
        </div>
      </motion.div>

      {/* Upper-Left Three-Line Editorial Headline */}
      <motion.div
        variants={heroFadeUp}
        initial="hidden"
        animate="visible"
        custom={0.05}
        className="absolute top-[74px] left-0 z-30 pl-[26px] sm:top-[82px] sm:pl-[34px] lg:top-[102px] lg:pl-[52px]"
      >
        <h1 className="font-gambarino text-[28px] font-normal leading-[1.02] tracking-[-0.015em] text-[#4b1a05] sm:text-[34px] md:text-[42px] lg:text-[54px] xl:text-[62px]">
          Refined
          <br />
          Skincare for
          <br />
          Modern Men
        </h1>
      </motion.div>

      {/* Upper-Right Circular CTA & Compact Description */}
      <div className="absolute top-[74px] right-[18px] z-30 sm:top-[78px] sm:right-[34px] lg:top-[94px] lg:right-[7%] xl:right-[9%]">
        <HeroActionCircle />
      </div>

      {/* Layer 3 (Foreground): Oversized White DERMÉA Wordmark */}
      <HeroWordmark />
    </section>
  );
}
