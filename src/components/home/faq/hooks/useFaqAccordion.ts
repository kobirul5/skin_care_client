"use client";

import { useState } from "react";
import { FAQ_ITEMS } from "../data/faqItems";

export function useFaqAccordion() {
  // Second FAQ item expanded by default to mirror editorial layout
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[1].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return {
    openId,
    toggleItem,
  };
}
