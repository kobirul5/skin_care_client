"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import type { ManifestoCard } from "../data/manifestoCards";

interface FloatingPortraitProps {
  card: ManifestoCard;
  variant: "left" | "center" | "right";
}

export default function FloatingPortrait({
  card,
  variant,
}: FloatingPortraitProps) {
  const prefersReducedMotion = useReducedMotion();

  if (variant === "center") {
    return (
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, rotate: 6 }}
        whileInView={{ opacity: 1, rotate: 6 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mx-auto w-44 sm:w-56 md:w-64 lg:w-72"
      >
        <motion.div
          animate={prefersReducedMotion ? undefined : { y: [0, -5, 0] }}
          transition={
            prefersReducedMotion
              ? undefined
              : { duration: 6, repeat: Infinity, ease: "easeInOut" }
          }
          className="relative aspect-[3/4] w-full overflow-hidden"
        >
          <Image
            src={card.src}
            alt={card.alt}
            fill
            sizes="(max-width: 640px) 176px, (max-width: 1024px) 256px, 288px"
            className="object-cover"
          />
        </motion.div>
      </motion.div>
    );
  }

  const isLeft = variant === "left";
  const angle = isLeft ? -11 : 14;
  const positionClasses = isLeft
    ? "left-[3%] bottom-[12%] sm:left-[9%] sm:bottom-[14%] md:left-[12%] lg:left-[14%]"
    : "right-[3%] top-[10%] sm:right-[9%] sm:top-[8%] md:right-[12%] lg:right-[14%]";

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, rotate: angle }}
      whileInView={{ opacity: 1, rotate: angle }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.65, delay: isLeft ? 0.1 : 0.18 }}
      className={`absolute z-10 w-14 sm:w-20 md:w-24 lg:w-28 ${positionClasses}`}
    >
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : { y: isLeft ? [0, 4, 0] : [0, -4, 0] }
        }
        transition={
          prefersReducedMotion
            ? undefined
            : {
                duration: isLeft ? 5.2 : 5.8,
                repeat: Infinity,
                ease: "easeInOut",
              }
        }
        className="relative aspect-[4/5] w-full overflow-hidden"
      >
        <Image
          src={card.src}
          alt={card.alt}
          fill
          sizes="(max-width: 640px) 56px, (max-width: 1024px) 96px, 112px"
          className="object-cover"
        />
      </motion.div>
    </motion.div>
  );
}
