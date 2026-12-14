"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { DURATIONS, EASINGS, STAGGERS } from "@/motion.config";
import { WORKS } from "@/data/works";
import { ARTIST_PROFILE } from "@/data/artist";

interface MenuOverlayProps {
  open: boolean;
  onClose: () => void;
  activeSection: string;
}

const MENU_ITEMS = [
  { id: "top", href: "#top", num: "00", label: "Introduction", preview: "/hero.jpg" },
  {
    id: "title-block",
    href: "#title-block",
    num: "01",
    label: "The Painter",
    preview: "/portrait.webp",
  },
  {
    id: "gallery",
    href: "#gallery",
    num: "02",
    label: "The Gallery",
    preview: WORKS[0].cover,
  },
  {
    id: "practice",
    href: "#practice",
    num: "03",
    label: "Studio Practice",
    preview: WORKS[2].cover,
  },
  {
    id: "studio",
    href: "#studio",
    num: "04",
    label: "In The Studio",
    preview: "/studio.webp",
  },
  {
    id: "press",
    href: "#press",
    num: "05",
    label: "Featured In",
    preview: WORKS[3].cover,
  },
  {
    id: "contact",
    href: "#contact",
    num: "06",
    label: "Collaborate",
    preview: WORKS[7].cover,
  },
];

export function MenuOverlay({ open, onClose, activeSection }: MenuOverlayProps) {
  const prefersReducedMotion = useReducedMotion();
  const [hoveredPreview, setHoveredPreview] = useState(MENU_ITEMS[2].preview);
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

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation menu"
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
            duration: prefersReducedMotion ? 0.25 : DURATIONS.menuReveal,
            ease: EASINGS.inOut,
          }}
          className="fixed inset-0 z-[90] flex flex-col justify-between overflow-y-auto bg-bg-dark p-6 text-fg-light md:p-12"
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
              className="min-h-[48px] border border-border-dark px-5 py-2 text-xs font-medium uppercase tracking-[0.18em] text-fg-light transition-colors hover:border-accent hover:text-accent"
            >
              Close ×
            </button>
          </div>

          {/* Menu grid: links left, swapping painting thumbnail right */}
          <div className="mx-auto my-8 grid w-full max-w-container grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <nav aria-label="Full screen navigation" className="lg:col-span-7">
              <ul className="divide-y divide-border-dark border-y border-border-dark">
                {MENU_ITEMS.map((item, idx) => {
                  const isCurrent = activeSection === item.id;
                  return (
                    <li key={item.id} className="overflow-hidden">
                      <motion.a
                        href={item.href}
                        onClick={onClose}
                        onMouseEnter={() => setHoveredPreview(item.preview)}
                        initial={
                          prefersReducedMotion
                            ? { opacity: 0 }
                            : { y: "100%", opacity: 0 }
                        }
                        animate={{ y: "0%", opacity: 1 }}
                        transition={{
                          duration: 0.7,
                          delay: 0.22 + idx * STAGGERS.line * 0.7,
                          ease: EASINGS.expo,
                        }}
                        className="group flex min-h-[56px] items-baseline justify-between gap-4 py-3.5 transition-colors hover:text-accent sm:py-4"
                      >
                        <div className="flex items-baseline gap-5">
                          <span className="font-display text-2xl font-semibold tabular-nums text-muted-dark transition-colors group-hover:text-accent sm:text-3xl">
                            {item.num}
                          </span>
                          <span className="font-display text-3xl font-bold uppercase tracking-[-0.02em] sm:text-5xl">
                            {item.label}
                          </span>
                        </div>
                        <span
                          className={`text-[11px] uppercase tracking-[0.18em] ${
                            isCurrent ? "text-accent" : "text-muted-dark"
                          }`}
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
              <div className="relative aspect-[4/5] w-full max-w-[380px] overflow-hidden border border-border-dark bg-surface-dark">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={hoveredPreview}
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4, ease: EASINGS.out }}
                    className="relative h-full w-full"
                  >
                    <Image
                      src={hoveredPreview}
                      alt="Selected atelier work preview"
                      fill
                      sizes="380px"
                      className="object-cover"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
              <p className="mt-4 text-xs uppercase tracking-[0.18em] text-muted-dark">
                {ARTIST_PROFILE.location}
              </p>
            </div>
          </div>

          {/* Bottom contact strip */}
          <div className="mx-auto flex w-full max-w-container flex-wrap items-center justify-between gap-4 border-t border-border-dark pt-6 text-xs uppercase tracking-[0.16em] text-muted-dark">
            <a
              href={`mailto:${ARTIST_PROFILE.contact.email}`}
              className="transition-colors hover:text-fg-light"
            >
              {ARTIST_PROFILE.contact.email}
            </a>
            <div className="flex gap-6">
              <a
                href={ARTIST_PROFILE.contact.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-fg-light"
              >
                Instagram
              </a>
              <a
                href={ARTIST_PROFILE.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-fg-light"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
