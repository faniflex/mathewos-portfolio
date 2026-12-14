"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ARTIST_PROFILE } from "@/data/artist";
import { SECTION_THEMES } from "@/sections.theme";
import { PIGMENTS } from "@/timeline.config";
import { DURATIONS, EASINGS } from "@/motion.config";
import { ArtistBio } from "@/components/ArtistBio";
import { ClipImage } from "@/components/motion/ClipImage";
import { TiltCard } from "@/components/motion/TiltCard";
import { Reveal } from "@/components/motion/Reveal";
import { GradientText } from "@/components/motion/GradientText";
import { PaintSplat } from "@/components/motion/PaintSplat";
import { BrushUnderline, SectionDivider } from "@/components/motion/BrushUnderline";
import { SectionTheme } from "@/components/SectionTheme";

const PORTRAIT_BLUR =
  "data:image/svg+xml;base64," +
  Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="12" height="16"><rect width="12" height="16" fill="#C9BEB1"/></svg>`
  ).toString("base64");

export function TitleBlock() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = Boolean(useReducedMotion());
  const theme = SECTION_THEMES["title-block"];

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Gentle opposite horizontal drifts + slower portrait rise
  const topWordX = useTransform(scrollYProgress, [0, 1], ["3vw", "-6vw"]);
  const bottomWordX = useTransform(scrollYProgress, [0, 1], ["-3vw", "6vw"]);
  const portraitY = useTransform(scrollYProgress, [0, 1], [28, -28]);

  return (
    <section
      id="title-block"
      ref={sectionRef}
      aria-label="Artist Title and Biography"
      className="relative"
    >
      <SectionTheme themeKey="title-block" className="pt-section-rhythm">
        {/* Decorative edge paint splatters */}
        <PaintSplat
          variant={0}
          color={PIGMENTS.ochre}
          className="absolute left-4 top-20 h-28 w-28 opacity-15 md:left-10 md:h-40 md:w-40"
        />
        <PaintSplat
          variant={3}
          color={PIGMENTS.burntSienna}
          className="absolute bottom-24 right-4 h-32 w-32 opacity-15 md:right-12 md:h-44 md:w-44"
        />

        <div className="mx-auto max-w-container px-6 pb-section-rhythm md:px-12">
          {/* Top section numeral filling with section color + label & brush hairline */}
          <div className="mb-10 flex items-center gap-6 md:mb-14">
            <motion.span
              aria-hidden="true"
              initial={prefersReducedMotion ? false : { opacity: 0.25 }}
              whileInView={{ opacity: 0.9, color: theme.accent }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: DURATIONS.reveal, ease: EASINGS.out }}
              className="section-numeral select-none font-display text-5xl font-bold leading-none tabular-nums sm:text-6xl"
            >
              01
            </motion.span>
            <div>
              <motion.p
                initial={prefersReducedMotion ? false : { opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: DURATIONS.reveal, ease: EASINGS.out }}
                className="text-[11px] font-medium uppercase tracking-[0.2em]"
                style={{ color: theme.muted }}
              >
                {ARTIST_PROFILE.roleLabel}
              </motion.p>
              <BrushUnderline color={theme.accent} className="mt-1 h-2.5 w-32" />
            </div>
            <motion.span
              aria-hidden="true"
              initial={prefersReducedMotion ? false : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 1.2, ease: EASINGS.expo }}
              style={{ backgroundColor: theme.line }}
              className="h-px flex-1 origin-left"
            />
          </div>

          {/* Layered giant typography with aurora glow behind + gradient cycle (solid on hover) */}
          <div className="relative flex flex-col items-center justify-center py-6 md:py-10">
            {/* Soft rotating-hue aurora behind the giant name */}
            {!prefersReducedMotion && (
              <div
                aria-hidden="true"
                style={{
                  background: `radial-gradient(ellipse at center, ${PIGMENTS.ochre}55 0%, ${PIGMENTS.burntSienna}44 45%, ${PIGMENTS.cerulean}33 75%, transparent 100%)`,
                }}
                className="pointer-events-none absolute inset-x-[8%] inset-y-[12%] z-0 rounded-full opacity-55 animate-aurora-hue"
              />
            )}

            <motion.h1
              aria-label="Mathewos Atelier"
              style={prefersReducedMotion ? undefined : { x: topWordX }}
              className="relative z-10 w-full text-center font-display text-giant-name font-bold uppercase"
            >
              <GradientText solidOnHover>{ARTIST_PROFILE.firstName}</GradientText>
            </motion.h1>

            <motion.div
              style={prefersReducedMotion ? undefined : { y: portraitY }}
              className="relative z-20 -my-6 aspect-[3/4] w-[68vw] max-w-[380px] sm:-my-10 md:-my-14"
            >
              <TiltCard maxTilt={4} className="h-full w-full border shadow-lg">
                <ClipImage direction="up" className="h-full w-full">
                  <Image
                    src="/portrait.webp"
                    alt="Portrait of painter Mathewos inside his studio"
                    fill
                    sizes="(max-width: 768px) 68vw, 380px"
                    placeholder="blur"
                    blurDataURL={PORTRAIT_BLUR}
                    className="object-cover"
                  />
                </ClipImage>
              </TiltCard>
            </motion.div>

            <motion.span
              aria-hidden="true"
              style={prefersReducedMotion ? undefined : { x: bottomWordX }}
              className="relative z-30 w-full text-center font-display text-giant-name font-bold uppercase"
            >
              <GradientText solidOnHover>{ARTIST_PROFILE.secondName}</GradientText>
            </motion.span>
          </div>

          {/* Reusable bio repeated beneath */}
          <Reveal className="mx-auto mt-12 flex flex-col items-center border-t border-black/10 pt-10 text-center md:mt-16 md:pt-14">
            <ArtistBio variant="editorial" />
          </Reveal>
        </div>

        <SectionDivider fillColor={SECTION_THEMES.gallery.bg} />
      </SectionTheme>
    </section>
  );
}
