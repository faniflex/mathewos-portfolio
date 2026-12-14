"use client";

import { motion, useReducedMotion } from "framer-motion";
import { DURATIONS, EASINGS } from "@/motion.config";

export function PaintStrokeUnderline({ className = "" }: { className?: string }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <svg
      viewBox="0 0 220 14"
      fill="none"
      aria-hidden="true"
      className={`h-3 w-36 text-accent ${className}`}
    >
      <motion.path
        d="M3 10.5C48 5.2 132 3.1 217 8.4"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        initial={prefersReducedMotion ? false : { pathLength: 0, opacity: 0.4 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.8 }}
        transition={{ duration: DURATIONS.reveal, ease: EASINGS.expo }}
      />
    </svg>
  );
}
