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
      className="relative overflow-hidden bg-gradient-to-b from-[#ffb18c] via-[#f9ab85] to-[#f8be9f] pt-24 sm:pt-28"
    >
      {/* Subtle warm ambient radial light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 left-1/2 h-[420px] w-[540px] -translate-x-1/2 rounded-full bg-[#ffd9c3]/50 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12 lg:gap-4">
          {/* Left Editorial Display Title */}
          <motion.div
            variants={heroFadeUp}
            initial="hidden"
            animate="visible"
            custom={0.05}
            className="lg:col-span-3 lg:self-start lg:pt-8"
          >
            <h1 className="font-serif text-4xl font-normal leading-[1.04] tracking-tight text-[#5b2108] sm:text-5xl lg:text-[3.35rem]">
              Refined
              <br />
              Skincare for
              <br />
              Modern Men
            </h1>
          </motion.div>

          {/* Center Transparent Cutout Portrait */}
          <motion.div
            variants={heroPortraitReveal}
            initial="hidden"
            animate="visible"
            className="relative mx-auto w-full max-w-[440px] sm:max-w-[540px] lg:col-span-6 lg:max-w-none"
          >
            <div className="relative aspect-[902/710] w-full">
              <Image
                src="/images/hero/hero.png"
                alt="Man applying DERMÉA skincare"
                fill
                priority
                sizes="(max-width: 1024px) 92vw, 48vw"
                className="object-contain object-bottom"
              />
            </div>
          </motion.div>

          {/* Right Circular CTA & Micro-copy */}
          <div className="relative z-20 pb-8 lg:col-span-3 lg:self-start lg:pt-6 lg:pl-4">
            <HeroActionCircle />
          </div>
        </div>
      </div>

      {/* Edge-to-Edge Signature DERMÉA Wordmark PNG */}
      <HeroWordmark />
    </section>
  );
}
