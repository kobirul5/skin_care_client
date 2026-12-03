"use client";

import Image from "next/image";
import { motion, type MotionValue } from "motion/react";
import { heroWordmarkMaskReveal } from "../animations/heroMotion";

interface HeroWordmarkProps {
  parallaxY?: MotionValue<number>;
  prefersReducedMotion?: boolean;
}

export default function HeroWordmark({
  parallaxY,
  prefersReducedMotion = false,
}: HeroWordmarkProps) {
  return (
    <motion.div
      style={parallaxY ? { y: parallaxY } : undefined}
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 z-20 select-none overflow-hidden px-4 will-change-transform sm:px-8 lg:px-10"
    >
      <motion.div
        variants={heroWordmarkMaskReveal}
        initial={prefersReducedMotion ? false : "hidden"}
        animate="visible"
        className="will-change-transform"
      >
        <Image
          src="/images/hero/Derméa.png"
          alt="DERMÉA"
          width={1383}
          height={364}
          priority
          className="mx-auto h-auto w-full object-contain"
        />
      </motion.div>
    </motion.div>
  );
}
