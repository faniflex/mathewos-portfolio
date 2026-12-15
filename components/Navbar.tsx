"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { useSafeReducedMotion as useReducedMotion } from "@/hooks/useSafeReducedMotion";
import { EASINGS } from "@/motion.config";
import { ARTIST_PROFILE } from "@/data/artist";
import { SECTION_THEMES } from "@/sections.theme";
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
  marquee: "05 · Collaborations",
  press: "06 · Press",
  contact: "07 · Contact",
};

export function Navbar() {
  const { activeSection, isDarkSection, activeAccent, preloaderDone } =
    useAtelier();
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
  const theme = SECTION_THEMES[activeSection] ?? SECTION_THEMES.top;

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
          duration: 0.45,
          delay: preloaderDone && !scrolled ? 0.35 : 0,
          ease: EASINGS.out,
        }}
        style={
          isHeroTop
            ? undefined
            : {
                backgroundColor: `${theme.bg}DD`,
                borderColor: theme.line,
                color: theme.fg,
              }
        }
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-700 ${
          isHeroTop
            ? "bg-transparent text-fg-light"
            : "border-b backdrop-blur-md"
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
            <span className="hidden items-center gap-2 text-[11px] font-medium uppercase tracking-[0.16em] tabular-nums opacity-75 sm:inline-flex">
              <span
                aria-hidden="true"
                style={{ backgroundColor: activeAccent }}
                className="h-2 w-2 rounded-full transition-colors duration-500"
              />
              {SECTION_LABELS[activeSection] ?? "Mathewos Atelier"}
            </span>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-label="Open navigation menu"
              style={
                { "--btn-pigment": activeAccent } as React.CSSProperties
              }
              className={`btn-sweep inline-flex min-h-[40px] items-center gap-2.5 border px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.18em] transition-colors ${
                lightText
                  ? "border-white/30 text-fg-light hover:border-transparent"
                  : "border-current/25 text-current hover:border-transparent hover:text-fg-light"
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
