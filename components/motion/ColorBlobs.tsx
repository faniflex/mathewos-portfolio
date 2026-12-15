"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useSafeReducedMotion as useReducedMotion } from "@/hooks/useSafeReducedMotion";
import type { SectionBlobSpec } from "@/sections.theme";

interface ColorBlobsProps {
  blobs: SectionBlobSpec[];
  isDark: boolean;
}

export function ColorBlobs({ blobs, isDark }: ColorBlobsProps) {
  const prefersReducedMotion = useReducedMotion();
  const [hiddenTab, setHiddenTab] = useState(false);

  useEffect(() => {
    const onVis = () => setHiddenTab(document.visibilityState === "hidden");
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  if (prefersReducedMotion || blobs.length === 0) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {blobs.map((blob, idx) => (
        <motion.div
          key={`${blob.color}-${idx}`}
          animate={
            hiddenTab
              ? undefined
              : {
                  x: [0, idx % 2 === 0 ? 36 : -36, idx % 2 === 0 ? -24 : 24, 0],
                  y: [0, idx % 2 === 0 ? -28 : 28, idx % 2 === 0 ? 22 : -22, 0],
                  scale: [1, 1.08, 0.96, 1],
                }
          }
          transition={{
            duration: blob.duration,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{
            left: blob.x,
            top: blob.y,
            width: blob.size,
            height: blob.size,
            background: `radial-gradient(circle, ${blob.color} 0%, transparent 68%)`,
            filter: "blur(115px)",
            opacity: isDark ? 0.28 : 0.24,
            mixBlendMode: isDark ? "screen" : "multiply",
            transform: "translate(-50%, -50%)",
          }}
          className="absolute rounded-full"
        />
      ))}
    </div>
  );
}
