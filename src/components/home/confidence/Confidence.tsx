"use client";

import Image from "next/image";
import { motion } from "motion/react";
import SunburstEmblem from "./components/SunburstEmblem";

export default function Confidence() {
  return (
    <section
      id="confidence"
      className="relative w-full overflow-hidden bg-[#612004] text-white"
    >
      <div className="grid grid-cols-1 md:grid-cols-3">
        {/* Left Panel: Close-Up Male Skincare Portrait */}
        <div className="relative min-h-[380px] sm:min-h-[440px] md:min-h-[520px] lg:min-h-[600px]">
          <Image
            src="/images/confidence/left-model.jpg"
            alt="Man with hydrating skincare cream on cheeks"
            fill
            sizes="(max-width: 768px) 100vw, 34vw"
            className="object-cover object-[50%_20%]"
          />
        </div>

        {/* Center Panel: Solid Deep Brown Editorial Content */}
        <div className="relative z-10 flex min-h-[380px] flex-col justify-between bg-[#612004] px-6 py-10 text-left sm:min-h-[440px] sm:px-8 sm:py-12 md:min-h-[520px] lg:min-h-[600px] lg:px-10 lg:py-14">
          {/* Upper Serif Heading (Straddles Seam Slightly on Desktop) */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-20 md:-ml-20 md:pt-4 lg:-ml-28 lg:pt-6"
          >
            <h2 className="font-gambarino text-3xl font-normal uppercase leading-[1.06] tracking-wide text-white sm:text-4xl lg:text-[2.5rem]">
              CONFIDENCE STARTS
              <br />
              WITH SKIN
            </h2>
          </motion.div>

          {/* Centered Radial Sunburst Icon */}
          <motion.div
            initial={{ opacity: 0, scale: 0.88 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="my-8 self-center"
          >
            <SunburstEmblem />
          </motion.div>

          {/* Bottom-Left Editorial Copy */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-[235px] text-[11px] leading-relaxed text-[#fdf2ea]/90 sm:text-xs"
          >
            Clean, effective formulas designed to handle breakouts, irritation,
            and everyday skin stress.
          </motion.p>
        </div>

        {/* Right Panel: Smiling Male Skincare Portrait */}
        <div className="relative min-h-[380px] sm:min-h-[440px] md:min-h-[520px] lg:min-h-[600px]">
          <Image
            src="/images/confidence/right-model.jpg"
            alt="Smiling man applying DERMÉA skincare"
            fill
            sizes="(max-width: 768px) 100vw, 34vw"
            className="object-cover object-top"
          />
        </div>
      </div>
    </section>
  );
}
