"use client";

import { useEffect, useState } from "react";
import { useSafeReducedMotion as useReducedMotion } from "@/hooks/useSafeReducedMotion";

const GRAIN_DATA_URI = `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`;

export function FilmGrain() {
  const prefersReducedMotion = useReducedMotion();
  const [hiddenTab, setHiddenTab] = useState(false);

  useEffect(() => {
    const onVis = () => setHiddenTab(document.visibilityState === "hidden");
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[80] overflow-hidden opacity-[0.06]"
    >
      <div
        className={`-inset-[10%] absolute ${
          prefersReducedMotion ? "" : "film-grain-animated"
        } ${hiddenTab ? "film-grain-paused" : ""}`}
        style={{
          backgroundImage: GRAIN_DATA_URI,
          backgroundRepeat: "repeat",
          backgroundSize: "180px 180px",
        }}
      />
    </div>
  );
}
