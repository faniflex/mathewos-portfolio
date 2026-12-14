"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import type { Artwork } from "@/data/works";
import { DURATIONS, EASINGS, SPRINGS, STAGGERS } from "@/motion.config";
import { ClipImage } from "@/components/motion/ClipImage";
import { ParallaxImage } from "@/components/motion/ParallaxImage";
import { useAtelier } from "@/components/AtelierContext";

interface ArtworkCardProps {
  work: Artwork;
  index: number;
  slotClassName?: string;
  isDimmed: boolean;
  onHoverChange: (id: string | null) => void;
  onSelect: (work: Artwork, triggerEl: HTMLButtonElement | null) => void;
}

export function ArtworkCard({
  work,
  index,
  slotClassName = "",
  isDimmed,
  onHoverChange,
  onSelect,
}: ArtworkCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const { setCursorState } = useAtelier();
  const [hovered, setHovered] = useState(false);
  const extraCount = Math.max(0, work.gallery.length - 1);

  return (
    <motion.article
      layout
      initial={
        prefersReducedMotion
          ? { opacity: 0 }
          : { opacity: 0, y: 40, filter: "blur(8px)" }
      }
      animate={{
        opacity: isDimmed ? 0.5 : 1,
        y: 0,
        scale: 1,
        filter: "blur(0px)",
      }}
      exit={
        prefersReducedMotion
          ? { opacity: 0 }
          : {
              opacity: 0,
              scale: 0.96,
              transition: { duration: 0.2, ease: EASINGS.out },
            }
      }
      transition={{
        layout: SPRINGS.layout,
        opacity: { duration: 0.35, ease: EASINGS.out },
        y: {
          duration: DURATIONS.reveal,
          delay: Math.min(index * STAGGERS.sibling, 0.35),
          ease: EASINGS.expo,
        },
        filter: {
          duration: DURATIONS.reveal,
          delay: Math.min(index * STAGGERS.sibling, 0.35),
          ease: EASINGS.expo,
        },
      }}
      onMouseEnter={() => {
        setHovered(true);
        onHoverChange(work.id);
        setCursorState("image");
      }}
      onMouseLeave={() => {
        setHovered(false);
        onHoverChange(null);
        setCursorState("default");
      }}
      className={`group ${slotClassName}`}
    >
      <button
        type="button"
        onClick={(e) => {
          setCursorState("default");
          onSelect(work, e.currentTarget);
        }}
        aria-label={`Open ${work.title} (${work.medium}, ${work.year}) in gallery lightbox`}
        className="block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
      >
        {/* True-aspect-ratio frame: paintings are never cropped */}
        <motion.div
          layoutId={prefersReducedMotion ? undefined : `artwork-frame-${work.id}`}
          transition={SPRINGS.flip}
          style={{ aspectRatio: `${work.width} / ${work.height}` }}
          className="relative w-full overflow-hidden bg-surface-dark"
        >
          <ClipImage direction="down" delay={Math.min(index * 0.05, 0.25)} className="h-full w-full">
            <ParallaxImage yRange={[-30, 30]}>
              <Image
                src={work.cover}
                alt={`${work.title}, ${work.medium} (${work.dimensions}), ${work.year}`}
                fill
                sizes="(max-width: 768px) 100vw, 48vw"
                placeholder="blur"
                blurDataURL={work.blurDataURL}
                className="scale-[1.05] object-contain transition-transform duration-700 ease-gallery group-hover:scale-[1.09]"
              />
            </ParallaxImage>
          </ClipImage>

          {/* Expanding +N MORE -> VIEW SERIES (N) pill */}
          {extraCount > 0 && (
            <span
              className="absolute right-3 top-3 z-20 inline-flex items-center overflow-hidden bg-bg-dark/85 px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-fg-light backdrop-blur-sm transition-all duration-300 ease-gallery"
            >
              <span className="whitespace-nowrap">
                {hovered ? `VIEW SERIES (${work.gallery.length})` : `+${extraCount} MORE`}
              </span>
            </span>
          )}

          {/* Sliding bottom caption bar on hover */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-20 translate-y-full bg-gradient-to-t from-[#0F0E0D]/95 via-[#0F0E0D]/80 to-transparent px-4 pb-3.5 pt-8 transition-transform duration-500 ease-gallery group-hover:translate-y-0 group-focus-visible:translate-y-0"
          >
            <div className="flex items-baseline justify-between gap-4 text-fg-light">
              <span className="font-display text-lg font-semibold uppercase tracking-[0.02em]">
                {work.title}
              </span>
              <span className="text-[11px] uppercase tracking-[0.14em] tabular-nums text-muted-dark">
                {work.year}
              </span>
            </div>
            <p className="mt-0.5 text-[11px] uppercase tracking-[0.14em] text-fg-light/80">
              {work.medium}
            </p>
          </div>
        </motion.div>

        {/* Permanent gallery wall label below frame */}
        <div className="mt-4 flex items-start justify-between gap-4 border-b border-border-dark pb-4">
          <div className="space-y-1">
            <h3 className="text-lg font-medium tracking-[-0.01em] text-fg-light transition-colors group-hover:text-accent">
              {work.title}
            </h3>
            <p className="text-sm text-muted-dark">
              {work.medium}, {work.dimensions}
            </p>
          </div>

          <div className="flex shrink-0 flex-col items-end gap-1.5 text-right">
            <span className="text-[11px] font-medium uppercase tracking-[0.14em] tabular-nums text-muted-dark">
              {work.year}
            </span>
            <span
              className={`border px-2 py-0.5 text-[11px] font-medium uppercase tracking-[0.14em] ${
                work.status === "Available"
                  ? "border-accent/50 text-accent"
                  : "border-border-dark text-muted-dark"
              }`}
            >
              {work.status}
            </span>
          </div>
        </div>
      </button>
    </motion.article>
  );
}
