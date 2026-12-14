"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { Artwork } from "@/data/works";

interface LightboxProps {
  work: Artwork | null;
  onClose: () => void;
}

const SHOT_LABELS = ["Full Work", "Detail Study", "Installation View"];

export function Lightbox({ work, onClose }: LightboxProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    setActiveIndex(0);
  }, [work]);

  const totalImages = work?.gallery.length ?? 0;

  const showPrev = useCallback(() => {
    if (totalImages <= 1) return;
    setActiveIndex((prev) => (prev - 1 + totalImages) % totalImages);
  }, [totalImages]);

  const showNext = useCallback(() => {
    if (totalImages <= 1) return;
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
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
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
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#141210]/95 p-4 text-[#F6F3EE] backdrop-blur-md sm:p-8"
        >
          {/* Top bar */}
          <div className="flex items-center justify-between gap-4 border-b border-[#F6F3EE]/15 pb-4">
            <div className="flex items-center gap-3 text-xs uppercase tracking-[0.16em] text-[#E6DDD2]/80">
              <span>{work.category}</span>
              <span aria-hidden="true">·</span>
              <span>{shotLabel}</span>
              {totalImages > 1 && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">
                    {activeIndex + 1} / {totalImages}
                  </span>
                </>
              )}
            </div>

            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label="Close lightbox"
              className="border border-[#F6F3EE]/30 px-3.5 py-1.5 text-xs font-medium uppercase tracking-[0.16em] text-[#F6F3EE] transition-colors hover:border-[#F6F3EE] hover:bg-[#F6F3EE] hover:text-[#141210]"
            >
              Close (Esc)
            </button>
          </div>

          {/* Main artwork viewport */}
          <div className="relative my-4 flex flex-1 items-center justify-center overflow-hidden">
            {totalImages > 1 && (
              <button
                type="button"
                onClick={showPrev}
                aria-label="Previous image"
                className="absolute left-0 top-1/2 z-20 -translate-y-1/2 border border-[#F6F3EE]/25 bg-[#141210]/70 px-3 py-3 text-sm text-[#F6F3EE] transition-colors hover:border-[#F6F3EE] hover:bg-[#141210] sm:left-2"
              >
                ←
              </button>
            )}

            <div className="relative h-full w-full max-w-5xl">
              <Image
                key={currentSrc}
                src={currentSrc}
                alt={`${work.title} — ${shotLabel}, ${work.medium}, ${work.year}`}
                fill
                sizes="100vw"
                placeholder="blur"
                blurDataURL={work.blurDataURL}
                className="object-contain"
              />
            </div>

            {totalImages > 1 && (
              <button
                type="button"
                onClick={showNext}
                aria-label="Next image"
                className="absolute right-0 top-1/2 z-20 -translate-y-1/2 border border-[#F6F3EE]/25 bg-[#141210]/70 px-3 py-3 text-sm text-[#F6F3EE] transition-colors hover:border-[#F6F3EE] hover:bg-[#141210] sm:right-2"
              >
                →
              </button>
            )}
          </div>

          {/* Bottom caption + gallery thumbnails */}
          <div className="flex flex-col justify-between gap-4 border-t border-[#F6F3EE]/15 pt-4 sm:flex-row sm:items-end">
            <div className="space-y-1">
              <h2
                id="lightbox-title"
                className="font-display text-2xl font-semibold uppercase tracking-[0.01em] text-[#F6F3EE] sm:text-3xl"
              >
                {work.title}
              </h2>
              <p className="text-sm text-[#E6DDD2]/85">
                {work.medium}, {work.dimensions} · {work.year} ·{" "}
                <span className="text-[#F6F3EE]">{work.status}</span>
              </p>
              {work.series && (
                <p className="text-xs uppercase tracking-[0.14em] text-[#E6DDD2]/65">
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
                    onClick={() => setActiveIndex(idx)}
                    className={`relative h-12 w-12 overflow-hidden border transition-opacity ${
                      idx === activeIndex
                        ? "border-[#F6F3EE] opacity-100"
                        : "border-[#F6F3EE]/25 opacity-55 hover:opacity-85"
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
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
