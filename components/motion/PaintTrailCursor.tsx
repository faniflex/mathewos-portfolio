"use client";

import { useEffect, useRef, useState } from "react";
import { useSafeReducedMotion as useReducedMotion } from "@/hooks/useSafeReducedMotion";
import { useAtelier } from "@/components/AtelierContext";

interface TrailPoint {
  x: number;
  y: number;
  time: number;
  color: string;
}

const TRAIL_LIFE_MS = 600;
const MAX_POINTS = 12;

export function PaintTrailCursor() {
  const { cursorState, cursorColor, activeAccent } = useAtelier();
  const prefersReducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [autoLink, setAutoLink] = useState(false);
  const [overInput, setOverInput] = useState(false);
  const [visible, setVisible] = useState(false);

  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointsRef = useRef<TrailPoint[]>([]);
  const activeColorRef = useRef(activeAccent);
  activeColorRef.current = cursorColor ?? activeAccent;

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

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");

    const resize = () => {
      if (!canvas) return;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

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
        setOverInput(
          Boolean(target.closest("input, textarea, select, [contenteditable='true']"))
        );
        setAutoLink(Boolean(target.closest("a, button, [role='tab']")));
      }

      pointsRef.current.push({
        x: targetX,
        y: targetY,
        time: performance.now(),
        color: activeColorRef.current,
      });
      if (pointsRef.current.length > MAX_POINTS) {
        pointsRef.current.shift();
      }
    };

    const onLeave = () => setVisible(false);

    const tick = (now: number) => {
      ringX += (targetX - ringX) * 0.14;
      ringY += (targetY - ringY) * 0.14;
      const ring = ringRef.current;
      if (ring) {
        ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      }

      if (ctx && canvas) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        pointsRef.current = pointsRef.current.filter(
          (pt) => now - pt.time < TRAIL_LIFE_MS
        );

        const pts = pointsRef.current;
        for (let i = 1; i < pts.length; i++) {
          const p0 = pts[i - 1];
          const p1 = pts[i];
          const age = (now - p1.time) / TRAIL_LIFE_MS;
          const alpha = Math.max(0, (1 - age) * 0.45);
          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(p1.x, p1.y);
          ctx.strokeStyle = p1.color;
          ctx.globalAlpha = alpha;
          ctx.lineWidth = Math.max(1.5, (1 - age) * 6);
          ctx.lineCap = "round";
          ctx.stroke();
        }
        ctx.globalAlpha = 1;
      }

      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("resize", resize);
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
  const label =
    effectiveState === "image" ? "VIEW" : effectiveState === "drag" ? "DRAG" : "";
  const activeColor = cursorColor ?? activeAccent;

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[108]"
      />

      <div
        aria-hidden="true"
        className={`pointer-events-none fixed inset-0 z-[110] transition-opacity duration-200 ${
          visible && effectiveState !== "hidden" ? "opacity-100" : "opacity-0"
        }`}
      >
        <div
          ref={dotRef}
          style={{ backgroundColor: activeColor }}
          className={`fixed left-0 top-0 rounded-full transition-[width,height,opacity,background-color] duration-200 ${
            isLabelState ? "h-0 w-0 opacity-0" : "h-[10px] w-[10px] opacity-100"
          }`}
        />

        <div
          ref={ringRef}
          style={{
            borderColor: isLabelState ? activeColor : activeColor,
            backgroundColor: isLabelState ? activeColor : "transparent",
          }}
          className={`fixed left-0 top-0 flex items-center justify-center rounded-full border-2 transition-[width,height,background-color,border-color] duration-300 ease-gallery ${
            isLabelState
              ? "h-[68px] w-[68px] text-[#F4F0E8] shadow-xl"
              : effectiveState === "link"
              ? "h-[64px] w-[64px]"
              : "h-[36px] w-[36px]"
          }`}
        >
          {isLabelState && (
            <span className="text-[10px] font-semibold uppercase tracking-[0.18em]">
              {label}
            </span>
          )}
        </div>
      </div>
    </>
  );
}
