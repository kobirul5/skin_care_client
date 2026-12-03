"use client";

import { AnimatePresence, motion } from "motion/react";

const PILLARS = [
  { label: "Barrier Peptides", detail: "Supports natural ceramide synthesis" },
  { label: "Cold-Pressed Botanicals", detail: "Calms redness & post-shave stress" },
  { label: "Zero Heavy Silicones", detail: "Breathable, non-comedogenic finish" },
];

interface FormulaPillarsDrawerProps {
  isOpen: boolean;
}

export default function FormulaPillarsDrawer({
  isOpen,
}: FormulaPillarsDrawerProps) {
  return (
    <AnimatePresence initial={false}>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="overflow-hidden"
        >
          <div className="mt-5 grid grid-cols-1 gap-2.5 border-t border-white/25 pt-4 sm:grid-cols-3 lg:grid-cols-1">
            {PILLARS.map((item) => (
              <div
                key={item.label}
                className="rounded-xl bg-white/10 px-3.5 py-2.5 backdrop-blur-xs"
              >
                <p className="text-xs font-semibold text-white">{item.label}</p>
                <p className="mt-0.5 text-[11px] text-white/80">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
