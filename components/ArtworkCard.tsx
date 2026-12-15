"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  useScroll,
  useTransform,
} from "framer-motion";
import { useSafeReducedMotion as useReducedMotion } from "@/hooks/useSafeReducedMotion";
import type { Artwork } from "@/data/works";
import { DURATIONS, EASINGS, SPRINGS, STAGGERS } from "@/motion.config";
import { ClipImage } from "@/components/motion/ClipImage";
import { ParallaxImage } from "@/components/motion/ParallaxImage";
import { TiltCard } from "@/components/motion/TiltCard";
import { useAtelier } from "@/components/AtelierContext";

interface ArtworkCardProps {
  work: Artwork;
  index: number;
  slotClassName?: string;
  isDimmed: boolean;
  onHoverChange: (id: string | null) => void;
  onSelect: (work: Artwork, triggerEl: HTMLButtonElement | null) => void;
}

function getCaptionTextColor(hex: string): string {
  const clean = hex.replace("#", "");
  if (clean.length !== 6) return "#F4F0E8";
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.62 ? "#151311" : "#F4F0E8";
}

export function ArtworkCard({
  work,
  index,
  slotClassName = "",
  isDimmed,
  onHoverChange,
  onSelect,
}: ArtworkCardProps) {
  const cardRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { setCursorState, setCursorColor } = useAtelier();
  const [hovered, setHovered] = useState(false);

  const extraCount = Math.max(0, work.gallery.length - 1);
  const dominant = work.colors.dominant;
  const secondary = work.colors.secondary;
  const captionText = getCaptionTextColor(dominant);

  // Scroll-to-Zoom Reveal: smoothly zoom painting into view & lift story metadata forward
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "center center"],
  });
  const scrollZoom = useTransform(scrollYProgress, [0, 1], [0.94, 1.01]);
  const metaY = useTransform(scrollYProgress, [0, 1], [16, 0]);
  const metaOpacity = useTransform(scrollYProgress, [0, 1], [0.68, 1]);

  return (
    <motion.article
      ref={cardRef}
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
        opacity: { duration: 0.4, ease: EASINGS.out },
        y: {
          duration: DURATIONS.reveal,
          delay: Math.min(index * STAGGERS.sibling, 0.48),
          ease: EASINGS.expo,
        },
        filter: {
          duration: DURATIONS.reveal,
          delay: Math.min(index * STAGGERS.sibling, 0.48),
          ease: EASINGS.expo,
        },
      }}
      onMouseEnter={() => {
        setHovered(true);
        onHoverChange(work.id);
        setCursorState("image");
        setCursorColor(dominant);
      }}
      onMouseLeave={() => {
        setHovered(false);
        onHoverChange(null);
        setCursorState("default");
        setCursorColor(null);
      }}
      className={`group relative ${slotClassName}`}
    >
      {/* Persistent ambient color glow behind painting that intensifies on hover */}
      {!prefersReducedMotion && (
        <div
          aria-hidden="true"
          style={{
            background: `radial-gradient(circle at 45% 45%, ${dominant} 0%, ${secondary} 45%, transparent 72%)`,
            opacity: hovered ? 0.44 : 0.18,
          }}
          className="pointer-events-none absolute -inset-6 -z-10 rounded-full blur-3xl transition-opacity duration-700"
        />
      )}

      <button
        type="button"
        onClick={(e) => {
          setCursorState("default");
          setCursorColor(null);
          onSelect(work, e.currentTarget);
        }}
        aria-label={`Open ${work.title} (${work.medium}, ${work.year}) in gallery lightbox`}
        className="block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
      >
        {/* Scroll-to-Zoom + 3D Tilt wrapper */}
        <motion.div
          style={prefersReducedMotion ? undefined : { scale: scrollZoom }}
        >
          <TiltCard maxTilt={5}>
            {/* True-aspect-ratio frame with dominant color glow */}
            <motion.div
              layoutId={
                prefersReducedMotion ? undefined : `artwork-frame-${work.id}`
              }
              transition={SPRINGS.flip}
              style={{
                aspectRatio: `${work.width} / ${work.height}`,
                boxShadow: hovered
                  ? `0 30px 80px -20px ${dominant}73`
                  : "0 12px 32px -18px rgba(0, 0, 0, 0.45)",
              }}
              className="relative w-full overflow-hidden bg-[#131A30] transition-shadow duration-700 ease-gallery"
            >
              <div className="absolute inset-0">
                <ClipImage
                  direction="down"
                  delay={Math.min(index * 0.08, 0.35)}
                  className="h-full w-full"
                >
                  <ParallaxImage yRange={[-24, 24]}>
                    <div
                      className={`relative h-full w-full ${
                        prefersReducedMotion ? "" : "animate-ken-burns-card"
                      }`}
                    >
                      <Image
                        src={work.cover}
                        alt={`${work.title}, ${work.medium} (${work.dimensions}), ${work.year}`}
                        fill
                        sizes="(max-width: 768px) 100vw, 48vw"
                        placeholder="blur"
                        blurDataURL={work.blurDataURL}
                        className="object-contain transition-transform duration-700 ease-gallery group-hover:scale-[1.04]"
                      />
                    </div>
                  </ParallaxImage>
                </ClipImage>
              </div>

              {/* Expanding +N MORE -> VIEW SERIES (N) pill */}
              {extraCount > 0 && (
                <span
                  style={{
                    borderColor: `${dominant}88`,
                  }}
                  className="absolute right-3 top-3 z-20 inline-flex items-center overflow-hidden border bg-[#0B1020]/85 px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-[#F4F0E8] backdrop-blur-sm transition-all duration-300 ease-gallery"
                >
                  <span className="whitespace-nowrap">
                    {hovered
                      ? `VIEW SERIES (${work.gallery.length})`
                      : `+${extraCount} MORE`}
                  </span>
                </span>
              )}

              {/* Sliding bottom caption bar tinted with the painting's dominant color */}
              <div
                aria-hidden="true"
                style={{
                  backgroundColor: dominant,
                  color: captionText,
                }}
                className="pointer-events-none absolute inset-x-0 bottom-0 z-20 translate-y-full px-4 py-3.5 transition-transform duration-500 ease-gallery group-hover:translate-y-0 group-focus-visible:translate-y-0"
              >
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-display text-lg font-semibold uppercase tracking-[0.02em]">
                    {work.title}
                  </span>
                  <span className="text-[11px] uppercase tracking-[0.14em] tabular-nums opacity-85">
                    {work.year}
                  </span>
                </div>
                <p className="mt-0.5 text-[11px] uppercase tracking-[0.14em] opacity-85">
                  {work.medium}
                </p>
              </div>
            </motion.div>
          </TiltCard>
        </motion.div>

        {/* Scroll-storytelling metadata gliding forward cleanly below the painting */}
        <motion.div
          style={
            prefersReducedMotion
              ? undefined
              : { y: metaY, opacity: metaOpacity }
          }
          className="mt-4 flex items-start justify-between gap-4 border-b border-white/15 pb-4"
        >
          <div className="space-y-1">
            <h3
              style={{ color: hovered ? dominant : undefined }}
              className="text-lg font-medium tracking-[-0.01em] text-[#F4F0E8] transition-colors duration-300"
            >
              {work.title}
            </h3>
            <p className="text-sm text-[#A7B1C8]">
              {work.medium}, {work.dimensions}
            </p>
            {work.series && (
              <p className="text-[11px] uppercase tracking-[0.14em] text-[#A7B1C8]/80">
                Series: {work.series}
              </p>
            )}
          </div>

          <div className="flex shrink-0 flex-col items-end gap-1.5 text-right">
            <span className="text-[11px] font-medium uppercase tracking-[0.14em] tabular-nums text-[#A7B1C8]">
              {work.year}
            </span>
            <span
              style={
                work.status === "Available"
                  ? { borderColor: dominant, color: dominant }
                  : undefined
              }
              className="border border-white/20 px-2 py-0.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#A7B1C8]"
            >
              {work.status}
            </span>
          </div>
        </motion.div>
      </button>
    </motion.article>
  );
}
