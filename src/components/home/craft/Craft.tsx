"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import {
  craftBackgroundReveal,
  craftButtonReveal,
  craftDescriptionReveal,
  craftLineReveal,
  LUXURY_EASE,
} from "./animations/craftMotion";
import { useCraftParallax } from "./hooks/useCraftParallax";

const HEADING_LINES = ["Built to Improve", "Your Skin"];

export default function Craft() {
  const sectionRef = useRef<HTMLElement>(null);
  const { prefersReducedMotion, bgY, headingY, copyY } =
    useCraftParallax(sectionRef);

  return (
    <section
      ref={sectionRef}
      id="craft"
      className="relative flex min-h-[520px] w-full overflow-hidden bg-[#a65535] text-white sm:min-h-[580px] md:min-h-[650px] lg:min-h-[740px] xl:min-h-[820px]"
    >
      {/* Unified Full-Bleed Background Photography (Parallax + Cinematic Scale Reveal) */}
      <motion.div
        style={{ y: bgY }}
        className="pointer-events-none absolute -inset-y-6 inset-x-0 will-change-transform"
      >
        <motion.div
          variants={craftBackgroundReveal}
          initial={prefersReducedMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="relative h-full w-full will-change-transform"
        >
          <Image
            src="/images/craft/stone-bottles.jpg"
            alt="DERMÉA skincare bottles arranged on natural travertine stone"
            fill
            sizes="100vw"
            className="object-cover object-center"
          />
        </motion.div>
      </motion.div>

      {/* Subtle Contrast Scrim on Small Screens */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-black/15 sm:from-black/10 sm:via-transparent sm:to-transparent"
      />

      {/* Overlaid Editorial Typography & CTA */}
      <motion.div
        initial={prefersReducedMotion ? false : "hidden"}
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        className="relative z-10 mx-auto flex w-full max-w-7xl flex-col justify-between px-4 py-10 sm:flex-row sm:items-start sm:justify-between sm:px-8 sm:py-14 lg:px-10 lg:py-20"
      >
        {/* Upper-Left Headline (Masked Staggered Reveal) */}
        <motion.div style={{ y: headingY }} className="will-change-transform">
          <h2 className="font-gambarino text-3xl font-normal leading-[1.05] tracking-tight text-white drop-shadow-[0_2px_12px_rgba(43,24,16,0.2)] sm:text-4xl lg:text-[2.85rem]">
            {HEADING_LINES.map((line, index) => (
              <span
                key={line}
                className="-mb-[0.06em] block overflow-hidden pb-[0.06em]"
              >
                <motion.span
                  variants={craftLineReveal}
                  custom={0.14 + index * 0.14}
                  className="block will-change-transform"
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h2>
        </motion.div>

        {/* Right Description & Shop Now Pill */}
        <motion.div
          style={{ y: copyY }}
          className="mt-auto will-change-transform sm:mt-16 md:mt-24 lg:mt-32"
        >
          <motion.p
            variants={craftDescriptionReveal}
            className="max-w-[235px] text-xs leading-relaxed text-white/95 drop-shadow-[0_1px_8px_rgba(43,24,16,0.25)] sm:text-[13px]"
          >
            Engineered with proven ingredients to target breakouts, control oil,
            and maintain long-term skin health.
          </motion.p>

          <motion.div
            variants={craftButtonReveal}
            whileHover={prefersReducedMotion ? undefined : { scale: 1.04 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
            transition={{ duration: 0.28, ease: LUXURY_EASE }}
            className="inline-block"
          >
            <Link
              href="/coming-soon"
              className="group mt-4 inline-flex items-center gap-3 rounded-full bg-white py-1.5 pr-1.5 pl-4 text-xs font-medium text-[#4e1a04] transition-colors duration-200 hover:bg-[#fdf1ea]"
            >
              <span>Shop now</span>
              <span className="inline-flex size-6 items-center justify-center rounded-full bg-[#672306] text-white transition-transform duration-300 ease-out group-hover:translate-x-0.5">
                <ArrowRight className="size-3" />
              </span>
            </Link>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
