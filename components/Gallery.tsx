"use client";

import dynamic from "next/dynamic";
import { useMemo, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
} from "framer-motion";
import { useSafeReducedMotion as useReducedMotion } from "@/hooks/useSafeReducedMotion";
import {
  GALLERY_CATEGORIES,
  WORKS,
  type Artwork,
  type WorkCategory,
} from "@/data/works";
import { SECTION_THEMES } from "@/sections.theme";
import { PIGMENT_CYCLE } from "@/timeline.config";
import { ArtworkCard } from "@/components/ArtworkCard";
import { SectionHeader } from "@/components/SectionHeader";
import { SectionTheme } from "@/components/SectionTheme";
import { PaintSplat } from "@/components/motion/PaintSplat";
import { SectionDivider } from "@/components/motion/BrushUnderline";
import { SPRINGS } from "@/motion.config";

const Lightbox = dynamic(
  () => import("@/components/Lightbox").then((m) => m.Lightbox),
  { ssr: false }
);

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

const TOP_DRIPS = [
  { left: "8%", color: PIGMENT_CYCLE[0], maxH: 110, width: 4 },
  { left: "24%", color: PIGMENT_CYCLE[1], maxH: 76, width: 3 },
  { left: "46%", color: PIGMENT_CYCLE[4], maxH: 130, width: 4 },
  { left: "67%", color: PIGMENT_CYCLE[3], maxH: 92, width: 3 },
  { left: "88%", color: PIGMENT_CYCLE[6], maxH: 118, width: 4 },
];

export function Gallery() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeCategory, setActiveCategory] = useState<WorkCategory>("All");
  const [selectedWork, setSelectedWork] = useState<Artwork | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "start 20%"],
  });
  const dripScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const filteredWorks = useMemo(() => {
    if (activeCategory === "All") return WORKS;
    if (activeCategory === "Series") {
      return WORKS.filter((work) => Boolean(work.series));
    }
    return WORKS.filter((work) => work.category === activeCategory);
  }, [activeCategory]);

  // Active filter tab takes the dominant color of the first visible card
  const activeTabColor =
    filteredWorks[0]?.colors.dominant ?? SECTION_THEMES.gallery.accent;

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
      ref={sectionRef}
      aria-labelledby="gallery-heading"
      className="relative"
    >
      <SectionTheme themeKey="gallery" className="pt-section-rhythm">
        {/* Scroll-linked color drips falling from top edge of Gallery */}
        {!prefersReducedMotion && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 z-20"
          >
            {TOP_DRIPS.map((drip, idx) => (
              <motion.span
                key={idx}
                style={{
                  left: drip.left,
                  height: drip.maxH,
                  width: drip.width,
                  backgroundColor: drip.color,
                  scaleY: dripScale,
                }}
                className="absolute top-0 origin-top rounded-b-full opacity-75"
              />
            ))}
          </div>
        )}

        {/* Corner paint splats */}
        <PaintSplat
          variant={2}
          color={PIGMENT_CYCLE[4]}
          className="absolute right-6 top-20 h-32 w-32 opacity-15 md:h-44 md:w-44"
        />
        <PaintSplat
          variant={5}
          color={PIGMENT_CYCLE[6]}
          className="absolute bottom-24 left-6 h-28 w-28 opacity-15 md:h-40 md:w-40"
        />

        <div className="mx-auto max-w-container px-6 pb-section-rhythm md:px-12">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeader
              numeral="02"
              eyebrow="Selected Works"
              title="The Gallery"
              highlightWord="Gallery"
              accentColor={activeTabColor}
              headingId="gallery-heading"
              isDark
            />

            <p className="text-[11px] uppercase tracking-[0.14em] tabular-nums text-[#A7B1C8]">
              Showing {String(filteredWorks.length).padStart(2, "0")}{" "}
              {filteredWorks.length === 1 ? "Work" : "Works"}
            </p>
          </div>

          {/* Filter tabs: active tab color = dominant color of first visible card */}
          <div
            role="tablist"
            aria-label="Filter artworks by category"
            className="no-scrollbar mt-10 flex items-center gap-6 overflow-x-auto border-b border-white/15 pb-px md:mt-12 md:gap-8"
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
                  animate={{ opacity: isActive ? 1 : 0.45 }}
                  transition={{ duration: 0.25 }}
                  style={{ color: isActive ? activeTabColor : "#F4F0E8" }}
                  className="relative shrink-0 pb-3.5 text-[11px] font-medium uppercase tracking-[0.14em] transition-colors"
                >
                  {category}
                  {isActive && (
                    <motion.span
                      layoutId={
                        prefersReducedMotion ? undefined : "gallery-tab-underline"
                      }
                      transition={SPRINGS.tab}
                      style={{ backgroundColor: activeTabColor }}
                      className="absolute inset-x-0 bottom-0 h-[2px]"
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
            <div className="mt-16 border border-white/15 bg-[#131A30]/70 px-6 py-16 text-center">
              <p className="text-base text-[#A7B1C8]">
                Archive entries for{" "}
                <span className="text-[#F4F0E8]">{activeCategory}</span> are
                curated upon request.
              </p>
              <a
                href="#contact"
                style={{ borderColor: activeTabColor, color: activeTabColor }}
                className="mt-5 inline-block border-b pb-1 text-[11px] font-medium uppercase tracking-[0.16em] transition-opacity hover:opacity-75"
              >
                Inquire with Atelier →
              </a>
            </div>
          )}
        </div>

        <SectionDivider fillColor={SECTION_THEMES.practice.bg} />
      </SectionTheme>

      {selectedWork && (
        <Lightbox work={selectedWork} onClose={handleCloseLightbox} />
      )}
    </section>
  );
}
