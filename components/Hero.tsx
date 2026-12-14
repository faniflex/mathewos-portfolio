"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ARTIST_PROFILE } from "@/data/artist";
import { ArtistBio } from "@/components/ArtistBio";
import { SplitText } from "@/components/motion/SplitText";
import { SectionTheme } from "@/components/SectionTheme";
import { useAtelier } from "@/components/AtelierContext";
import { DURATIONS, EASINGS } from "@/motion.config";
import { INTRO_TIMELINE, t } from "@/timeline.config";

const HERO_BLUR =
  "data:image/svg+xml;base64," +
  Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="9"><rect width="16" height="9" fill="#2A1F1B"/></svg>`
  ).toString("base64");

export function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { preloaderDone } = useAtelier();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);

  return (
    <section
      id="top"
      ref={containerRef}
      aria-label="Introduction"
      className="relative min-h-[135svh] bg-[#0F0E0D] text-fg-light"
    >
      <div className="sticky top-0 flex h-[100svh] w-full flex-col justify-end overflow-hidden">
        <SectionTheme themeKey="top" className="absolute inset-0">
          {/* Hero image easing in over 2.0s after intro + gentle Ken Burns & parallax */}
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
            <div
              className={`relative h-full w-full ${
                prefersReducedMotion || !preloaderDone ? "" : "animate-ken-burns"
              }`}
            >
              <Image
                src="/hero.jpg"
                alt="Signature large-scale oil painting by Mathewos Atelier on studio wall"
                fill
                priority
                sizes="100vw"
                placeholder="blur"
                blurDataURL={HERO_BLUR}
                className="object-cover object-center"
              />
            </div>
          </motion.div>

          {/* Soft radial vignette + vertical legibility wash */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 50% 42%, rgba(15,14,13,0.12) 0%, rgba(15,14,13,0.75) 100%), linear-gradient(to top, rgba(15,14,13,0.92) 0%, rgba(15,14,13,0.42) 48%, rgba(15,14,13,0.28) 100%)",
            }}
          />
        </SectionTheme>

        <div className="relative z-10 mx-auto w-full max-w-container px-6 pb-10 pt-24 md:px-12 md:pb-16">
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
                className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#E3A72F]"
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

          <div className="mt-10 flex items-end justify-between border-t border-white/15 pt-5 text-[11px] uppercase tracking-[0.16em] text-fg-light/75">
            <span>Selected Works &amp; Studio Practice</span>

            <a
              href="#title-block"
              aria-label="Scroll to title section"
              className="flex flex-col items-center gap-2 transition-colors hover:text-[#E3A72F]"
            >
              <span>Scroll</span>
              <span
                aria-hidden="true"
                className="block h-8 w-px bg-[#E3A72F] animate-scroll-cue"
              />
            </a>

            <span className="hidden tabular-nums sm:inline">00 / 07</span>
          </div>
        </div>
      </div>
    </section>
  );
}
