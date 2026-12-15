"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useSafeReducedMotion as useReducedMotion } from "@/hooks/useSafeReducedMotion";
import { ARTIST_PROFILE } from "@/data/artist";
import studioImage from "@/public/studio.webp";
import { SECTION_THEMES } from "@/sections.theme";
import { ParallaxImage } from "@/components/motion/ParallaxImage";
import { SectionTheme } from "@/components/SectionTheme";
import { SectionDivider } from "@/components/motion/BrushUnderline";

export function InTheStudio() {
  const containerRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const theme = SECTION_THEMES.studio;

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "center center"],
  });

  // Expand to full-bleed: scale 0.85 -> 1.0 & borderRadius 32px -> 0px + story parallax
  const frameScale = useTransform(scrollYProgress, [0, 1], [0.85, 1]);
  const frameRadius = useTransform(scrollYProgress, [0, 1], [32, 0]);
  const storyY = useTransform(scrollYProgress, [0, 1], [32, 0]);
  const storyOpacity = useTransform(scrollYProgress, [0.2, 1], [0.35, 1]);

  return (
    <section
      id="studio"
      ref={containerRef}
      aria-label="In the Studio"
      className="relative"
    >
      {/* Full-bleed, no color tint */}
      <SectionTheme themeKey="studio" className="pt-section-rhythm">
        <div className="mx-auto mb-8 flex max-w-container items-center gap-6 px-6 md:px-12">
          <span
            aria-hidden="true"
            style={{ color: theme.accent }}
            className="section-numeral select-none font-display text-4xl font-bold leading-none tabular-nums opacity-60 sm:text-5xl"
          >
            04
          </span>
          <p className="text-[11px] font-medium uppercase tracking-[0.18em] opacity-75">
            In The Studio
          </p>
          <span
            aria-hidden="true"
            style={{ backgroundColor: theme.line }}
            className="h-px flex-1"
          />
        </div>

        <motion.div
          style={
            prefersReducedMotion
              ? undefined
              : { scale: frameScale, borderRadius: frameRadius }
          }
          className="relative mx-auto aspect-[16/10] w-full overflow-hidden bg-[#EAE4D8] md:aspect-[16/9]"
        >
          <div className="absolute inset-0">
            <ParallaxImage xRange={["-4%", "4%"]}>
              <Image
                src={studioImage}
                alt="Mathewos painting on large linen canvas inside his studio"
                fill
                sizes="100vw"
                placeholder="blur"
                className="scale-[1.1] object-cover object-center"
              />
            </ParallaxImage>
          </div>
        </motion.div>

        <motion.div
          style={
            prefersReducedMotion
              ? undefined
              : { y: storyY, opacity: storyOpacity }
          }
          className="mx-auto mt-6 flex max-w-container flex-col justify-between gap-2 px-6 pb-section-rhythm text-sm opacity-85 sm:flex-row sm:items-center md:px-12"
        >
          <span>{ARTIST_PROFILE.studioCaption}</span>
          <span className="shrink-0 text-[11px] uppercase tracking-[0.14em]">
            {ARTIST_PROFILE.studioName}
          </span>
        </motion.div>

        <SectionDivider fillColor={SECTION_THEMES.marquee.bg} />
      </SectionTheme>
    </section>
  );
}
