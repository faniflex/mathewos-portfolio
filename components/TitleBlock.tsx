"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ARTIST_PROFILE } from "@/data/artist";
import { ArtistBio } from "@/components/ArtistBio";
import { SplitText } from "@/components/motion/SplitText";
import { ClipImage } from "@/components/motion/ClipImage";
import { Reveal } from "@/components/motion/Reveal";
import { DURATIONS, EASINGS } from "@/motion.config";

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

  // Opposite horizontal drifts + slower vertical portrait rise
  const topWordX = useTransform(scrollYProgress, [0, 1], ["4vw", "-8vw"]);
  const bottomWordX = useTransform(scrollYProgress, [0, 1], ["-4vw", "8vw"]);
  const portraitY = useTransform(scrollYProgress, [0, 1], [36, -36]);

  return (
    <section
      id="title-block"
      ref={sectionRef}
      aria-label="Artist Title and Biography"
      className="relative overflow-hidden border-b border-border py-section-rhythm"
    >
      <div className="mx-auto max-w-container px-6 md:px-12">
        {/* Top section numeral + label with scaling hairline */}
        <div className="mb-10 flex items-center gap-6 md:mb-14">
          <span
            aria-hidden="true"
            className="section-numeral select-none font-display text-4xl font-bold leading-none tabular-nums opacity-30 sm:text-5xl"
          >
            01
          </span>
          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: DURATIONS.reveal, ease: EASINGS.out }}
            className="shrink-0 text-[11px] font-medium uppercase tracking-[0.2em] text-muted"
          >
            {ARTIST_PROFILE.roleLabel}
          </motion.p>
          <motion.span
            aria-hidden="true"
            initial={prefersReducedMotion ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 1.0, ease: EASINGS.expo }}
            className="h-px flex-1 origin-left bg-border"
          />
        </div>

        {/* Layered giant typography with opposite horizontal drift & portrait depth */}
        <div className="relative flex flex-col items-center justify-center py-4 md:py-8">
          <motion.div
            style={prefersReducedMotion ? undefined : { x: topWordX }}
            className="relative z-10 w-full"
          >
            <SplitText
              text={ARTIST_PROFILE.firstName}
              mode="chars"
              as="h1"
              className="justify-center font-display text-giant-name font-bold uppercase text-current"
            />
          </motion.div>

          <motion.div
            style={prefersReducedMotion ? undefined : { y: portraitY }}
            className="relative z-20 -my-6 aspect-[3/4] w-[68vw] max-w-[380px] border border-border bg-surface shadow-sm sm:-my-10 md:-my-14"
          >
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
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-bg/85 via-bg/25 to-transparent"
            />
          </motion.div>

          <motion.div
            aria-hidden="true"
            style={prefersReducedMotion ? undefined : { x: bottomWordX }}
            className="relative z-30 w-full"
          >
            <SplitText
              text={ARTIST_PROFILE.secondName}
              mode="chars"
              as="span"
              delay={0.14}
              className="justify-center font-display text-giant-name font-bold uppercase text-current"
            />
          </motion.div>
        </div>

        {/* Reusable bio repeated beneath */}
        <Reveal className="mx-auto mt-12 flex flex-col items-center border-t border-border pt-10 text-center md:mt-16 md:pt-14">
          <ArtistBio variant="editorial" />
        </Reveal>
      </div>
    </section>
  );
}
