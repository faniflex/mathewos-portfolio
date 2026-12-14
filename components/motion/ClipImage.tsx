"use client";

import { useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { DURATIONS, EASINGS } from "@/motion.config";

interface ClipImageProps {
  children: ReactNode;
  direction?: "up" | "down";
  delay?: number;
  className?: string;
}

export function ClipImage({
  children,
  direction = "down",
  delay = 0,
  className = "",
}: ClipImageProps) {
  const prefersReducedMotion = useReducedMotion();
  const [settled, setSettled] = useState(false);

  if (prefersReducedMotion) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.4, delay }}
        className={`relative overflow-hidden ${className}`}
      >
        {children}
      </motion.div>
    );
  }

  const initialClip =
    direction === "up" ? "inset(100% 0% 0% 0%)" : "inset(0% 0% 100% 0%)";

  return (
    <motion.div
      initial={{ clipPath: initialClip }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: DURATIONS.clipReveal,
        delay,
        ease: EASINGS.expo,
      }}
      onAnimationComplete={() => setSettled(true)}
      style={{ willChange: settled ? "auto" : "clip-path" }}
      className={`relative overflow-hidden ${className}`}
    >
      <motion.div
        initial={{ scale: 1.2 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{
          duration: DURATIONS.clipReveal,
          delay,
          ease: EASINGS.expo,
        }}
        style={{ willChange: settled ? "auto" : "transform" }}
        className="relative h-full w-full"
      >
        {children}
      </motion.div>
    </motion.div>
  );
}
