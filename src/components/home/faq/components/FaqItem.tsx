"use client";

import { AnimatePresence, motion } from "motion/react";
import { Minus, Plus } from "lucide-react";
import type { FaqEntry } from "../data/faqItems";

interface FaqItemProps {
  item: FaqEntry;
  isOpen: boolean;
  onToggle: (id: string) => void;
}

export default function FaqItem({ item, isOpen, onToggle }: FaqItemProps) {
  return (
    <div className="border-b border-[#e8ded8]">
      <button
        type="button"
        onClick={() => onToggle(item.id)}
        aria-expanded={isOpen}
        className="flex w-full items-center justify-between gap-4 py-5 text-left transition-colors hover:text-[#672306] sm:py-6"
      >
        <span className="text-sm font-medium text-[#2b1810] sm:text-[15px]">
          {item.question}
        </span>
        <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-full text-[#672306] transition-colors hover:bg-[#fdf1ea]">
          {isOpen ? <Minus className="size-4" /> : <Plus className="size-4" />}
        </span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p className="max-w-2xl pb-6 text-xs leading-relaxed text-[#6e5a52] sm:text-sm">
              {item.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
