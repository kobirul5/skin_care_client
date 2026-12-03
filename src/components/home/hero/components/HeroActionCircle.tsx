"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

export default function HeroActionCircle() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col items-end sm:items-start"
    >
      <Link
        href="/coming-soon"
        className="group inline-flex size-[70px] flex-col items-center justify-center rounded-full bg-[#5c1f06] text-white transition-transform duration-300 hover:scale-105 hover:bg-[#471604] sm:size-[76px] lg:size-[120px]"
      >
        <ArrowUpRight className="mb-1 size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 sm:size-4" />
        <span className="text-[10px] font-medium tracking-wide sm:text-[11px]">
          Shop Now
        </span>
      </Link>

      <p className="mt-3 max-w-[132px] text-right font-sans text-[10px] leading-[1.38] text-[#4b1a05] sm:mt-4 sm:max-w-[168px] sm:text-left sm:text-[11px] lg:max-w-[256px] lg:text-[12px]">
        Thoughtfully formulated skincare made for real skin, effortless daily
        rituals, and lasting confidence.
      </p>
    </motion.div>
  );
}
