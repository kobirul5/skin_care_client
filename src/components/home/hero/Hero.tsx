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
      className="relative overflow-hidden bg-gradient-to-b from-[#f5ae8b] via-[#f4a57e] to-[#f8c1a3] pt-24 sm:pt-28"
    >
      {/* Subtle warm ambient radial light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-12 left-1/2 h-[420px] w-[520px] -translate-x-1/2 rounded-full bg-[#ffd7bf]/55 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-6">
          {/* Left Editorial Display Title */}
          <motion.div
            variants={heroFadeUp}
            initial="hidden"
            animate="visible"
            custom={0.05}
            className="lg:col-span-4 lg:self-start lg:pt-8"
          >
            <h1 className="font-serif text-4xl font-normal leading-[1.04] tracking-tight text-[#5b2108] sm:text-5xl lg:text-[3.35rem]">
              Refined
              <br />
              Skincare for
              <br />
              Modern Men
            </h1>
          </motion.div>

          {/* Center Editorial Portrait */}
          <motion.div
            variants={heroPortraitReveal}
            initial="hidden"
            animate="visible"
            className="relative mx-auto w-full max-w-[360px] sm:max-w-[420px] lg:col-span-5 lg:max-w-none"
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-t-[2.25rem]">
              <Image
                src="/images/hero/hero-model.jpg"
                alt="Man applying DERMÉA skincare cream"
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 42vw"
                className="object-cover object-top"
              />
              {/* Soft gradient blend at bottom edge */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#f6b898]/85 via-[#f6b898]/25 to-transparent"
              />
            </div>
          </motion.div>

          {/* Right Circular CTA & Micro-copy */}
          <div className="pb-6 lg:col-span-3 lg:self-start lg:pt-6 lg:pl-4">
            <HeroActionCircle />
          </div>
        </div>
      </div>

      {/* Edge-to-Edge Signature Serif Wordmark */}
      <HeroWordmark />
    </section>
  );
}
