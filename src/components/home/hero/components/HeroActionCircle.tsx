"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

export default function HeroActionCircle() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.65, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col items-start gap-4 lg:items-start"
    >
      <Link
        href="/#products"
        className="group relative inline-flex size-24 flex-col items-center justify-center rounded-full bg-[#672306] text-[#fdf2ea] shadow-[0_14px_34px_rgba(103,35,6,0.28)] transition-all duration-300 hover:scale-105 hover:bg-[#4e1a04] sm:size-28"
      >
        <ArrowUpRight className="mb-1 size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        <span className="text-[11px] font-medium tracking-wider">Shop Now</span>
      </Link>

      <p className="max-w-[230px] text-xs leading-relaxed text-[#4f220e]/85 sm:text-[13px]">
        Thoughtfully formulated skincare made for real skin, effortless daily
        rituals, and lasting confidence.
      </p>
    </motion.div>
  );
}
