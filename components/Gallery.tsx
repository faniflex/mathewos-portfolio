"use client";

import { useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  GALLERY_CATEGORIES,
  WORKS,
  type Artwork,
  type WorkCategory,
} from "@/data/works";
import { ArtworkCard } from "@/components/ArtworkCard";
import { Lightbox } from "@/components/Lightbox";

export function Gallery() {
  const [activeCategory, setActiveCategory] = useState<WorkCategory>("All");
  const [selectedWork, setSelectedWork] = useState<Artwork | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const filteredWorks = useMemo(() => {
    if (activeCategory === "All") return WORKS;
    if (activeCategory === "Series") {
      return WORKS.filter((work) => Boolean(work.series));
    }
    return WORKS.filter((work) => work.category === activeCategory);
  }, [activeCategory]);

  // Split deterministically into 2 vertical columns on desktop so paintings keep true aspect ratios
  const leftColumn = filteredWorks.filter((_, idx) => idx % 2 === 0);
  const rightColumn = filteredWorks.filter((_, idx) => idx % 2 === 1);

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
      className="border-b border-border bg-bg py-section-sm md:py-section-lg"
    >
      <div className="mx-auto max-w-container px-6 md:px-12">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-3 text-xs font-medium uppercase tracking-[0.22em] text-muted">
              Selected Works
            </p>
            <h2
              id="gallery-heading"
              className="font-display text-section-heading font-semibold uppercase text-fg"
            >
              The Gallery
            </h2>
          </div>

          <p className="text-xs uppercase tracking-[0.16em] text-muted tabular-nums">
            Showing {filteredWorks.length}{" "}
            {filteredWorks.length === 1 ? "Work" : "Works"}
          </p>
        </div>

        {/* Horizontal filter tabs (scrollable on mobile) */}
        <div
          role="tablist"
          aria-label="Filter artworks by category"
          className="no-scrollbar mt-8 flex items-center gap-6 overflow-x-auto border-b border-border pb-px md:mt-10 md:gap-8"
        >
          {GALLERY_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`relative shrink-0 pb-3.5 text-xs font-medium uppercase tracking-[0.16em] transition-colors ${
                  isActive ? "text-accent" : "text-muted hover:text-fg"
                }`}
              >
                {category}
                {isActive && (
                  <motion.span
                    layoutId={
                      prefersReducedMotion ? undefined : "gallery-tab-underline"
                    }
                    className="absolute inset-x-0 bottom-0 h-[2px] bg-accent"
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Staggered masonry grid: 1 col mobile, 2 cols desktop */}
        {filteredWorks.length > 0 ? (
          <div className="mt-12 md:mt-16">
            {/* Mobile single-column */}
            <div className="grid grid-cols-1 gap-12 md:hidden">
              <AnimatePresence mode="popLayout">
                {filteredWorks.map((work, idx) => (
                  <ArtworkCard
                    key={work.id}
                    work={work}
                    index={idx}
                    onSelect={handleSelectWork}
                  />
                ))}
              </AnimatePresence>
            </div>

            {/* Desktop staggered 2-column masonry */}
            <div className="hidden md:grid md:grid-cols-2 md:items-start md:gap-12 lg:gap-16">
              <div className="flex flex-col gap-16">
                <AnimatePresence mode="popLayout">
                  {leftColumn.map((work, idx) => (
                    <ArtworkCard
                      key={work.id}
                      work={work}
                      index={idx * 2}
                      onSelect={handleSelectWork}
                    />
                  ))}
                </AnimatePresence>
              </div>
              <div className="flex flex-col gap-16 md:pt-24">
                <AnimatePresence mode="popLayout">
                  {rightColumn.map((work, idx) => (
                    <ArtworkCard
                      key={work.id}
                      work={work}
                      index={idx * 2 + 1}
                      onSelect={handleSelectWork}
                    />
                  ))}
                </AnimatePresence>
              </div>
            </div>
          </div>
        ) : (
          <div className="mt-16 border border-border bg-surface/50 px-6 py-16 text-center">
            <p className="text-base text-muted">
              Archive entries for <span className="text-fg">{activeCategory}</span>{" "}
              are curated upon request.
            </p>
            <a
              href="#contact"
              className="mt-5 inline-block border-b border-accent pb-1 text-xs font-medium uppercase tracking-[0.16em] text-accent transition-opacity hover:opacity-75"
            >
              Inquire with Atelier →
            </a>
          </div>
        )}
      </div>

      <Lightbox work={selectedWork} onClose={handleCloseLightbox} />
    </section>
  );
}
