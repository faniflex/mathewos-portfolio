"use client";

import dynamic from "next/dynamic";
import { useEffect, type ReactNode } from "react";
import { LayoutGroup } from "framer-motion";
import { useAtelier } from "@/components/AtelierContext";
import { FilmGrain } from "@/components/FilmGrain";
import { PageProgress } from "@/components/PageProgress";
import { Preloader } from "@/components/motion/Preloader";
import { Navbar } from "@/components/Navbar";

const Cursor = dynamic(
  () => import("@/components/motion/Cursor").then((m) => m.Cursor),
  { ssr: false }
);

const TRACKED_SECTIONS = [
  "top",
  "title-block",
  "gallery",
  "practice",
  "studio",
  "press",
  "contact",
];

export function AtelierCanvas({ children }: { children: ReactNode }) {
  const { isDarkSection, setActiveSection, setDarkActive } = useAtelier();

  // Track active section and dark-mode inversion sections via IntersectionObserver
  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    const activeObs = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: "-40% 0px -45% 0px", threshold: 0.01 }
    );

    const darkObs = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setDarkActive(entry.target.id, entry.isIntersecting);
        }
      },
      { rootMargin: "-30% 0px -30% 0px", threshold: 0.01 }
    );

    for (const id of TRACKED_SECTIONS) {
      const el = document.getElementById(id);
      if (!el) continue;
      activeObs.observe(el);
      if (id === "gallery" || id === "contact") {
        darkObs.observe(el);
      }
    }

    observers.push(activeObs, darkObs);
    return () => {
      observers.forEach((obs) => obs.disconnect());
    };
  }, [setActiveSection, setDarkActive]);

  return (
    <LayoutGroup>
      <div
        className={`relative min-h-screen transition-colors duration-700 ease-gallery ${
          isDarkSection ? "bg-bg-dark text-fg-light" : "bg-bg text-fg"
        }`}
      >
        <Preloader />
        <PageProgress />
        <FilmGrain />
        <Cursor />
        <Navbar />
        {children}
      </div>
    </LayoutGroup>
  );
}
