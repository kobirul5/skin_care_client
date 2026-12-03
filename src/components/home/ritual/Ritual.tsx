"use client";

import { AnimatePresence, motion } from "motion/react";
import RitualHaloPortrait from "./components/RitualHaloPortrait";
import RitualVignette from "./components/RitualVignette";
import { RITUAL_PILLARS } from "./data/ritualPillars";
import { useActivePillar } from "./hooks/useActivePillar";

export default function Ritual() {
  const { activeId, setActiveId, activePillar } = useActivePillar();

  return (
    <section
      id="ritual"
      className="relative overflow-hidden bg-[#fdf1ea] pt-20 pb-14 sm:pt-24 sm:pb-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        {/* Centered Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-md text-center"
        >
          <h2 className="font-serif text-3xl font-normal leading-[1.08] tracking-tight text-[#4e1a04] sm:text-4xl lg:text-[2.75rem]">
            Refined Skin.
            <br />
            Modern Care.
          </h2>
          <p className="mt-3 text-xs leading-relaxed text-[#6e5a52] sm:text-[13px]">
            Built around simple, science-led rituals that deliver real hydration,
            balanced tone, and effortless skin resilience.
          </p>
        </motion.div>

        {/* Orbital Composition on Desktop / Clean Stack on Mobile */}
        <div className="relative mt-10 flex flex-col items-center gap-8 lg:min-h-[460px] lg:justify-center">
          <RitualHaloPortrait />

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:contents">
            {RITUAL_PILLARS.map((pillar) => (
              <RitualVignette
                key={pillar.id}
                pillar={pillar}
                isActive={pillar.id === activeId}
                onSelect={setActiveId}
              />
            ))}
          </div>
        </div>

        {/* Active Pillar Readout Bar */}
        <div className="mx-auto mt-6 max-w-lg text-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={activePillar.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25 }}
              className="inline-flex flex-col items-center rounded-2xl border border-[#672306]/10 bg-white/80 px-6 py-3.5 shadow-xs backdrop-blur-xs"
            >
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#c87249]">
                Step {activePillar.step} — {activePillar.title}
              </span>
              <p className="mt-1 text-xs leading-relaxed text-[#4e1a04]">
                {activePillar.description}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
