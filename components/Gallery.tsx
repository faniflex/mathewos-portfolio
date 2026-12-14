"use client";

import dynamic from "next/dynamic";
import { useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  GALLERY_CATEGORIES,
  WORKS,
  type Artwork,
  type WorkCategory,
} from "@/data/works";
import { ArtworkCard } from "@/components/ArtworkCard";
import { SectionHeader } from "@/components/SectionHeader";
import { SPRINGS } from "@/motion.config";

const Lightbox = dynamic(
  () => import("@/components/Lightbox").then((m) => m.Lightbox),
  { ssr: false }
);

// Asymmetric 12-column staggered gallery wall placements (0% / 8% / 16% offsets)
const WALL_SLOTS = [
  "md:col-span-6 md:col-start-1",
  "md:col-span-5 md:col-start-8 md:mt-20",
  "md:col-span-5 md:col-start-2 md:mt-10",
  "md:col-span-6 md:col-start-7 md:-mt-4",
  "md:col-span-6 md:col-start-1 md:mt-8",
  "md:col-span-4 md:col-start-9 md:mt-20",
  "md:col-span-6 md:col-start-3 md:mt-10",
  "md:col-span-5 md:col-start-8 md:mt-4",
];

export function Gallery() {
  const [activeCategory, setActiveCategory] = useState<WorkCategory>("All");
  const [selectedWork, setSelectedWork] = useState<Artwork | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const filteredWorks = useMemo(() => {
    if (activeCategory === "All") return WORKS;
    if (activeCategory === "Series") {
      return WORKS.filter((work) => Boolean(work.series));
    }
    return WORKS.filter((work) => work.category === activeCategory);
  }, [activeCategory]);

  const handleSelectWork = (
    work: Artwork,
    triggerEl: HTMLButtonElement | null
  ) => {
    triggerRef.current = triggerEl;
    setSelectedWork(work);
  };

  const handleCloseLightbox = () => {
    setSelectedWork(null);
    requestAnimationFrame(() => {
      triggerRef.current?.focus();
    });
  };

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="border-b border-border-dark py-section-rhythm text-fg-light"
    >
      <div className="mx-auto max-w-container px-6 md:px-12">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeader
            numeral="02"
            eyebrow="Selected Works"
            title="The Gallery"
            italicTokens={["Gallery"]}
            headingId="gallery-heading"
            withPaintStroke
            dark
          />

          <p className="text-[11px] uppercase tracking-[0.14em] tabular-nums text-muted-dark">
            Showing {String(filteredWorks.length).padStart(2, "0")}{" "}
            {filteredWorks.length === 1 ? "Work" : "Works"}
          </p>
        </div>

        {/* Horizontal filter tabs with spring layoutId indicator */}
        <div
          role="tablist"
          aria-label="Filter artworks by category"
          className="no-scrollbar mt-10 flex items-center gap-6 overflow-x-auto border-b border-border-dark pb-px md:mt-12 md:gap-8"
        >
          {GALLERY_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <motion.button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                whileHover={
                  prefersReducedMotion ? undefined : { y: -2, opacity: 1 }
                }
                animate={{ opacity: isActive ? 1 : 0.4 }}
                transition={{ duration: 0.2 }}
                className={`relative shrink-0 pb-3.5 text-[11px] font-medium uppercase tracking-[0.14em] transition-colors ${
                  isActive ? "text-fg-light" : "text-fg-light hover:text-fg-light"
                }`}
              >
                {category}
                {isActive && (
                  <motion.span
                    layoutId={
                      prefersReducedMotion ? undefined : "gallery-tab-underline"
                    }
                    transition={SPRINGS.tab}
                    className="absolute inset-x-0 bottom-0 h-[2px] bg-accent"
                  />
                )}
              </motion.button>
            );
          })}
        </div>

        {/* Asymmetric 12-column hung-on-a-wall layout */}
        {filteredWorks.length > 0 ? (
          <motion.div
            layout
            className="mt-14 grid grid-cols-1 gap-y-14 md:mt-20 md:grid-cols-12 md:gap-x-8 md:gap-y-20"
          >
            <AnimatePresence mode="popLayout">
              {filteredWorks.map((work, idx) => (
                <ArtworkCard
                  key={work.id}
                  work={work}
                  index={idx}
                  slotClassName={WALL_SLOTS[idx % WALL_SLOTS.length]}
                  isDimmed={hoveredId !== null && hoveredId !== work.id}
                  onHoverChange={setHoveredId}
                  onSelect={handleSelectWork}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <div className="mt-16 border border-border-dark bg-surface-dark/60 px-6 py-16 text-center">
            <p className="text-base text-muted-dark">
              Archive entries for{" "}
              <span className="text-fg-light">{activeCategory}</span> are
              curated upon request.
            </p>
            <a
              href="#contact"
              className="mt-5 inline-block border-b border-accent pb-1 text-[11px] font-medium uppercase tracking-[0.16em] text-accent transition-opacity hover:opacity-75"
            >
              Inquire with Atelier →
            </a>
          </div>
        )}
      </div>

      {selectedWork && (
        <Lightbox work={selectedWork} onClose={handleCloseLightbox} />
      )}
    </section>
  );
}
