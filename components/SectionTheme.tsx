"use client";

import type { ReactNode } from "react";
import { SECTION_THEMES, type SectionThemeConfig } from "@/sections.theme";
import { ColorBlobs } from "@/components/motion/ColorBlobs";

interface SectionThemeProps {
  themeKey: keyof typeof SECTION_THEMES;
  children: ReactNode;
  className?: string;
}

export function SectionTheme({
  themeKey,
  children,
  className = "",
}: SectionThemeProps) {
  const theme: SectionThemeConfig = SECTION_THEMES[themeKey] ?? SECTION_THEMES["title-block"];
  const hasPositionClass = /\b(absolute|fixed|sticky)\b/.test(className);

  return (
    <div
      data-section-theme={theme.id}
      style={
        {
          "--section-bg": theme.bg,
          "--section-fg": theme.fg,
          "--section-muted": theme.muted,
          "--section-line": theme.line,
          "--section-accent": theme.accent,
          color: "var(--fg)",
        } as React.CSSProperties
      }
      className={`${hasPositionClass ? "" : "relative"} overflow-hidden ${className}`}
    >
      <ColorBlobs blobs={theme.blobs} isDark={theme.isDark} />
      <div className="relative z-10 h-full w-full">{children}</div>
    </div>
  );
}
