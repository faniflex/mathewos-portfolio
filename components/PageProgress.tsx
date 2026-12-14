"use client";

import { motion, useReducedMotion, useScroll } from "framer-motion";

export function PageProgress() {
  const { scrollYProgress } = useScroll();
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX: scrollYProgress }}
      className="fixed inset-x-0 top-0 z-[95] h-[2px] origin-left bg-accent"
    />
  );
}
