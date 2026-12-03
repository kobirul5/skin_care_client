"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

export default function Craft() {
  return (
    <section
      id="craft"
      className="relative flex min-h-[520px] w-full overflow-hidden bg-[#a65535] text-white sm:min-h-[580px] md:min-h-[650px] lg:min-h-[740px] xl:min-h-[820px]"
    >
      {/* Full-Bleed Background Photography */}
      <Image
        src="/images/craft/stone-bottles.jpg"
        alt="DERMÉA skincare bottles arranged on natural travertine stone"
        fill
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* Subtle Contrast Scrim on Small Screens */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-black/15 sm:from-black/10 sm:via-transparent sm:to-transparent"
      />

      {/* Overlaid Editorial Typography & CTA */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col justify-between px-4 py-10 sm:flex-row sm:items-start sm:justify-between sm:px-8 sm:py-14 lg:px-10 lg:py-20">
        {/* Upper-Left Headline */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2 className="font-gambarino text-3xl font-normal leading-[1.05] tracking-tight text-white drop-shadow-[0_2px_12px_rgba(43,24,16,0.2)] sm:text-4xl lg:text-[2.85rem]">
            Built to Improve
            <br />
            Your Skin
          </h2>
        </motion.div>

        {/* Right Description & Shop Now Pill */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="mt-auto sm:mt-16 md:mt-24 lg:mt-32"
        >
          <p className="max-w-[235px] text-xs leading-relaxed text-white/95 drop-shadow-[0_1px_8px_rgba(43,24,16,0.25)] sm:text-[13px]">
            Engineered with proven ingredients to target breakouts, control oil,
            and maintain long-term skin health.
          </p>

          <Link
            href="/coming-soon"
            className="group mt-4 inline-flex items-center gap-3 rounded-full bg-white py-1.5 pr-1.5 pl-4 text-xs font-medium text-[#4e1a04] transition-all duration-200 hover:bg-[#fdf1ea]"
          >
            <span>Shop now</span>
            <span className="inline-flex size-6 items-center justify-center rounded-full bg-[#672306] text-white transition-transform duration-200 group-hover:translate-x-0.5">
              <ArrowRight className="size-3" />
            </span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
