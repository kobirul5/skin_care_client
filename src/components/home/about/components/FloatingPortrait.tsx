"use client";

import Image from "next/image";
import { motion, type MotionValue } from "motion/react";
import type { ManifestoCard } from "../data/manifestoCards";
import {
  aboutCenterPortraitReveal,
  aboutLeftPortraitReveal,
  aboutRightPortraitReveal,
} from "../animations/aboutMotion";

interface FloatingPortraitProps {
  card: ManifestoCard;
  variant: "left" | "center" | "right";
  parallaxY?: MotionValue<number>;
  prefersReducedMotion?: boolean;
}

export default function FloatingPortrait({
  card,
  variant,
  parallaxY,
  prefersReducedMotion = false,
}: FloatingPortraitProps) {
  if (variant === "center") {
    return (
      <motion.div
        style={parallaxY ? { y: parallaxY } : undefined}
        className="relative z-10 mx-auto w-44 will-change-transform sm:w-56 md:w-64 lg:w-72"
      >
        <motion.div
          variants={aboutCenterPortraitReveal}
          initial={prefersReducedMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          className="will-change-transform"
        >
          <motion.div
            animate={prefersReducedMotion ? undefined : { y: [0, -4, 0] }}
            transition={
              prefersReducedMotion
                ? undefined
                : { duration: 6.4, repeat: Infinity, ease: "easeInOut" }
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
      </motion.div>
    );
  }

  const isLeft = variant === "left";
  const positionClasses = isLeft
    ? "left-[3%] bottom-[12%] sm:left-[9%] sm:bottom-[14%] md:left-[12%] lg:left-[14%]"
    : "right-[3%] top-[10%] sm:right-[9%] sm:top-[8%] md:right-[12%] lg:right-[14%]";

  return (
    <motion.div
      style={parallaxY ? { y: parallaxY } : undefined}
      className={`absolute z-10 w-14 will-change-transform sm:w-20 md:w-24 lg:w-28 ${positionClasses}`}
    >
      <motion.div
        variants={isLeft ? aboutLeftPortraitReveal : aboutRightPortraitReveal}
        initial={prefersReducedMotion ? false : "hidden"}
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
        className="will-change-transform"
      >
        <motion.div
          animate={
            prefersReducedMotion
              ? undefined
              : { y: isLeft ? [0, 3.5, 0] : [0, -3.5, 0] }
          }
          transition={
            prefersReducedMotion
              ? undefined
              : {
                  duration: isLeft ? 5.6 : 6.1,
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
    </motion.div>
  );
}
