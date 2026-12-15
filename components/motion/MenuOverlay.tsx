"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useSafeReducedMotion as useReducedMotion } from "@/hooks/useSafeReducedMotion";
import { EASINGS, STAGGERS } from "@/motion.config";
import { WORKS } from "@/data/works";
import { ARTIST_PROFILE } from "@/data/artist";
import { PIGMENTS } from "@/timeline.config";

interface MenuOverlayProps {
  open: boolean;
  onClose: () => void;
  activeSection: string;
}

const MENU_ITEMS = [
  {
    id: "top",
    href: "#top",
    num: "00",
    label: "Introduction",
    pigment: PIGMENTS.ochre,
    preview: "/hero.jpg",
  },
  {
    id: "title-block",
    href: "#title-block",
    num: "01",
    label: "The Painter",
    pigment: PIGMENTS.burntSienna,
    preview: "/portrait.webp",
  },
  {
    id: "gallery",
    href: "#gallery",
    num: "02",
    label: "The Gallery",
    pigment: PIGMENTS.cerulean,
    preview: WORKS[0].cover,
  },
  {
    id: "practice",
    href: "#practice",
    num: "03",
    label: "Studio Practice",
    pigment: PIGMENTS.viridian,
    preview: WORKS[1].cover,
  },
  {
    id: "studio",
    href: "#studio",
    num: "04",
    label: "In The Studio",
    pigment: PIGMENTS.cadmiumYellow,
    preview: "/studio.webp",
  },
  {
    id: "press",
    href: "#press",
    num: "06",
    label: "Featured In",
    pigment: PIGMENTS.ultramarine,
    preview: WORKS[4].cover,
  },
  {
    id: "contact",
    href: "#contact",
    num: "07",
    label: "Collaborate",
    pigment: PIGMENTS.alizarin,
    preview: WORKS[7].cover,
  },
];

// 3 stacked circles in different pigments, final layer is menu background
const WIPE_LAYERS = [
  { color: PIGMENTS.cadmiumRed, delay: 0 },
  { color: PIGMENTS.cerulean, delay: 0.12 },
  { color: "#0F0E0D", delay: 0.24 },
];

export function MenuOverlay({ open, onClose, activeSection }: MenuOverlayProps) {
  const prefersReducedMotion = useReducedMotion();
  const [hoveredIdx, setHoveredIdx] = useState<number>(2);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  const activeItem = MENU_ITEMS[hoveredIdx] ?? MENU_ITEMS[2];

  return (
    <AnimatePresence>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation menu"
          className="fixed inset-0 z-[90] overflow-hidden"
        >
          {/* 3-layer multicolor circle wipe */}
          {!prefersReducedMotion &&
            WIPE_LAYERS.slice(0, 2).map((layer) => (
              <motion.div
                key={layer.color}
                aria-hidden="true"
                initial={{ clipPath: "circle(0% at 95% 5%)" }}
                animate={{ clipPath: "circle(150% at 95% 5%)" }}
                exit={{ clipPath: "circle(0% at 95% 5%)" }}
                transition={{
                  duration: 1.0,
                  delay: layer.delay,
                  ease: EASINGS.inOut,
                }}
                style={{ backgroundColor: layer.color }}
                className="pointer-events-none absolute inset-0"
              />
            ))}

          <motion.div
            initial={
              prefersReducedMotion
                ? { opacity: 0 }
                : { clipPath: "circle(0% at 95% 5%)" }
            }
            animate={
              prefersReducedMotion
                ? { opacity: 1 }
                : { clipPath: "circle(150% at 95% 5%)" }
            }
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { clipPath: "circle(0% at 95% 5%)" }
            }
            transition={{
              duration: prefersReducedMotion ? 0.25 : 1.0,
              delay: prefersReducedMotion ? 0 : 0.24,
              ease: EASINGS.inOut,
            }}
            className="relative flex h-full w-full flex-col justify-between overflow-y-auto bg-[#0F0E0D] p-6 text-[#F4F0E8] md:p-12"
          >
            {/* Top header */}
            <div className="mx-auto flex w-full max-w-container items-center justify-between">
              <span className="font-display text-xl font-bold uppercase tracking-[0.06em]">
                {ARTIST_PROFILE.brandName}
              </span>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                className="min-h-[48px] border border-white/20 px-5 py-2 text-xs font-medium uppercase tracking-[0.18em] text-[#F4F0E8] transition-colors hover:border-[#E3A72F] hover:text-[#E3A72F]"
              >
                Close ×
              </button>
            </div>

            {/* Menu links left, matching painting thumbnail right */}
            <div className="mx-auto my-8 grid w-full max-w-container grid-cols-1 items-center gap-12 lg:grid-cols-12">
              <nav aria-label="Full screen navigation" className="lg:col-span-7">
                <ul className="divide-y divide-white/15 border-y border-white/15">
                  {MENU_ITEMS.map((item, idx) => {
                    const isCurrent = activeSection === item.id;
                    const isHovered = hoveredIdx === idx;
                    return (
                      <li key={item.id} className="overflow-hidden">
                        <motion.a
                          href={item.href}
                          onClick={onClose}
                          onMouseEnter={() => setHoveredIdx(idx)}
                          initial={
                            prefersReducedMotion
                              ? { opacity: 0 }
                              : { y: "100%", opacity: 0 }
                          }
                          animate={{ y: "0%", opacity: 1 }}
                          transition={{
                            duration: 0.8,
                            delay: 0.35 + idx * STAGGERS.line * 0.7,
                            ease: EASINGS.expo,
                          }}
                          style={{
                            color: isHovered ? item.pigment : undefined,
                          }}
                          className="group flex min-h-[56px] items-baseline justify-between gap-4 py-3.5 transition-colors duration-300 sm:py-4"
                        >
                          <div className="flex items-baseline gap-5">
                            <span
                              style={{
                                color: isHovered ? item.pigment : undefined,
                              }}
                              className="font-display text-2xl font-semibold tabular-nums text-[#A69E94] transition-colors sm:text-3xl"
                            >
                              {item.num}
                            </span>
                            <span className="font-display text-3xl font-bold uppercase tracking-[-0.02em] sm:text-5xl">
                              {item.label}
                            </span>
                          </div>
                          <span
                            style={{
                              color: isCurrent || isHovered ? item.pigment : undefined,
                            }}
                            className="text-[11px] uppercase tracking-[0.18em] text-[#A69E94]"
                          >
                            {isCurrent ? "Active" : "↗"}
                          </span>
                        </motion.a>
                      </li>
                    );
                  })}
                </ul>
              </nav>

              <div className="hidden lg:col-span-5 lg:flex lg:flex-col lg:items-end">
                <div
                  style={{
                    boxShadow: `0 30px 70px -20px ${activeItem.pigment}66`,
                    borderColor: `${activeItem.pigment}66`,
                  }}
                  className="relative aspect-[4/5] w-full max-w-[380px] overflow-hidden border bg-[#191715] transition-all duration-500"
                >
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeItem.preview}
                      initial={{ opacity: 0, scale: 1.04 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.45, ease: EASINGS.out }}
                      className="relative h-full w-full"
                    >
                      <Image
                        src={activeItem.preview}
                        alt="Selected atelier work preview"
                        fill
                        sizes="380px"
                        className="object-cover"
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>
                <p className="mt-4 text-xs uppercase tracking-[0.18em] text-[#A69E94]">
                  {ARTIST_PROFILE.location}
                </p>
              </div>
            </div>

            {/* Bottom contact strip */}
            <div className="mx-auto flex w-full max-w-container flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-6 text-xs uppercase tracking-[0.16em] text-[#A69E94]">
              <a
                href={`mailto:${ARTIST_PROFILE.contact.email}`}
                className="transition-colors hover:text-[#F4F0E8]"
              >
                {ARTIST_PROFILE.contact.email}
              </a>
              <div className="flex gap-6">
                <a
                  href={ARTIST_PROFILE.contact.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#F4F0E8]"
                >
                  Instagram
                </a>
                <a
                  href={ARTIST_PROFILE.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#F4F0E8]"
                >
                  LinkedIn
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
