"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ARTIST_PROFILE } from "@/data/artist";
import { ArtistBio } from "@/components/ArtistBio";

const HERO_BLUR =
  "data:image/svg+xml;base64," +
  Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="9"><rect width="16" height="9" fill="#2A1F1B"/></svg>`
  ).toString("base64");

export function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.07]);

  return (
    <section
      id="top"
      ref={containerRef}
      aria-label="Introduction"
      className="relative min-h-[125svh] bg-[#141210]"
    >
      <div className="sticky top-0 flex h-[100svh] w-full flex-col justify-end overflow-hidden">
        <motion.div
          style={prefersReducedMotion ? undefined : { scale: bgScale }}
          className="absolute inset-0"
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
        </motion.div>

        {/* Subtle dark gradient overlay for crisp text legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#141210]/90 via-[#141210]/45 to-[#141210]/35"
        />

        <div className="relative z-10 mx-auto w-full max-w-container px-6 pb-12 pt-24 md:px-12 md:pb-20">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-5"
          >
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#E6DDD2]/80">
              {ARTIST_PROFILE.location}
            </p>
            <h2 className="font-display text-4xl font-semibold uppercase tracking-[-0.02em] text-[#F6F3EE] sm:text-5xl md:text-6xl">
              {ARTIST_PROFILE.heroHeading}
            </h2>
            <ArtistBio variant="hero" scrollProgress={scrollYProgress} />
          </motion.div>

          <div className="mt-10 flex items-center justify-between border-t border-[#F6F3EE]/20 pt-5 text-xs uppercase tracking-[0.18em] text-[#F6F3EE]/70">
            <span>Selected Works &amp; Studio Practice</span>
            <a
              href="#title-block"
              className="transition-colors hover:text-[#F6F3EE]"
            >
              Scroll to explore ↓
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
