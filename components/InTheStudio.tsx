"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ARTIST_PROFILE } from "@/data/artist";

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
    offset: ["start end", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);

  return (
    <section
      id="studio"
      ref={containerRef}
      aria-label="In the Studio"
      className="border-b border-border bg-bg py-section-sm md:py-section-lg"
    >
      <div className="mx-auto max-w-container px-6 md:px-12">
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface md:aspect-[16/9]">
          <motion.div
            style={prefersReducedMotion ? undefined : { y: imageY }}
            className="absolute -inset-y-[8%] inset-x-0"
          >
            <Image
              src="/studio.webp"
              alt="Mathewos painting on large linen canvas inside his studio"
              fill
              sizes="(max-width: 1400px) 100vw, 1400px"
              placeholder="blur"
              blurDataURL={STUDIO_BLUR}
              className="object-cover object-center"
            />
          </motion.div>
        </div>

        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mt-5 flex flex-col justify-between gap-2 text-sm text-muted sm:flex-row sm:items-center"
        >
          <span>{ARTIST_PROFILE.studioCaption}</span>
          <span className="shrink-0 text-xs uppercase tracking-[0.18em]">
            {ARTIST_PROFILE.studioName}
          </span>
        </motion.p>
      </div>
    </section>
  );
}
