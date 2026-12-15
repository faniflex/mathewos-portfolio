"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useInView } from "framer-motion";
import { useSafeReducedMotion as useReducedMotion } from "@/hooks/useSafeReducedMotion";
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
  const wrapperRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const inViewHook = useInView(wrapperRef, {
    once: true,
    margin: "160px 0px 160px 0px",
  });
  const [revealed, setRevealed] = useState(false);
  const [settled, setSettled] = useState(false);

  useEffect(() => {
    if (inViewHook) {
      setRevealed(true);
      return;
    }
    const checkPosition = () => {
      const el = wrapperRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight + 160 && rect.bottom > -160) {
        setRevealed(true);
      }
    };
    checkPosition();
    window.addEventListener("scroll", checkPosition, { passive: true });
    window.addEventListener("resize", checkPosition, { passive: true });
    return () => {
      window.removeEventListener("scroll", checkPosition);
      window.removeEventListener("resize", checkPosition);
    };
  }, [inViewHook]);

  const isVisible = revealed || inViewHook;

  if (prefersReducedMotion) {
    return (
      <div ref={wrapperRef} className={`relative overflow-hidden ${className}`}>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: isVisible ? 1 : 0 }}
          transition={{ duration: 0.4, delay }}
          className="relative h-full w-full"
        >
          {children}
        </motion.div>
      </div>
    );
  }

  const initialClip =
    direction === "up" ? "inset(100% 0% 0% 0%)" : "inset(0% 0% 100% 0%)";

  return (
    <div ref={wrapperRef} className={`relative overflow-hidden ${className}`}>
      <motion.div
        initial={{ clipPath: initialClip }}
        animate={{
          clipPath: isVisible ? "inset(0% 0% 0% 0%)" : initialClip,
        }}
        transition={{
          duration: DURATIONS.clipReveal,
          delay,
          ease: EASINGS.expo,
        }}
        onAnimationComplete={() => {
          if (isVisible) setSettled(true);
        }}
        style={{ willChange: settled ? "auto" : "clip-path" }}
        className="relative h-full w-full"
      >
        <motion.div
          initial={{ scale: 1.15 }}
          animate={{ scale: isVisible ? 1 : 1.15 }}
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
    </div>
  );
}
