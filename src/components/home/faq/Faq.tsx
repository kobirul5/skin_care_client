"use client";

import { motion } from "motion/react";
import FaqItem from "./components/FaqItem";
import { FAQ_ITEMS } from "./data/faqItems";
import { useFaqAccordion } from "./hooks/useFaqAccordion";

export default function Faq() {
  const { openId, toggleItem } = useFaqAccordion();

  return (
    <section id="faq" className="bg-white py-20 sm:py-28">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12 text-center"
        >
          <h2 className="font-serif text-3xl font-normal leading-[1.1] tracking-tight text-[#4e1a04] sm:text-4xl lg:text-[2.75rem]">
            Frequently Asked
            <br />
            Questions
          </h2>
        </motion.div>

        <div className="border-t border-[#e8ded8]">
          {FAQ_ITEMS.map((item) => (
            <FaqItem
              key={item.id}
              item={item}
              isOpen={openId === item.id}
              onToggle={toggleItem}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
