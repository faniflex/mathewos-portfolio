"use client";

import { useState, type ReactNode } from "react";
import { useSafeReducedMotion as useReducedMotion } from "@/hooks/useSafeReducedMotion";

interface ColorFloodRowProps {
  children: ReactNode;
  pigment: string;
  onHoverStart?: () => void;
  onHoverEnd?: () => void;
  className?: string;
}

function getContrastText(hex: string): string {
  const clean = hex.replace("#", "");
  if (clean.length !== 6) return "#F4F0E8";
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.62 ? "#151311" : "#F4F0E8";
}

export function ColorFloodRow({
  children,
  pigment,
  onHoverStart,
  onHoverEnd,
  className = "",
}: ColorFloodRowProps) {
  const prefersReducedMotion = useReducedMotion();
  const [hovered, setHovered] = useState(false);
  const [origin, setOrigin] = useState({ x: 50, y: 50 });

  const hoverTextColor = getContrastText(pigment);

  const handleEnter = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.round(((e.clientX - rect.left) / Math.max(1, rect.width)) * 100);
    const y = Math.round(((e.clientY - rect.top) / Math.max(1, rect.height)) * 100);
    setOrigin({ x, y });
    setHovered(true);
    onHoverStart?.();
  };

  const handleLeave = () => {
    setHovered(false);
    onHoverEnd?.();
  };

  return (
    <div
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      style={{
        color: hovered ? hoverTextColor : undefined,
      }}
      className={`group relative overflow-hidden transition-colors duration-500 ${className}`}
    >
      {/* Pigment flood expanding from cursor entry point over 700ms */}
      <span
        aria-hidden="true"
        style={{
          backgroundColor: pigment,
          clipPath: prefersReducedMotion
            ? hovered
              ? "inset(0% 0% 0% 0%)"
              : "inset(0% 100% 0% 0%)"
            : hovered
            ? `circle(150% at ${origin.x}% ${origin.y}%)`
            : `circle(0% at ${origin.x}% ${origin.y}%)`,
          transition: prefersReducedMotion
            ? "opacity 250ms ease"
            : "clip-path 700ms cubic-bezier(0.22, 1, 0.36, 1)",
        }}
        className="pointer-events-none absolute inset-0 -z-10"
      />
      {children}
    </div>
  );
}
