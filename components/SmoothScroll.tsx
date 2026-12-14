"use client";

import Lenis from "lenis";
import { frame, cancelFrame } from "framer-motion";
import { useEffect, type ReactNode } from "react";
import { LENIS_CONFIG } from "@/motion.config";
import { useAtelier } from "@/components/AtelierContext";

export function SmoothScroll({ children }: { children: ReactNode }) {
  const { scrollVelocityRef } = useAtelier();

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches) return;

    const lenis = new Lenis({
      lerp: LENIS_CONFIG.lerp,
      wheelMultiplier: LENIS_CONFIG.wheelMultiplier,
      smoothWheel: true,
    });

    lenis.on("scroll", ({ velocity }: { velocity: number }) => {
      scrollVelocityRef.current = velocity;
    });

    // Sync Lenis RAF directly with Framer Motion's internal frame scheduler
    function update(data: { timestamp: number }) {
      lenis.raf(data.timestamp);
    }
    frame.update(update, true);

    return () => {
      cancelFrame(update);
      scrollVelocityRef.current = 0;
      lenis.destroy();
    };
  }, [scrollVelocityRef]);

  return <>{children}</>;
}
