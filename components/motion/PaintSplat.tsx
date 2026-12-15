"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useSafeReducedMotion as useReducedMotion } from "@/hooks/useSafeReducedMotion";
import { EASINGS } from "@/motion.config";
import { PIGMENT_CYCLE } from "@/timeline.config";

interface PaintSplatProps {
  variant?: number;
  color?: string;
  className?: string;
}

const SPLAT_PATHS = [
  // Organic paint splat 0
  "M58 14C73 10 88 22 92 38C96 54 84 68 74 79C64 90 48 96 32 88C16 80 8 60 14 42C20 24 43 18 58 14Z",
  // Brush flick 1
  "M12 52C34 26 68 18 96 28C82 44 60 52 38 66C24 75 16 68 12 52Z",
  // Multi-lobe drop 2
  "M48 16C60 12 72 20 76 32C82 46 92 50 86 64C80 78 60 88 44 82C28 76 14 62 18 46C22 30 36 20 48 16Z",
  // Sweeping stroke 3
  "M8 64C28 38 62 24 94 22C86 38 68 54 44 68C28 77 14 74 8 64Z",
  // Ink/pigment blot 4
  "M46 18C62 14 78 24 84 40C90 56 76 76 58 84C40 92 20 80 16 62C12 44 30 22 46 18Z",
  // Crescent dab 5
  "M22 24C44 12 72 18 86 36C74 44 58 46 44 58C30 70 24 82 14 74C6 66 8 36 22 24Z",
  // Ring smudge 6
  "M50 14C70 14 86 30 86 50C86 70 70 86 50 86C30 86 14 70 14 50C14 30 30 14 50 14ZM50 34C41 34 34 41 34 50C34 59 41 66 50 66C59 66 66 59 66 50C66 41 59 34 50 34Z",
];

export function PaintSplat({
  variant = 0,
  color = PIGMENT_CYCLE[0],
  className = "",
}: PaintSplatProps) {
  const path = SPLAT_PATHS[Math.abs(variant) % SPLAT_PATHS.length];
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      aria-hidden="true"
      style={{ color }}
      className={`pointer-events-none select-none ${className}`}
    >
      <path d={path} fill="currentColor" />
      <circle cx="84" cy="18" r="3.5" fill="currentColor" opacity="0.7" />
      <circle cx="16" cy="82" r="2.5" fill="currentColor" opacity="0.6" />
    </svg>
  );
}

interface ClickSplat {
  id: number;
  x: number;
  y: number;
  color: string;
  variant: number;
  rotation: number;
}

export function BackgroundSplats() {
  const prefersReducedMotion = useReducedMotion();
  const [splats, setSplats] = useState<ClickSplat[]>([]);

  useEffect(() => {
    if (prefersReducedMotion) return;

    let counter = 0;
    const onPointerDown = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      // Only spawn when clicking blank background areas
      if (
        target.closest(
          'a, button, input, textarea, select, [role="dialog"], [role="tab"], article'
        )
      ) {
        return;
      }

      const id = ++counter;
      const color = PIGMENT_CYCLE[id % PIGMENT_CYCLE.length];
      const splat: ClickSplat = {
        id,
        x: e.clientX,
        y: e.clientY,
        color,
        variant: id % SPLAT_PATHS.length,
        rotation: (id * 47) % 360,
      };

      setSplats((prev) => [...prev.slice(-7), splat]);

      setTimeout(() => {
        setSplats((prev) => prev.filter((item) => item.id !== id));
      }, 1250);
    };

    window.addEventListener("click", onPointerDown);
    return () => window.removeEventListener("click", onPointerDown);
  }, [prefersReducedMotion]);

  if (prefersReducedMotion) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[70] overflow-hidden"
    >
      <AnimatePresence>
        {splats.map((splat) => (
          <motion.div
            key={splat.id}
            initial={{ scale: 0.25, opacity: 0.72, rotate: splat.rotation }}
            animate={{ scale: 1.35, opacity: 0, rotate: splat.rotation + 18 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: EASINGS.out }}
            style={{ left: splat.x - 36, top: splat.y - 36 }}
            className="fixed h-[72px] w-[72px]"
          >
            <PaintSplat variant={splat.variant} color={splat.color} className="h-full w-full" />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
