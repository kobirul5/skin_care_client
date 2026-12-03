"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import FormulaPillarsDrawer from "./components/FormulaPillarsDrawer";

export default function Craft() {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <section
      id="craft"
      className="relative overflow-hidden bg-[#c87249] text-white"
    >
      {/* Subtle warm sandstone floor band matching visual composition */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-[#e7d0c0]/25 sm:h-20"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-8 sm:py-24 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-6">
          {/* Left Editorial Title */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-3 lg:self-start lg:pt-4"
          >
            <h2 className="font-serif text-3xl font-normal leading-[1.08] tracking-tight text-white sm:text-4xl lg:text-[2.6rem]">
              Built to Improve
              <br />
              Your Skin
            </h2>
          </motion.div>

          {/* Center Studio Bottles on Travertine */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="relative mx-auto aspect-[3/2] w-full max-w-2xl overflow-hidden rounded-2xl shadow-[0_24px_60px_rgba(78,26,4,0.28)]">
              <Image
                src="/images/craft/stone-bottles.jpg"
                alt="DERMÉA skincare bottles arranged on natural travertine stone"
                fill
                sizes="(max-width: 1024px) 95vw, 50vw"
                className="object-cover"
              />
            </div>
          </motion.div>

          {/* Right Narrative + Interactive Read More */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-3 lg:pl-2"
          >
            <p className="text-xs leading-relaxed text-white/90 sm:text-[13px]">
              Clinically balanced formulas crafted with targeted botanical
              actives to strengthen your skin barrier, calm daily irritation,
              and deliver lasting hydration without heaviness.
            </p>

            <button
              type="button"
              onClick={() => setIsExpanded((prev) => !prev)}
              className="group mt-6 inline-flex items-center gap-3 rounded-full bg-white py-1.5 pr-2 pl-4 text-xs font-semibold text-[#4e1a04] shadow-md transition-all duration-200 hover:bg-[#fdf1ea]"
            >
              <span>{isExpanded ? "Show Less" : "Read More"}</span>
              <span className="inline-flex size-6 items-center justify-center rounded-full bg-[#672306] text-white transition-transform duration-200 group-hover:translate-x-0.5">
                <ArrowRight className="size-3" />
              </span>
            </button>

            <FormulaPillarsDrawer isOpen={isExpanded} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
