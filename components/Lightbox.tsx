"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useSafeReducedMotion as useReducedMotion } from "@/hooks/useSafeReducedMotion";
import type { Artwork } from "@/data/works";
import { EASINGS, SPRINGS } from "@/motion.config";
import { useAtelier } from "@/components/AtelierContext";

interface LightboxProps {
  work: Artwork | null;
  onClose: () => void;
}

const SHOT_LABELS = ["Full Work", "Detail Study", "Installation View"];
const SLIDESHOW_INTERVAL_MS = 4500;

export function Lightbox({ work, onClose }: LightboxProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [slideDir, setSlideDir] = useState(1);
  const [zoom, setZoom] = useState(1);
  const [slideshowPlaying, setSlideshowPlaying] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const { setCursorState, setCursorColor } = useAtelier();

  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const touchStartX = useRef<number | null>(null);
  const pinchStartDist = useRef<number | null>(null);
  const pinchStartZoom = useRef<number>(1);

  useEffect(() => {
    setActiveIndex(0);
    setSlideDir(1);
    setZoom(1);
    setSlideshowPlaying(false);
  }, [work]);

  useEffect(() => {
    if (!work) return;
    setCursorState(zoom > 1 ? "drag" : "default");
    setCursorColor(work.colors.dominant);
    return () => {
      setCursorState("default");
      setCursorColor(null);
    };
  }, [work, zoom, setCursorState, setCursorColor]);

  const totalImages = work?.gallery.length ?? 0;

  const showPrev = useCallback(() => {
    if (totalImages <= 1) return;
    setSlideDir(-1);
    setZoom(1);
    setActiveIndex((prev) => (prev - 1 + totalImages) % totalImages);
  }, [totalImages]);

  const showNext = useCallback(() => {
    if (totalImages <= 1) return;
    setSlideDir(1);
    setZoom(1);
    setActiveIndex((prev) => (prev + 1) % totalImages);
  }, [totalImages]);

  // Auto-advance slideshow when Play Slideshow is enabled and not zoomed in
  useEffect(() => {
    if (!work || !slideshowPlaying || totalImages <= 1 || zoom > 1) return;
    const timer = setInterval(() => {
      setSlideDir(1);
      setActiveIndex((prev) => (prev + 1) % totalImages);
    }, SLIDESHOW_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [work, slideshowPlaying, totalImages, zoom]);

  useEffect(() => {
    if (!work) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        setSlideshowPlaying(false);
        showPrev();
        return;
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        setSlideshowPlaying(false);
        showNext();
        return;
      }
      if (event.key === "Tab" && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [work, onClose, showPrev, showNext]);

  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length === 2) {
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      pinchStartDist.current = Math.hypot(dx, dy);
      pinchStartZoom.current = zoom;
      return;
    }
    if (zoom === 1) {
      touchStartX.current = e.touches[0]?.clientX ?? null;
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (e.touches.length === 2 && pinchStartDist.current) {
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      const dist = Math.hypot(dx, dy);
      const nextZoom = Math.min(
        2.6,
        Math.max(1, (dist / pinchStartDist.current) * pinchStartZoom.current)
      );
      setZoom(nextZoom);
    }
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    pinchStartDist.current = null;
    if (touchStartX.current === null || zoom > 1) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = touchStartX.current - endX;
    if (Math.abs(delta) > 45) {
      setSlideshowPlaying(false);
      if (delta > 0) showNext();
      else showPrev();
    }
    touchStartX.current = null;
  };

  const currentSrc = work?.gallery[activeIndex] ?? work?.cover ?? "";
  const shotLabel = SHOT_LABELS[activeIndex] ?? `Studio View ${activeIndex + 1}`;
  const dominant = work?.colors.dominant ?? "#2A8FC9";

  return (
    <AnimatePresence>
      {work && (
        <motion.div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: EASINGS.out }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          style={{
            background: `radial-gradient(circle at 50% 45%, ${dominant}2E 0%, rgba(10,9,8,0.96) 72%)`,
          }}
          className="fixed inset-0 z-50 flex flex-col justify-between p-4 text-[#F4F0E8] backdrop-blur-[12px] sm:p-8"
        >
          {/* Top bar with Play Slideshow toggle, Zoom, and Close */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/15 pb-4">
            <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.14em] text-[#B8B0A6]">
              <span
                aria-hidden="true"
                style={{ backgroundColor: dominant }}
                className="h-2 w-2 rounded-full"
              />
              <span>{work.category}</span>
              <span aria-hidden="true">·</span>
              <span>{shotLabel}</span>
              {totalImages > 1 && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums text-[#F4F0E8]">
                    {activeIndex + 1} / {totalImages}
                  </span>
                </>
              )}
              <span className="hidden text-[#B8B0A6] sm:inline">
                · Double-click to {zoom > 1 ? "reset" : "inspect brushwork"}
              </span>
            </div>

            <div className="flex items-center gap-2">
              {totalImages > 1 && (
                <button
                  type="button"
                  onClick={() => {
                    setZoom(1);
                    setSlideshowPlaying((p) => !p);
                  }}
                  aria-pressed={slideshowPlaying}
                  style={
                    slideshowPlaying
                      ? { borderColor: dominant, color: dominant }
                      : undefined
                  }
                  className="border border-white/20 px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#F4F0E8] transition-colors hover:border-white/60"
                >
                  {slideshowPlaying ? "Pause Slideshow" : "Play Slideshow"}
                </button>
              )}

              <button
                type="button"
                onClick={() => {
                  setSlideshowPlaying(false);
                  setZoom((z) => (z > 1 ? 1 : 2));
                }}
                aria-label={zoom > 1 ? "Reset zoom" : "Zoom in on brushwork"}
                className="border border-white/20 px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#F4F0E8] transition-colors hover:border-white/60"
              >
                {zoom > 1 ? "1×" : "Zoom 2×"}
              </button>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="Close lightbox"
                className="border border-white/25 px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#F4F0E8] transition-colors hover:bg-[#F4F0E8] hover:text-[#0F0E0D]"
              >
                Close (Esc)
              </button>
            </div>
          </div>

          {/* Main artwork viewport with shared-element FLIP + focus-zoom cross-dissolve */}
          <div
            onClick={(e) => {
              if (e.target === e.currentTarget) onClose();
            }}
            className="relative my-4 flex flex-1 items-center justify-center overflow-hidden"
          >
            {totalImages > 1 && (
              <button
                type="button"
                onClick={() => {
                  setSlideshowPlaying(false);
                  showPrev();
                }}
                aria-label="Previous image"
                className="absolute left-0 top-1/2 z-20 -translate-y-1/2 border border-white/20 bg-black/60 px-3.5 py-3 text-sm text-[#F4F0E8] transition-colors hover:border-white/60 sm:left-2"
              >
                ←
              </button>
            )}

            <motion.div
              layoutId={
                activeIndex === 0 && !prefersReducedMotion
                  ? `artwork-frame-${work.id}`
                  : undefined
              }
              transition={SPRINGS.flip}
              onDoubleClick={() => {
                setSlideshowPlaying(false);
                setZoom((z) => (z > 1 ? 1 : 2));
              }}
              className="relative h-full w-full max-w-5xl overflow-hidden"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={currentSrc}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : {
                          opacity: 0,
                          x: slideDir * 36,
                          scale: 1.05,
                          filter: "blur(8px)",
                        }
                  }
                  animate={{
                    opacity: 1,
                    x: 0,
                    scale: 1,
                    filter: "blur(0px)",
                  }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : {
                          opacity: 0,
                          x: slideDir * -36,
                          scale: 0.98,
                          filter: "blur(6px)",
                        }
                  }
                  transition={{ duration: 0.55, ease: EASINGS.out }}
                  drag={zoom > 1}
                  dragConstraints={{
                    left: -280,
                    right: 280,
                    top: -220,
                    bottom: 220,
                  }}
                  dragElastic={0.08}
                  style={{ scale: zoom }}
                  className="relative h-full w-full transition-transform duration-300 ease-gallery"
                >
                  <div
                    className={`relative h-full w-full ${
                      zoom === 1 && !prefersReducedMotion
                        ? "animate-ken-burns-card"
                        : ""
                    }`}
                  >
                    <Image
                      src={currentSrc}
                      alt={`${work.title} — ${shotLabel}, ${work.medium}, ${work.year}`}
                      fill
                      sizes="100vw"
                      placeholder="blur"
                      blurDataURL={work.blurDataURL}
                      className="pointer-events-none select-none object-contain"
                    />
                  </div>
                </motion.div>
              </AnimatePresence>
            </motion.div>

            {totalImages > 1 && (
              <button
                type="button"
                onClick={() => {
                  setSlideshowPlaying(false);
                  showNext();
                }}
                aria-label="Next image"
                className="absolute right-0 top-1/2 z-20 -translate-y-1/2 border border-white/20 bg-black/60 px-3.5 py-3 text-sm text-[#F4F0E8] transition-colors hover:border-white/60 sm:right-2"
              >
                →
              </button>
            )}
          </div>

          {/* Slideshow progress bar + caption & thumbnails */}
          <div className="space-y-3">
            {slideshowPlaying && totalImages > 1 && !prefersReducedMotion && (
              <div className="h-[2px] w-full overflow-hidden bg-white/15">
                <motion.div
                  key={`lb-prog-${activeIndex}`}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{
                    duration: SLIDESHOW_INTERVAL_MS / 1000,
                    ease: "linear",
                  }}
                  style={{ backgroundColor: dominant }}
                  className="h-full origin-left"
                />
              </div>
            )}

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.12, ease: EASINGS.out }}
              className="flex flex-col justify-between gap-4 border-t border-white/15 pt-4 sm:flex-row sm:items-end"
            >
              <div className="space-y-1">
                <h2
                  id="lightbox-title"
                  className="font-display text-2xl font-bold uppercase tracking-[-0.01em] text-[#F4F0E8] sm:text-3xl"
                >
                  {work.title}
                </h2>
                <p className="text-sm text-[#B8B0A6]">
                  {work.medium}, {work.dimensions} ·{" "}
                  <span className="tabular-nums">{work.year}</span> ·{" "}
                  <span className="text-[#F4F0E8]">{work.status}</span>
                </p>
                {work.series && (
                  <p className="text-[11px] uppercase tracking-[0.14em] text-[#B8B0A6]">
                    Series: {work.series}
                  </p>
                )}
              </div>

              {totalImages > 1 && (
                <div
                  className="flex items-center gap-2"
                  role="tablist"
                  aria-label="Artwork views"
                >
                  {work.gallery.map((src, idx) => (
                    <button
                      key={src}
                      type="button"
                      role="tab"
                      aria-selected={idx === activeIndex}
                      aria-label={`View ${SHOT_LABELS[idx] ?? idx + 1}`}
                      onClick={() => {
                        setSlideshowPlaying(false);
                        setSlideDir(idx >= activeIndex ? 1 : -1);
                        setZoom(1);
                        setActiveIndex(idx);
                      }}
                      style={
                        idx === activeIndex ? { borderColor: dominant } : undefined
                      }
                      className={`relative h-12 w-12 overflow-hidden border transition-all ${
                        idx === activeIndex
                          ? "opacity-100"
                          : "border-white/20 opacity-50 hover:opacity-85"
                      }`}
                    >
                      <Image
                        src={src}
                        alt=""
                        fill
                        sizes="48px"
                        className="object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
