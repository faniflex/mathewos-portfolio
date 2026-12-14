"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ARTIST_PROFILE } from "@/data/artist";
import { ArtistBio } from "@/components/ArtistBio";

const PORTRAIT_BLUR =
  "data:image/svg+xml;base64," +
  Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="12" height="16"><rect width="12" height="16" fill="#C9BEB1"/></svg>`
  ).toString("base64");

export function TitleBlock() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const topWordY = useTransform(scrollYProgress, [0, 1], [-18, 18]);
  const portraitY = useTransform(scrollYProgress, [0, 1], [24, -24]);
  const bottomWordY = useTransform(scrollYProgress, [0, 1], [36, -12]);

  return (
    <section
      id="title-block"
      ref={sectionRef}
      aria-label="Artist Title and Biography"
      className="relative overflow-hidden border-b border-border bg-bg py-section-sm md:py-section-lg"
    >
      <div className="mx-auto max-w-container px-6 md:px-12">
        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-8 text-center text-xs font-medium uppercase tracking-[0.26em] text-muted md:mb-12"
        >
          {ARTIST_PROFILE.roleLabel}
        </motion.p>

        {/* Layered giant typography + centered portrait */}
        <div className="relative flex flex-col items-center justify-center py-4 md:py-8">
          <motion.h1
            style={prefersReducedMotion ? undefined : { y: topWordY }}
            className="relative z-10 select-none text-center font-display text-giant-name font-bold uppercase text-fg"
          >
            {ARTIST_PROFILE.firstName}
          </motion.h1>

          <motion.div
            style={prefersReducedMotion ? undefined : { y: portraitY }}
            className="relative z-20 -my-6 aspect-[3/4] w-[68vw] max-w-[380px] overflow-hidden border border-border bg-surface shadow-sm sm:-my-10 md:-my-14"
          >
            <Image
              src="/portrait.webp"
              alt="Portrait of painter Mathewos inside his studio"
              fill
              sizes="(max-width: 768px) 68vw, 380px"
              placeholder="blur"
              blurDataURL={PORTRAIT_BLUR}
              className="object-cover"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-bg/85 via-bg/25 to-transparent"
            />
          </motion.div>

          <motion.span
            aria-hidden="true"
            style={prefersReducedMotion ? undefined : { y: bottomWordY }}
            className="relative z-30 select-none text-center font-display text-giant-name font-bold uppercase text-fg"
          >
            {ARTIST_PROFILE.secondName}
          </motion.span>
        </div>

        {/* Reusable bio repeated beneath */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-12 flex flex-col items-center border-t border-border/70 pt-10 text-center md:mt-16 md:pt-14"
        >
          <ArtistBio variant="editorial" />
        </motion.div>
      </div>
    </section>
  );
}
