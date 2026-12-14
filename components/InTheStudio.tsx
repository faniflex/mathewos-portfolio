"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ARTIST_PROFILE } from "@/data/artist";
import { ParallaxImage } from "@/components/motion/ParallaxImage";
import { Reveal } from "@/components/motion/Reveal";

const STUDIO_BLUR =
  "data:image/svg+xml;base64," +
  Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="10"><rect width="16" height="10" fill="#4E4239"/></svg>`
  ).toString("base64");

export function InTheStudio() {
  const containerRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "center center"],
  });

  // Expand to full-bleed: scale 0.85 -> 1.0 & borderRadius 32px -> 0px
  const frameScale = useTransform(scrollYProgress, [0, 1], [0.85, 1]);
  const frameRadius = useTransform(scrollYProgress, [0, 1], [32, 0]);

  return (
    <section
      id="studio"
      ref={containerRef}
      aria-label="In the Studio"
      className="border-b border-border py-section-rhythm"
    >
      <div className="mx-auto mb-8 flex max-w-container items-center gap-6 px-6 md:px-12">
        <span
          aria-hidden="true"
          className="section-numeral select-none font-display text-4xl font-bold leading-none tabular-nums opacity-30 sm:text-5xl"
        >
          04
        </span>
        <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted">
          In The Studio
        </p>
        <span aria-hidden="true" className="h-px flex-1 bg-border" />
      </div>

      {/* Expand-to-full-bleed studio canvas */}
      <motion.div
        style={
          prefersReducedMotion
            ? undefined
            : { scale: frameScale, borderRadius: frameRadius }
        }
        className="relative mx-auto aspect-[16/10] w-full overflow-hidden bg-surface md:aspect-[16/9]"
      >
        <ParallaxImage xRange={["-4%", "4%"]}>
          <Image
            src="/studio.webp"
            alt="Mathewos painting on large linen canvas inside his studio"
            fill
            sizes="100vw"
            placeholder="blur"
            blurDataURL={STUDIO_BLUR}
            className="scale-[1.1] object-cover object-center"
          />
        </ParallaxImage>
      </motion.div>

      <Reveal className="mx-auto mt-6 flex max-w-container flex-col justify-between gap-2 px-6 text-sm text-muted sm:flex-row sm:items-center md:px-12">
        <span>{ARTIST_PROFILE.studioCaption}</span>
        <span className="shrink-0 text-[11px] uppercase tracking-[0.14em]">
          {ARTIST_PROFILE.studioName}
        </span>
      </Reveal>
    </section>
  );
}
