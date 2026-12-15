"use client";

import { useState, type ReactNode } from "react";
import { useSafeReducedMotion as useReducedMotion } from "@/hooks/useSafeReducedMotion";
import { PIGMENTS } from "@/timeline.config";

interface GradientTextProps {
  children: ReactNode;
  solidOnHover?: boolean;
  className?: string;
}

const GRADIENT_STOP_LIST = [
  PIGMENTS.cadmiumRed,
  PIGMENTS.ochre,
  PIGMENTS.viridian,
  PIGMENTS.cerulean,
  PIGMENTS.violet,
  PIGMENTS.alizarin,
  PIGMENTS.cadmiumRed,
].join(", ");

export function GradientText({
  children,
  solidOnHover = false,
  className = "",
}: GradientTextProps) {
  const prefersReducedMotion = useReducedMotion();
  const [hovered, setHovered] = useState(false);

  const showSolid = prefersReducedMotion || (solidOnHover && hovered);

  return (
    <span
      onMouseEnter={() => solidOnHover && setHovered(true)}
      onMouseLeave={() => solidOnHover && setHovered(false)}
      style={
        showSolid
          ? undefined
          : {
              backgroundImage: `linear-gradient(110deg, ${GRADIENT_STOP_LIST})`,
              backgroundSize: "300% 300%",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              color: "transparent",
            }
      }
      className={`${
        showSolid ? "text-current transition-colors duration-300" : "animate-pigment-gradient"
      } ${className}`}
    >
      {children}
    </span>
  );
}
