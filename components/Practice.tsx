"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { useSafeReducedMotion as useReducedMotion } from "@/hooks/useSafeReducedMotion";
import { PRACTICE_HEADING, PRACTICE_SERVICES } from "@/data/services";
import { WORKS } from "@/data/works";
import { SECTION_THEMES } from "@/sections.theme";
import { PIGMENTS } from "@/timeline.config";
import { SectionHeader } from "@/components/SectionHeader";
import { SectionTheme } from "@/components/SectionTheme";
import { ColorFloodRow } from "@/components/motion/ColorFloodRow";
import { PaintSplat } from "@/components/motion/PaintSplat";
import { SectionDivider } from "@/components/motion/BrushUnderline";
import { DURATIONS, EASINGS, STAGGERS } from "@/motion.config";
import { useAtelier } from "@/components/AtelierContext";

const SERVICE_PREVIEWS = [
  WORKS[0].cover,
  WORKS[1].cover,
  WORKS[4].cover,
  WORKS[7].cover,
  WORKS[2].cover,
];

const SERVICE_PIGMENTS = [
  PIGMENTS.burntSienna,
  PIGMENTS.viridian,
  PIGMENTS.ultramarine,
  PIGMENTS.alizarin,
  PIGMENTS.ochre,
];

export function Practice() {
  const prefersReducedMotion = useReducedMotion();
  const { setCursorColor } = useAtelier();
  const theme = SECTION_THEMES.practice;
  const [finePointer, setFinePointer] = useState(false);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const targetPos = useRef({ x: 0, y: 0 });
  const currentPos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    setFinePointer(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setFinePointer(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (!finePointer || prefersReducedMotion) return;
    let rafId = 0;

    const tick = () => {
      currentPos.current.x += (targetPos.current.x - currentPos.current.x) * 0.14;
      currentPos.current.y += (targetPos.current.y - currentPos.current.y) * 0.14;
      if (previewRef.current) {
        previewRef.current.style.transform = `translate3d(${currentPos.current.x}px, ${currentPos.current.y}px, 0) translate(-50%, -50%)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [finePointer, prefersReducedMotion]);

  return (
    <section
      id="practice"
      aria-labelledby="practice-heading"
      onMouseMove={(e) => {
        targetPos.current = { x: e.clientX, y: e.clientY };
      }}
      className="relative"
    >
      <SectionTheme themeKey="practice" className="pt-section-rhythm">
        <PaintSplat
          variant={1}
          color={PIGMENTS.viridian}
          className="absolute left-6 top-16 h-28 w-28 opacity-15 md:h-36 md:w-36"
        />
        <PaintSplat
          variant={4}
          color={PIGMENTS.ochre}
          className="absolute bottom-20 right-8 h-32 w-32 opacity-15 md:h-40 md:w-40"
        />

        {/* Floating circular painting preview following cursor */}
        {finePointer && !prefersReducedMotion && (
          <div
            ref={previewRef}
            aria-hidden="true"
            style={{
              borderColor:
                hoveredIdx !== null
                  ? SERVICE_PIGMENTS[hoveredIdx % SERVICE_PIGMENTS.length]
                  : theme.accent,
            }}
            className={`pointer-events-none fixed left-0 top-0 z-30 h-44 w-44 overflow-hidden rounded-full border-2 bg-[#DCE6D3] shadow-2xl transition-opacity duration-300 ${
              hoveredIdx !== null ? "opacity-100" : "opacity-0"
            }`}
          >
            {hoveredIdx !== null && (
              <Image
                src={SERVICE_PREVIEWS[hoveredIdx % SERVICE_PREVIEWS.length]}
                alt=""
                fill
                sizes="176px"
                className="object-cover"
              />
            )}
          </div>
        )}

        <div className="mx-auto max-w-container px-6 pb-section-rhythm md:px-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <SectionHeader
                numeral="03"
                eyebrow="Studio Practice"
                title={PRACTICE_HEADING}
                highlightWord="Paint."
                accentColor={theme.accent}
                headingId="practice-heading"
              />
            </div>

            <div className="lg:col-span-7">
              <ul className="relative">
                {PRACTICE_SERVICES.map((service, idx) => {
                  const pigment = SERVICE_PIGMENTS[idx % SERVICE_PIGMENTS.length];
                  return (
                    <li key={service.id} className="relative">
                      {/* Top hairline draws left-to-right */}
                      <motion.span
                        aria-hidden="true"
                        initial={prefersReducedMotion ? false : { scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true, amount: 0.5 }}
                        transition={{
                          duration: 1.2,
                          delay: idx * 0.08,
                          ease: EASINGS.expo,
                        }}
                        style={{ backgroundColor: theme.line }}
                        className="absolute inset-x-0 top-0 z-10 h-px origin-left"
                      />

                      <ColorFloodRow
                        pigment={pigment}
                        onHoverStart={() => {
                          setHoveredIdx(idx);
                          setCursorColor(pigment);
                        }}
                        onHoverEnd={() => {
                          setHoveredIdx(null);
                          setCursorColor(null);
                        }}
                        className="px-4 py-7 md:px-6 md:py-8"
                      >
                        <motion.div
                          initial={
                            prefersReducedMotion
                              ? { opacity: 0 }
                              : { opacity: 0, y: 24 }
                          }
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true, amount: 0.25 }}
                          transition={{
                            duration: DURATIONS.reveal,
                            delay: idx * STAGGERS.sibling,
                            ease: EASINGS.out,
                          }}
                          className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
                        >
                          <div className="flex items-baseline gap-4 transition-transform duration-500 ease-gallery group-hover:translate-x-6">
                            <span className="text-[11px] font-medium uppercase tracking-[0.14em] tabular-nums opacity-75">
                              {service.number}
                            </span>
                            <h3 className="text-xl font-medium tracking-[-0.01em] sm:text-2xl">
                              {service.title}
                            </h3>
                            <span
                              aria-hidden="true"
                              className="text-sm opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100"
                            >
                              →
                            </span>
                          </div>

                          <p className="pl-8 text-sm opacity-80 sm:max-w-xs sm:pl-0 sm:text-right">
                            {service.description}
                          </p>
                        </motion.div>
                      </ColorFloodRow>
                    </li>
                  );
                })}
                <motion.li
                  aria-hidden="true"
                  initial={prefersReducedMotion ? false : { scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 1.2, ease: EASINGS.expo }}
                  style={{ backgroundColor: theme.line }}
                  className="h-px origin-left"
                />
              </ul>
            </div>
          </div>
        </div>

        <SectionDivider fillColor={SECTION_THEMES.studio.bg} />
      </SectionTheme>
    </section>
  );
}
