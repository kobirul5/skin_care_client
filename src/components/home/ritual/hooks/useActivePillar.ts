"use client";

import { useState } from "react";
import { RITUAL_PILLARS } from "../data/ritualPillars";

export function useActivePillar() {
  const [activeId, setActiveId] = useState<string>(RITUAL_PILLARS[2].id);

  const activePillar =
    RITUAL_PILLARS.find((pillar) => pillar.id === activeId) ?? RITUAL_PILLARS[0];

  return {
    activeId,
    setActiveId,
    activePillar,
  };
}
