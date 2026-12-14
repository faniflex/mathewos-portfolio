"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { Artwork } from "@/data/works";
import { EASINGS, SPRINGS } from "@/motion.config";
import { useAtelier } from "@/components/AtelierContext";

interface LightboxProps {
  work: Artwork | null;
  onClose: () => void;
}

const SHOT_LABELS = ["Full Work", "Detail Study", "Installation View"];

export function Lightbox({ work, onClose }: LightboxProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [slideDir, setSlideDir] = useState(1);
  const [zoom, setZoom] = useState(1);
  const prefersReducedMotion = useReducedMotion();
  const { setCursorState } = useAtelier();

  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const touchStartX = useRef<number | null>(null);
  const pinchStartDist = useRef<number | null>(null);
  const pinchStartZoom = useRef<number>(1);

  useEffect(() => {
    setActiveIndex(0);
    setSlideDir(1);
    setZoom(1);
  }, [work]);

  useEffect(() => {
    if (!work) return;
    setCursorState(zoom > 1 ? "drag" : "default");
    return () => setCursorState("default");
  }, [work, zoom, setCursorState]);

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
        showPrev();
        return;
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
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
      const nextZoom = Math.min(2.6, Math.max(1, (dist / pinchStartDist.current) * pinchStartZoom.current));
      setZoom(nextZoom);
    }
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    pinchStartDist.current = null;
    if (touchStartX.current === null || zoom > 1) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = touchStartX.current - endX;
    if (Math.abs(delta) > 45) {
      if (delta > 0) showNext();
      else showPrev();
    }
    touchStartX.current = null;
  };

  const currentSrc = work?.gallery[activeIndex] ?? work?.cover ?? "";
  const shotLabel = SHOT_LABELS[activeIndex] ?? `Studio View ${activeIndex + 1}`;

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
          transition={{ duration: 0.35, ease: EASINGS.out }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[rgba(10,9,8,0.96)] p-4 text-fg-light backdrop-blur-[12px] sm:p-8"
        >
          {/* Top bar */}
          <div className="flex items-center justify-between gap-4 border-b border-border-dark pb-4">
            <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.14em] text-muted-dark">
              <span>{work.category}</span>
              <span aria-hidden="true">·</span>
              <span>{shotLabel}</span>
              {totalImages > 1 && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums text-fg-light">
                    {activeIndex + 1} / {totalImages}
                  </span>
                </>
              )}
              <span className="hidden text-muted-dark sm:inline">
                · Double-click to {zoom > 1 ? "reset" : "inspect brushwork"}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setZoom((z) => (z > 1 ? 1 : 2))}
                aria-label={zoom > 1 ? "Reset zoom" : "Zoom in on brushwork"}
                className="border border-border-dark px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-fg-light transition-colors hover:border-accent hover:text-accent"
              >
                {zoom > 1 ? "1×" : "Zoom 2×"}
              </button>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="Close lightbox"
                className="border border-border-dark px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-fg-light transition-colors hover:border-fg-light hover:bg-fg-light hover:text-bg-dark"
              >
                Close (Esc)
              </button>
            </div>
          </div>

          {/* Main artwork viewport with shared-element FLIP on cover + zoom/pan */}
          <div
            onClick={(e) => {
              if (e.target === e.currentTarget) onClose();
            }}
            className="relative my-4 flex flex-1 items-center justify-center overflow-hidden"
          >
            {totalImages > 1 && (
              <button
                type="button"
                onClick={showPrev}
                aria-label="Previous image"
                className="absolute left-0 top-1/2 z-20 -translate-y-1/2 border border-border-dark bg-bg-dark/80 px-3.5 py-3 text-sm text-fg-light transition-colors hover:border-accent hover:text-accent sm:left-2"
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
              onDoubleClick={() => setZoom((z) => (z > 1 ? 1 : 2))}
              className="relative h-full w-full max-w-5xl overflow-hidden"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={currentSrc}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, x: slideDir * 40 }
                  }
                  animate={{ opacity: 1, x: 0 }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, x: slideDir * -40 }
                  }
                  transition={{ duration: 0.35, ease: EASINGS.out }}
                  drag={zoom > 1}
                  dragConstraints={{ left: -280, right: 280, top: -220, bottom: 220 }}
                  dragElastic={0.08}
                  style={{ scale: zoom }}
                  className="relative h-full w-full transition-transform duration-300 ease-gallery"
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
                </motion.div>
              </AnimatePresence>
            </motion.div>

            {totalImages > 1 && (
              <button
                type="button"
                onClick={showNext}
                aria-label="Next image"
                className="absolute right-0 top-1/2 z-20 -translate-y-1/2 border border-border-dark bg-bg-dark/80 px-3.5 py-3 text-sm text-fg-light transition-colors hover:border-accent hover:text-accent sm:right-2"
              >
                →
              </button>
            )}
          </div>

          {/* Animated caption block + thumbnail strip */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.12, ease: EASINGS.out }}
            className="flex flex-col justify-between gap-4 border-t border-border-dark pt-4 sm:flex-row sm:items-end"
          >
            <div className="space-y-1">
              <h2
                id="lightbox-title"
                className="font-display text-2xl font-bold uppercase tracking-[-0.01em] text-fg-light sm:text-3xl"
              >
                {work.title}
              </h2>
              <p className="text-sm text-muted-dark">
                {work.medium}, {work.dimensions} ·{" "}
                <span className="tabular-nums">{work.year}</span> ·{" "}
                <span className="text-fg-light">{work.status}</span>
              </p>
              {work.series && (
                <p className="text-[11px] uppercase tracking-[0.14em] text-muted-dark">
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
                      setSlideDir(idx >= activeIndex ? 1 : -1);
                      setZoom(1);
                      setActiveIndex(idx);
                    }}
                    className={`relative h-12 w-12 overflow-hidden border transition-all ${
                      idx === activeIndex
                        ? "border-accent opacity-100"
                        : "border-border-dark opacity-50 hover:opacity-85"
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
        </motion.div>
      )}
    </AnimatePresence>
  );
}
