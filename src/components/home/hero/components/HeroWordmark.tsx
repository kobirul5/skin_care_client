"use client";

import Image from "next/image";
import { motion } from "motion/react";

export default function HeroWordmark() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.75, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 z-20 translate-y-[7%] select-none px-2 sm:px-4"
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
  );
}
