"use client";

import Image from "next/image";
import { motion } from "motion/react";
import type { RitualPillar } from "../data/ritualPillars";

interface RitualVignetteProps {
  pillar: RitualPillar;
  isActive: boolean;
  onSelect: (id: string) => void;
}

export default function RitualVignette({
  pillar,
  isActive,
  onSelect,
}: RitualVignetteProps) {
  return (
    <motion.button
      type="button"
      onMouseEnter={() => onSelect(pillar.id)}
      onClick={() => onSelect(pillar.id)}
      whileHover={{ scale: 1.07 }}
      whileTap={{ scale: 0.98 }}
      aria-label={`${pillar.step} ${pillar.title}`}
      className={`group relative flex flex-col items-center gap-2 text-left transition-all lg:absolute ${pillar.positionClass}`}
    >
      <div
        className={`relative size-20 overflow-hidden border-2 bg-white shadow-[0_12px_30px_rgba(103,35,6,0.12)] transition-all duration-300 sm:size-24 ${pillar.shapeClass} ${
          isActive
            ? "border-[#672306] ring-4 ring-[#f5ae8b]/45"
            : "border-white/90 hover:border-[#c87249]"
        }`}
      >
        <Image
          src={pillar.image}
          alt={pillar.alt}
          fill
          sizes="96px"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <span
        className={`rounded-full px-2.5 py-0.5 text-[10px] font-medium tracking-wide transition-colors ${
          isActive
            ? "bg-[#672306] text-[#fdf2ea]"
            : "bg-white/85 text-[#5b2108]"
        }`}
      >
        {pillar.step} · {pillar.title}
      </span>
    </motion.button>
  );
}
