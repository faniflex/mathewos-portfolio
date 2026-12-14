"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ARTIST_PROFILE } from "@/data/artist";
import { WORKS } from "@/data/works";
import { ArtistBio } from "@/components/ArtistBio";
import { SplitText } from "@/components/motion/SplitText";
import { SectionTheme } from "@/components/SectionTheme";
import { useAtelier } from "@/components/AtelierContext";
import { DURATIONS, EASINGS } from "@/motion.config";
import { INTRO_TIMELINE, PIGMENTS, t } from "@/timeline.config";

const HERO_BLUR =
  "data:image/svg+xml;base64," +
  Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="9"><rect width="16" height="9" fill="#2A1F1B"/></svg>`
  ).toString("base64");

const HERO_SLIDES = [
  {
    src: "/hero.jpg",
    alt: "Signature large-scale oil painting by Mathewos Atelier on studio wall",
    label: "Atelier Showcase",
    glow: PIGMENTS.ochre,
    blur: HERO_BLUR,
  },
  {
    src: WORKS[0].cover,
    alt: `${WORKS[0].title}, ${WORKS[0].medium}, ${WORKS[0].year}`,
    label: WORKS[0].title,
    glow: WORKS[0].colors.dominant,
    blur: WORKS[0].blurDataURL,
  },
  {
    src: WORKS[4].cover,
    alt: `${WORKS[4].title}, ${WORKS[4].medium}, ${WORKS[4].year}`,
    label: WORKS[4].title,
    glow: WORKS[4].colors.dominant,
    blur: WORKS[4].blurDataURL,
  },
  {
    src: WORKS[7].cover,
    alt: `${WORKS[7].title}, ${WORKS[7].medium}, ${WORKS[7].year}`,
    label: WORKS[7].title,
    glow: WORKS[7].colors.dominant,
    blur: WORKS[7].blurDataURL,
  },
];

const SLIDE_DURATION_MS = 6500;

export function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { preloaderDone } = useAtelier();
  const [slideIdx, setSlideIdx] = useState(0);
  const [tabHidden, setTabHidden] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-8%"]);

  useEffect(() => {
    const onVis = () => setTabHidden(document.visibilityState === "hidden");
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  useEffect(() => {
    if (!preloaderDone || prefersReducedMotion || tabHidden) return;
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_DURATION_MS);
    return () => clearInterval(timer);
  }, [preloaderDone, prefersReducedMotion, tabHidden]);

  const activeSlide = HERO_SLIDES[slideIdx];

  return (
    <section
      id="top"
      ref={containerRef}
      aria-label="Introduction"
      className="relative min-h-[135svh] bg-[#0F0E0D] text-fg-light"
    >
      <div className="sticky top-0 flex h-[100svh] w-full flex-col justify-end overflow-hidden">
        <SectionTheme themeKey="top" className="absolute inset-0">
          {/* Dynamic ambient glow shifting to complement the active hero painting */}
          {!prefersReducedMotion && (
            <div
              aria-hidden="true"
              style={{
                background: `radial-gradient(circle at 62% 38%, ${activeSlide.glow}55 0%, transparent 62%)`,
              }}
              className="pointer-events-none absolute inset-0 z-[1] transition-all duration-[1400ms] ease-out mix-blend-screen"
            />
          )}

          {/* Living Canvas cross-dissolve + focus-zoom + Ken Burns pan */}
          <motion.div
            initial={prefersReducedMotion ? false : { scale: 1.22, opacity: 0.4 }}
            animate={
              preloaderDone
                ? { scale: 1, opacity: 1 }
                : { scale: 1.22, opacity: 0.4 }
            }
            transition={{
              duration: t(INTRO_TIMELINE.heroDuration),
              ease: EASINGS.out,
            }}
            style={prefersReducedMotion ? undefined : { y: bgY }}
            className="absolute inset-0"
          >
            <AnimatePresence mode="sync" initial={false}>
              <motion.div
                key={activeSlide.src}
                initial={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : {
                        opacity: 0,
                        scale: 1.07,
                        filter: "blur(10px)",
                      }
                }
                animate={{
                  opacity: 1,
                  scale: 1,
                  filter: "blur(0px)",
                }}
                exit={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : {
                        opacity: 0,
                        scale: 0.98,
                        filter: "blur(6px)",
                      }
                }
                transition={{ duration: 1.6, ease: EASINGS.out }}
                className="absolute inset-0"
              >
                <div
                  className={`relative h-full w-full ${
                    prefersReducedMotion || !preloaderDone || tabHidden
                      ? ""
                      : "animate-ken-burns"
                  }`}
                >
                  <Image
                    src={activeSlide.src}
                    alt={activeSlide.alt}
                    fill
                    priority
                    sizes="100vw"
                    placeholder="blur"
                    blurDataURL={activeSlide.blur}
                    className="object-cover object-center"
                  />
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>

          {/* Soft radial vignette + vertical legibility wash */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[2]"
            style={{
              background:
                "radial-gradient(circle at 50% 42%, rgba(15,14,13,0.12) 0%, rgba(15,14,13,0.75) 100%), linear-gradient(to top, rgba(15,14,13,0.92) 0%, rgba(15,14,13,0.42) 48%, rgba(15,14,13,0.28) 100%)",
            }}
          />
        </SectionTheme>

        <motion.div
          style={prefersReducedMotion ? undefined : { y: textY }}
          className="relative z-10 mx-auto w-full max-w-container px-6 pb-10 pt-24 md:px-12 md:pb-16"
        >
          <div className="space-y-5">
            <div className="overflow-hidden">
              <motion.p
                initial={prefersReducedMotion ? false : { y: "110%", opacity: 0 }}
                animate={
                  preloaderDone ? { y: "0%", opacity: 1 } : { y: "110%", opacity: 0 }
                }
                transition={{
                  duration: DURATIONS.reveal,
                  delay: 0.15,
                  ease: EASINGS.out,
                }}
                style={{ color: activeSlide.glow }}
                className="text-[11px] font-medium uppercase tracking-[0.2em] transition-colors duration-700"
              >
                {ARTIST_PROFILE.location}
              </motion.p>
            </div>

            <SplitText
              text={ARTIST_PROFILE.heroHeading}
              mode="lines"
              as="h2"
              trigger="mount"
              ready={preloaderDone}
              delay={0.25}
              italicTokens={["Mathewos"]}
              className="font-display text-5xl font-bold uppercase leading-[0.88] tracking-[-0.02em] text-fg-light sm:text-6xl md:text-7xl"
            />

            <ArtistBio variant="hero" scrollProgress={scrollYProgress} />
          </div>

          {/* Slide progress bars + View Gallery CTA + Scroll cue */}
          <div className="mt-8 flex flex-col gap-5 border-t border-white/15 pt-5">
            <div className="flex items-center gap-3">
              {HERO_SLIDES.map((slide, idx) => {
                const isCurrent = idx === slideIdx;
                return (
                  <button
                    key={slide.src}
                    type="button"
                    onClick={() => setSlideIdx(idx)}
                    aria-label={`Show featured slide ${idx + 1}: ${slide.label}`}
                    className="group flex-1 py-2 text-left"
                  >
                    <span className="block h-[2px] w-full overflow-hidden bg-white/20">
                      {isCurrent ? (
                        <motion.span
                          key={`progress-${slideIdx}-${preloaderDone}`}
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{
                            duration: prefersReducedMotion
                              ? 0.2
                              : SLIDE_DURATION_MS / 1000,
                            ease: "linear",
                          }}
                          style={{ backgroundColor: slide.glow }}
                          className="block h-full w-full origin-left"
                        />
                      ) : (
                        <span
                          className={`block h-full w-full ${
                            idx < slideIdx ? "bg-white/55" : "bg-transparent"
                          }`}
                        />
                      )}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-end justify-between text-[11px] uppercase tracking-[0.16em] text-fg-light/75">
              <a
                href="#gallery"
                className="transition-colors hover:text-[#E3A72F]"
              >
                View Gallery →
              </a>

              <a
                href="#title-block"
                aria-label="Scroll to title section"
                className="flex flex-col items-center gap-2 transition-colors hover:text-[#E3A72F]"
              >
                <span>Scroll</span>
                <span
                  aria-hidden="true"
                  className="block h-7 w-px bg-[#E3A72F] animate-scroll-cue"
                />
              </a>

              <span className="hidden tabular-nums sm:inline">
                {String(slideIdx + 1).padStart(2, "0")} /{" "}
                {String(HERO_SLIDES.length).padStart(2, "0")} ·{" "}
                {activeSlide.label}
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
