"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import {
  heroActionCopyReveal,
  heroActionCtaReveal,
  LUXURY_EASE,
} from "../animations/heroMotion";

export default function HeroActionCircle() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="flex flex-col items-end sm:items-start">
      <motion.div
        variants={heroActionCtaReveal}
        initial={prefersReducedMotion ? false : "hidden"}
        animate="visible"
        whileHover={prefersReducedMotion ? undefined : { scale: 1.05 }}
        whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
        transition={{ duration: 0.28, ease: LUXURY_EASE }}
      >
        <Link
          href="/coming-soon"
          className="group inline-flex size-[70px] flex-col items-center justify-center rounded-full bg-[#5c1f06] text-white transition-colors duration-300 hover:bg-[#471604] sm:size-[76px] lg:size-[120px]"
        >
          <ArrowUpRight className="mb-1 size-3.5 transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 sm:size-4" />
          <span className="text-[10px] font-medium tracking-wide sm:text-[11px]">
            Shop Now
          </span>
        </Link>
      </motion.div>

      <motion.p
        variants={heroActionCopyReveal}
        initial={prefersReducedMotion ? false : "hidden"}
        animate="visible"
        className="mt-3 max-w-[132px] text-right font-sans text-[10px] leading-[1.38] text-[#4b1a05] sm:mt-4 sm:max-w-[168px] sm:text-left sm:text-[11px] lg:max-w-[256px] lg:text-[12px]"
      >
        Thoughtfully formulated skincare made for real skin, effortless daily
        rituals, and lasting confidence.
      </motion.p>
    </div>
  );
}
