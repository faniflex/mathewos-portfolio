"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { DURATIONS, EASINGS } from "@/motion.config";
import { useAtelier } from "@/components/AtelierContext";

export function Preloader() {
  const { preloaderDone, completePreloader } = useAtelier();
  const prefersReducedMotion = useReducedMotion();
  const [count, setCount] = useState(0);
  const [lifting, setLifting] = useState(false);

  useEffect(() => {
    if (preloaderDone) return;

    if (prefersReducedMotion) {
      setCount(100);
      const timer = setTimeout(() => {
        completePreloader();
      }, 300);
      return () => clearTimeout(timer);
    }

    let rafId = 0;
    const durationMs = 1150;
    const start = performance.now();

    const step = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / durationMs);
      // Smooth ease-out progress 0 -> 100
      const eased = 1 - Math.pow(1 - t, 2.2);
      setCount(Math.round(eased * 100));

      if (t < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        setLifting(true);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [completePreloader, preloaderDone, prefersReducedMotion]);

  if (preloaderDone) return null;

  return (
    <AnimatePresence>
      <motion.div
        aria-label="Loading Mathewos Atelier"
        initial={{
          y: "0%",
          borderBottomLeftRadius: "0% 0%",
          borderBottomRightRadius: "0% 0%",
        }}
        animate={
          lifting
            ? {
                y: "-105%",
                borderBottomLeftRadius: "50% 18%",
                borderBottomRightRadius: "50% 18%",
              }
            : {
                y: "0%",
                borderBottomLeftRadius: "0% 0%",
                borderBottomRightRadius: "0% 0%",
              }
        }
        transition={{
          duration: prefersReducedMotion ? 0.25 : DURATIONS.preloaderSlide,
          ease: EASINGS.expo,
        }}
        onAnimationComplete={() => {
          if (lifting) completePreloader();
        }}
        className="fixed inset-0 z-[100] flex flex-col justify-between overflow-hidden bg-bg-dark p-6 text-fg-light md:p-12"
      >
        <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-muted-dark">
          <span>Atelier Archive</span>
          <span>Addis Ababa</span>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASINGS.out }}
          className="text-center"
        >
          <p className="font-display text-4xl font-bold uppercase tracking-[0.04em] sm:text-6xl">
            Mathewos{" "}
            <em className="font-serif font-normal italic tracking-normal">
              Atelier
            </em>
          </p>
        </motion.div>

        <div className="flex items-end justify-between">
          <span className="font-display text-6xl font-bold tabular-nums leading-none tracking-[-0.03em] text-fg-light sm:text-7xl">
            {String(count).padStart(2, "0")}
          </span>
          <span className="text-[11px] uppercase tracking-[0.18em] text-muted-dark">
            Entering Studio
          </span>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
