"use client";

import Image from "next/image";
import { motion } from "motion/react";
import type { RitualFloatingAsset } from "../data/ritualPillars";

interface RitualVignetteProps {
  asset: RitualFloatingAsset;
  index: number;
}

export default function RitualVignette({ asset, index }: RitualVignetteProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{
        duration: 0.6,
        delay: 0.08 * index,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`pointer-events-none absolute z-20 ${asset.positionClass}`}
    >
      <div
        className={`relative ${asset.wrapperClass}`}
        style={
          asset.isScalloped
            ? {
                clipPath:
                  "polygon(50% 0%, 60% 6%, 71% 2%, 77% 12%, 89% 11%, 91% 23%, 100% 29%, 96% 40%, 100% 51%, 93% 61%, 96% 72%, 86% 79%, 84% 91%, 72% 91%, 65% 100%, 54% 95%, 43% 100%, 35% 91%, 23% 93%, 19% 81%, 8% 77%, 10% 65%, 1% 56%, 7% 45%, 2% 33%, 12% 26%, 13% 14%, 25% 13%, 31% 3%, 41% 8%)",
              }
            : undefined
        }
      >
        <Image
          src={asset.image}
          alt={asset.alt}
          fill
          sizes="(max-width: 640px) 72px, 112px"
          className="object-cover"
        />
      </div>
    </motion.div>
  );
}
