"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useSafeReducedMotion as useReducedMotion } from "@/hooks/useSafeReducedMotion";
import type { ReactNode } from "react";
import { DURATIONS, EASINGS } from "@/motion.config";

interface RevealProps {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  once?: boolean;
}

export function Reveal({
  children,
  delay = 0,
  y = 28,
  className = "",
  once = true,
}: RevealProps) {
  const prefersReducedMotion = useReducedMotion();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    setIsMobile(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Shorten travel distances by 40% on mobile
  const offset = prefersReducedMotion ? 0 : isMobile ? y * 0.6 : y;

  return (
    <motion.div
      initial={{ opacity: 0, y: offset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount: 0.2 }}
      transition={{
        duration: prefersReducedMotion ? 0.35 : DURATIONS.reveal,
        delay,
        ease: EASINGS.out,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
