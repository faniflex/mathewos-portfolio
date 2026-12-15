"use client";

import { useEffect, useRef, useState } from "react";
import { useSafeReducedMotion as useReducedMotion } from "@/hooks/useSafeReducedMotion";
import { useAtelier } from "@/components/AtelierContext";

export function Cursor() {
  const { cursorState } = useAtelier();
  const prefersReducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [autoLink, setAutoLink] = useState(false);
  const [overInput, setOverInput] = useState(false);
  const [visible, setVisible] = useState(false);

  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => {
      const ok = mq.matches && !prefersReducedMotion;
      setEnabled(ok);
      document.body.classList.toggle("has-custom-cursor", ok);
    };
    update();
    mq.addEventListener("change", update);
    return () => {
      mq.removeEventListener("change", update);
      document.body.classList.remove("has-custom-cursor");
    };
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (!enabled) return;

    let targetX = -100;
    let targetY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      setVisible(true);

      const dot = dotRef.current;
      if (dot) {
        dot.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%)`;
      }

      const target = e.target as HTMLElement | null;
      if (target) {
        const isFormField = Boolean(
          target.closest("input, textarea, select, [contenteditable='true']")
        );
        setOverInput(isFormField);
        const isInteractive = Boolean(target.closest("a, button, [role='tab']"));
        setAutoLink(isInteractive);
      }
    };

    const onLeave = () => setVisible(false);

    const tick = () => {
      ringX += (targetX - ringX) * 0.15;
      ringY += (targetY - ringY) * 0.15;
      const ring = ringRef.current;
      if (ring) {
        ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      cancelAnimationFrame(rafId);
    };
  }, [enabled]);

  if (!enabled) return null;

  const effectiveState =
    overInput || cursorState === "hidden"
      ? "hidden"
      : cursorState !== "default"
      ? cursorState
      : autoLink
      ? "link"
      : "default";

  const isLabelState = effectiveState === "image" || effectiveState === "drag";
  const label = effectiveState === "image" ? "VIEW" : effectiveState === "drag" ? "DRAG" : "";

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[110] transition-opacity duration-200 ${
        visible && effectiveState !== "hidden" ? "opacity-100" : "opacity-0"
      }`}
    >
      {/* 10px center dot */}
      <div
        ref={dotRef}
        className={`fixed left-0 top-0 rounded-full bg-[#F4F0E8] mix-blend-difference transition-[width,height,opacity] duration-200 ${
          isLabelState ? "h-0 w-0 opacity-0" : "h-[10px] w-[10px] opacity-100"
        }`}
      />

      {/* 36px trailing ring (grows 1.8x on link; transforms into labeled pill on VIEW / DRAG) */}
      <div
        ref={ringRef}
        className={`fixed left-0 top-0 flex items-center justify-center rounded-full border border-[#F4F0E8] mix-blend-difference transition-[width,height,background-color,border-color] duration-300 ease-gallery ${
          isLabelState
            ? "h-[68px] w-[68px] border-transparent bg-[#F4F0E8] text-[#0F0E0D] mix-blend-normal shadow-lg"
            : effectiveState === "link"
            ? "h-[64px] w-[64px] bg-transparent"
            : "h-[36px] w-[36px] bg-transparent"
        }`}
      >
        {isLabelState && (
          <span className="text-[10px] font-semibold uppercase tracking-[0.18em]">
            {label}
          </span>
        )}
      </div>
    </div>
  );
}
