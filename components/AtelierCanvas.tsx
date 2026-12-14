"use client";

import dynamic from "next/dynamic";
import { useEffect, type ReactNode } from "react";
import { LayoutGroup } from "framer-motion";
import { SECTION_ORDER, SECTION_THEMES } from "@/sections.theme";
import { useAtelier } from "@/components/AtelierContext";
import { FilmGrain } from "@/components/FilmGrain";
import { PageProgress } from "@/components/PageProgress";
import { IntroLoader } from "@/components/motion/IntroLoader";
import { BackgroundSplats } from "@/components/motion/PaintSplat";
import { Navbar } from "@/components/Navbar";

const PaintTrailCursor = dynamic(
  () =>
    import("@/components/motion/PaintTrailCursor").then(
      (m) => m.PaintTrailCursor
    ),
  { ssr: false }
);

export function AtelierCanvas({ children }: { children: ReactNode }) {
  const { activeSection, setActiveSection } = useAtelier();
  const theme = SECTION_THEMES[activeSection] ?? SECTION_THEMES.top;

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: "-42% 0px -42% 0px", threshold: 0.01 }
    );

    for (const id of SECTION_ORDER) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, [setActiveSection]);

  return (
    <LayoutGroup>
      <div
        style={{
          backgroundColor: theme.bg,
          color: theme.fg,
        }}
        className="relative min-h-screen transition-[background-color,color] duration-[900ms] ease-in-out"
      >
        <IntroLoader />
        <PageProgress />
        <FilmGrain />
        <BackgroundSplats />
        <PaintTrailCursor />
        <Navbar />
        {children}
      </div>
    </LayoutGroup>
  );
}
