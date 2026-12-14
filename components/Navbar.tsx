"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { EASINGS } from "@/motion.config";
import { ARTIST_PROFILE } from "@/data/artist";
import { useAtelier } from "@/components/AtelierContext";

const MenuOverlay = dynamic(
  () =>
    import("@/components/motion/MenuOverlay").then((m) => m.MenuOverlay),
  { ssr: false }
);

const SECTION_LABELS: Record<string, string> = {
  top: "00 · Intro",
  "title-block": "01 · Painter",
  gallery: "02 · Gallery",
  practice: "03 · Practice",
  studio: "04 · Studio",
  press: "05 · Press",
  contact: "06 · Contact",
};

export function Navbar() {
  const { activeSection, isDarkSection, preloaderDone } = useAtelier();
  const prefersReducedMotion = useReducedMotion();
  const [hiddenOnScroll, setHiddenOnScroll] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const lastYRef = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 48);
      if (y > 140 && y > lastYRef.current + 6) {
        setHiddenOnScroll(true);
      } else if (y < lastYRef.current - 6 || y <= 140) {
        setHiddenOnScroll(false);
      }
      lastYRef.current = y;
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isHeroTop = !scrolled;
  const lightText = isHeroTop || isDarkSection;

  return (
    <>
      <motion.header
        initial={prefersReducedMotion ? false : { opacity: 0, y: -12 }}
        animate={
          !preloaderDone
            ? { opacity: 0, y: -12 }
            : hiddenOnScroll && !menuOpen
            ? { opacity: 1, y: "-100%" }
            : { opacity: 1, y: "0%" }
        }
        transition={{
          duration: 0.4,
          delay: preloaderDone && !scrolled ? 0.35 : 0,
          ease: EASINGS.out,
        }}
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-500 ${
          isHeroTop
            ? "bg-transparent text-fg-light"
            : isDarkSection
            ? "border-b border-border-dark bg-bg-dark/85 text-fg-light backdrop-blur-md"
            : "border-b border-border bg-bg/85 text-fg backdrop-blur-md"
        }`}
      >
        <nav
          aria-label="Primary"
          className="mx-auto flex h-16 max-w-container items-center justify-between px-6 md:px-12"
        >
          <a
            href="#top"
            className="font-display text-xl font-bold uppercase tracking-[0.06em] transition-opacity hover:opacity-75"
          >
            {ARTIST_PROFILE.brandName}
          </a>

          <div className="flex items-center gap-6">
            <span
              className={`hidden text-[11px] font-medium uppercase tracking-[0.16em] tabular-nums sm:inline-block ${
                lightText ? "text-fg-light/70" : "text-muted"
              }`}
            >
              {SECTION_LABELS[activeSection] ?? "Mathewos Atelier"}
            </span>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-label="Open navigation menu"
              className={`btn-sweep inline-flex min-h-[40px] items-center gap-2.5 border px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.18em] transition-colors ${
                lightText
                  ? "border-fg-light/35 text-fg-light hover:border-accent"
                  : "border-border text-fg hover:border-accent hover:text-fg-light"
              }`}
            >
              <span>Menu</span>
              <span aria-hidden="true" className="text-xs leading-none">
                ≡
              </span>
            </button>
          </div>
        </nav>
      </motion.header>

      {menuOpen && (
        <MenuOverlay
          open={menuOpen}
          onClose={() => setMenuOpen(false)}
          activeSection={activeSection}
        />
      )}
    </>
  );
}
