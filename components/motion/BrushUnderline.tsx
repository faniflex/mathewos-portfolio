"use client";

import { motion } from "framer-motion";
import { useSafeReducedMotion as useReducedMotion } from "@/hooks/useSafeReducedMotion";
import { EASINGS } from "@/motion.config";

interface BrushUnderlineProps {
  color?: string;
  className?: string;
}

export function BrushUnderline({
  color = "var(--accent)",
  className = "",
}: BrushUnderlineProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <svg
      viewBox="0 0 240 16"
      fill="none"
      aria-hidden="true"
      style={{ color }}
      className={`h-3.5 w-44 ${className}`}
    >
      <motion.path
        d="M4 11.5C58 4.5 148 3.2 236 9.8"
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinecap="round"
        initial={prefersReducedMotion ? false : { pathLength: 0, opacity: 0.4 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.8 }}
        transition={{ duration: 1.2, ease: EASINGS.expo }}
      />
    </svg>
  );
}

/** Rough hand-painted edge divider between sections */
export function SectionDivider({
  fillColor,
  className = "",
}: {
  fillColor?: string;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none w-full overflow-hidden leading-none ${className}`}
    >
      <svg
        viewBox="0 0 1440 28"
        preserveAspectRatio="none"
        className="h-5 w-full sm:h-7"
      >
        <path
          d="M0 14 C 120 4, 240 22, 380 12 C 520 2, 680 24, 840 13 C 1000 3, 1180 21, 1340 11 C 1390 8, 1420 13, 1440 14 L 1440 28 L 0 28 Z"
          fill={fillColor ?? "currentColor"}
          fillOpacity={fillColor ? 1 : 0.08}
        />
      </svg>
    </div>
  );
}
