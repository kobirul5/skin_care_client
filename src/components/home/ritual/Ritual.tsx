"use client";

import { motion } from "motion/react";
import RitualHaloPortrait from "./components/RitualHaloPortrait";
import RitualVignette from "./components/RitualVignette";
import { RITUAL_FLOATING_ASSETS } from "./data/ritualPillars";

export default function Ritual() {
  return (
    <section
      id="ritual"
      className="relative overflow-hidden bg-[#fdf0e7] pt-16 pb-0 sm:pt-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        {/* Centered Header & Subtitle */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-md text-center"
        >
          <h2 className="font-gambarino text-3xl font-normal leading-[1.06] tracking-tight text-[#4e1a04] sm:text-4xl lg:text-[2.75rem]">
            Refined Skin.
            <br />
            Modern Care.
          </h2>
          <p className="mx-auto mt-3 max-w-[330px] text-[11px] leading-relaxed text-[#6e5a52] sm:text-xs">
            High-performance ingredients designed to target real skin
            concerns—gentle for everyday use, strong enough to make a
            difference.
          </p>
        </motion.div>

        {/* Lower-Half Floating Visual Composition (Flush to Bottom Edge) */}
        <div className="relative mt-4 sm:mt-6">
          {RITUAL_FLOATING_ASSETS.map((asset, index) => (
            <RitualVignette key={asset.id} asset={asset} index={index} />
          ))}

          <RitualHaloPortrait />
        </div>
      </div>
    </section>
  );
}
