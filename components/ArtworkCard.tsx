"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import type { Artwork } from "@/data/works";

interface ArtworkCardProps {
  work: Artwork;
  index: number;
  onSelect: (work: Artwork, triggerEl: HTMLButtonElement | null) => void;
}

export function ArtworkCard({ work, index, onSelect }: ArtworkCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const extraCount = Math.max(0, work.gallery.length - 1);

  const statusStyles: Record<Artwork["status"], string> = {
    Available: "border-accent/40 text-accent",
    Sold: "border-border text-muted",
    "Private Collection": "border-border text-muted",
  };

  return (
    <motion.article
      layout
      initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.65,
        delay: Math.min(index * 0.06, 0.24),
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group"
    >
      <button
        type="button"
        onClick={(e) => onSelect(work, e.currentTarget)}
        aria-label={`Open ${work.title} (${work.medium}, ${work.year}) in gallery lightbox`}
        className="block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
      >
        {/* True-aspect-ratio frame: paintings are never cropped */}
        <div
          style={{ aspectRatio: `${work.width} / ${work.height}` }}
          className="relative w-full overflow-hidden bg-surface"
        >
          <Image
            src={work.cover}
            alt={`${work.title}, ${work.medium} (${work.dimensions}), ${work.year}`}
            fill
            sizes="(max-width: 768px) 100vw, 46vw"
            placeholder="blur"
            blurDataURL={work.blurDataURL}
            className="object-contain transition-transform duration-700 ease-gallery group-hover:scale-[1.02]"
          />

          {extraCount > 0 && (
            <span className="absolute right-3 top-3 z-10 bg-bg/90 px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-fg backdrop-blur-sm">
              +{extraCount} MORE
            </span>
          )}

          {/* Subtle hover caption overlay */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-[#141210]/70 via-[#141210]/20 to-transparent px-4 pb-3.5 pt-10 opacity-0 transition-opacity duration-500 ease-gallery group-hover:opacity-100 group-focus-visible:opacity-100"
          >
            <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#F6F3EE]">
              {work.series ? `Series: ${work.series}` : work.category}
            </span>
            <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#F6F3EE]">
              Inspect Work →
            </span>
          </div>
        </div>

        {/* Artwork metadata beneath frame */}
        <div className="mt-4 flex items-start justify-between gap-4 border-b border-border/70 pb-4">
          <div className="space-y-1">
            <h3 className="text-lg font-medium tracking-[-0.01em] text-fg transition-colors group-hover:text-accent">
              {work.title}
            </h3>
            <p className="text-sm text-muted">
              {work.medium}, {work.dimensions}
            </p>
          </div>

          <div className="flex shrink-0 flex-col items-end gap-1.5 text-right">
            <span className="text-xs font-medium tabular-nums text-muted">
              {work.year}
            </span>
            <span
              className={`border px-2 py-0.5 text-[10px] font-medium uppercase tracking-[0.14em] ${
                statusStyles[work.status]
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
