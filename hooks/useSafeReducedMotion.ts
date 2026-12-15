"use client";

import { useEffect, useState } from "react";

/**
 * SSR-safe reduced-motion hook.
 * Always returns `false` during SSR and the initial hydration pass so server and
 * client markup match identically, then syncs with `(prefers-reduced-motion: reduce)`.
 */
export function useSafeReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return reduced;
}
