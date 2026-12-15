"use client";

import { useRef, type ReactNode } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useSafeReducedMotion as useReducedMotion } from "@/hooks/useSafeReducedMotion";

interface ParallaxImageProps {
  children: ReactNode;
  yRange?: [number, number];
  xRange?: [string, string];
  className?: string;
}

export function ParallaxImage({
  children,
  yRange = [-30, 30],
  xRange,
  className = "",
}: ParallaxImageProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], yRange);
  const x = useTransform(
    scrollYProgress,
    [0, 1],
    xRange ?? ["0%", "0%"]
  );

  return (
    <div ref={ref} className={`relative h-full w-full overflow-hidden ${className}`}>
      <motion.div
        style={
          prefersReducedMotion
            ? undefined
            : xRange
            ? { x }
            : { y }
        }
        className="relative h-full w-full"
      >
        {children}
      </motion.div>
    </div>
  );
}
