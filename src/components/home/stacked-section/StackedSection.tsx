"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { useReducedMotion } from "motion/react";

interface StackedSectionProps {
  children: ReactNode;
  index: number;
  isFirst?: boolean;
  isLast?: boolean;
}

export default function StackedSection({
  children,
  index,
  isFirst = false,
  isLast = false,
}: StackedSectionProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [stickyTop, setStickyTop] = useState(0);

  useEffect(() => {
    const element = wrapperRef.current;
    if (!element || prefersReducedMotion) return;

    const updateStickyOffset = () => {
      const viewportHeight = window.innerHeight;
      const sectionHeight = element.getBoundingClientRect().height;
      setStickyTop(
        sectionHeight > viewportHeight ? viewportHeight - sectionHeight : 0,
      );
    };

    updateStickyOffset();

    const resizeObserver = new ResizeObserver(updateStickyOffset);
    resizeObserver.observe(element);
    window.addEventListener("resize", updateStickyOffset, { passive: true });

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("resize", updateStickyOffset);
    };
  }, [prefersReducedMotion]);

  const elevationShadow = isFirst
    ? ""
    : "shadow-[0_-18px_48px_rgba(43,24,16,0.14)]";

  if (prefersReducedMotion) {
    return (
      <div className="relative" style={{ zIndex: index + 1 }}>
        {children}
      </div>
    );
  }

  return (
    <div
      ref={wrapperRef}
      style={{
        zIndex: index + 1,
        top: isLast ? undefined : `${stickyTop}px`,
      }}
      className={`${isLast ? "relative" : "sticky"} will-change-transform ${elevationShadow}`}
    >
      {children}
    </div>
  );
}
