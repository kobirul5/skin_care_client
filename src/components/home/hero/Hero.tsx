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
      className="relative h-[600px] w-full max-w-full overflow-hidden bg-[#FFA77F] sm:h-[540px] md:h-[640px] lg:h-[760px] xl:h-[780px] 2xl:h-[800px]"
    >
      {/* Main Container Aligned With Site Width */}
      <div className="relative mx-auto h-full w-full max-w-7xl px-4 sm:px-8 lg:px-10">
        {/* Layer 2: Center-Right Transparent Model PNG */}
        <motion.div
          variants={heroPortraitReveal}
          initial="hidden"
          animate="visible"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex h-[60%] justify-center sm:h-[88%] lg:h-[94%] xl:h-[96%]"
        >
          <div className="relative h-full w-full max-w-[902px] lg:max-w-[1060px] xl:max-w-[1380px]">
            <Image
              src="/images/hero/hero.png"
              alt="Man applying DERMÉA skincare"
              fill
              priority
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 85vw, 1180px"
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
          className="absolute top-[76px] left-4 z-30 sm:top-[84px] sm:left-8 lg:top-[150px] lg:left-10"
        >
          <h1 className="font-gambarino text-[28px] font-normal leading-[1.02] tracking-[-0.015em] text-[#4b1a05] sm:text-[34px] md:text-[42px] lg:text-[52px] xl:text-[58px]  ">
            Refined
            <br />
            Skincare for
            <br />
            Modern Men
          </h1>
        </motion.div>

        {/* Upper-Right Circular CTA & Compact Description */}
        <div className="absolute top-[76px] right-4 z-30 sm:top-[80px] sm:right-8 lg:top-[150px] lg:right-28 ">
          <HeroActionCircle />
        </div>

        {/* Layer 3 (Foreground): Oversized White DERMÉA Wordmark */}
        <HeroWordmark />
      </div>
    </section>
  );
}
