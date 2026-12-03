"use client";

import Image from "next/image";
import { motion } from "motion/react";
import type { ManifestoCard } from "../data/manifestoCards";

interface FloatingPortraitProps {
  card: ManifestoCard;
  variant: "left" | "center" | "right";
}

export default function FloatingPortrait({
  card,
  variant,
}: FloatingPortraitProps) {
  if (variant === "center") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 26, rotate: -6 }}
        whileInView={{ opacity: 1, y: 0, rotate: -3.5 }}
        whileHover={{ rotate: 0, scale: 1.02 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mx-auto w-56 overflow-hidden rounded-xl bg-[#5a1e1e] shadow-[0_24px_60px_rgba(78,26,4,0.22)] sm:w-64 lg:w-72"
      >
        <div className="relative aspect-[3/4] w-full">
          <Image
            src={card.src}
            alt={card.alt}
            fill
            sizes="(max-width: 768px) 240px, 288px"
            className="object-cover"
          />
        </div>
      </motion.div>
    );
  }

  const tilt = variant === "left" ? -7 : 7;
  const delay = variant === "left" ? 0.12 : 0.2;

  return (
    <motion.div
      initial={{ opacity: 0, y: 18, rotate: tilt * 1.4 }}
      whileInView={{ opacity: 1, y: 0, rotate: tilt }}
      whileHover={{ rotate: 0, scale: 1.07 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-10 hidden w-24 overflow-hidden rounded-lg border-4 border-white bg-white shadow-[0_14px_34px_rgba(43,24,16,0.14)] sm:block md:w-28 lg:w-32"
    >
      <div className="relative aspect-square w-full">
        <Image
          src={card.src}
          alt={card.alt}
          fill
          sizes="128px"
          className="object-cover"
        />
      </div>
    </motion.div>
  );
}
