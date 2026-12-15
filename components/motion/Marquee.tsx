"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { useSafeReducedMotion as useReducedMotion } from "@/hooks/useSafeReducedMotion";
import { DURATIONS } from "@/motion.config";
import { useAtelier } from "@/components/AtelierContext";

interface MarqueeProps {
  children: ReactNode;
  durationSeconds?: number;
  reverse?: boolean;
  className?: string;
}

export function Marquee({
  children,
  durationSeconds = DURATIONS.marqueeLoop,
  reverse = false,
  className = "",
}: MarqueeProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const hoveredRef = useRef(false);
  const prefersReducedMotion = useReducedMotion();
  const { scrollVelocityRef } = useAtelier();
  const [isPausedHidden, setIsPausedHidden] = useState(false);

  useEffect(() => {
    const onVis = () => {
      setIsPausedHidden(document.visibilityState === "hidden");
    };
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const track = trackRef.current;
    if (!track) return;

    let rafId = 0;
    let progress = reverse ? 50 : 0; // percentage [0..50]
    let lastTime = performance.now();
    let currentSpeedScale = 1;

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;

      if (!isPausedHidden) {
        const basePctPerSec = 50 / durationSeconds;
        const velocityBoost = Math.min(
          Math.abs(scrollVelocityRef.current) * 0.04,
          1.4
        );
        const targetScale = hoveredRef.current ? 0.25 : 1 + velocityBoost;
        currentSpeedScale += (targetScale - currentSpeedScale) * 0.08;

        const delta = basePctPerSec * currentSpeedScale * dt;
        if (reverse) {
          progress -= delta;
          if (progress <= 0) progress += 50;
        } else {
          progress += delta;
          if (progress >= 50) progress -= 50;
        }
        track.style.transform = `translate3d(-${progress.toFixed(4)}%, 0, 0)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [durationSeconds, isPausedHidden, prefersReducedMotion, reverse, scrollVelocityRef]);

  if (prefersReducedMotion) {
    return (
      <div className={`flex flex-wrap items-center justify-center gap-12 ${className}`}>
        {children}
      </div>
    );
  }

  return (
    <div
      onMouseEnter={() => {
        hoveredRef.current = true;
      }}
      onMouseLeave={() => {
        hoveredRef.current = false;
      }}
      className={`overflow-hidden ${className}`}
      style={{
        maskImage:
          "linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent)",
        WebkitMaskImage:
          "linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent)",
      }}
    >
      <div ref={trackRef} className="flex w-max items-center will-change-transform">
        <div className="flex shrink-0 items-center gap-14 pr-14 sm:gap-20 sm:pr-20">
          {children}
        </div>
        <div
          aria-hidden="true"
          className="flex shrink-0 items-center gap-14 pr-14 sm:gap-20 sm:pr-20"
        >
          {children}
        </div>
      </div>
    </div>
  );
}
