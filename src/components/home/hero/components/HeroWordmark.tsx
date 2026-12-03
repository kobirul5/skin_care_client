"use client";

import Image from "next/image";
import { motion } from "motion/react";

export default function HeroWordmark() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.85, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      className="pointer-events-none relative z-20 -mt-10 w-full select-none px-2 sm:-mt-16 sm:px-4 md:-mt-24 lg:-mt-32"
    >
      <Image
        src="/images/hero/Derméa.png"
        alt="DERMÉA"
        width={1383}
        height={364}
        priority
        className="mx-auto h-auto w-full max-w-[1440px] object-contain drop-shadow-[0_6px_28px_rgba(103,35,6,0.12)]"
      />
    </motion.div>
  );
}
