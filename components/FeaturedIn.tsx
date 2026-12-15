"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { useSafeReducedMotion as useReducedMotion } from "@/hooks/useSafeReducedMotion";
import { PRESS_ITEMS } from "@/data/press";
import { SECTION_THEMES } from "@/sections.theme";
import { PIGMENTS } from "@/timeline.config";
import { SectionHeader } from "@/components/SectionHeader";
import { SectionTheme } from "@/components/SectionTheme";
import { ColorFloodRow } from "@/components/motion/ColorFloodRow";
import { PaintSplat } from "@/components/motion/PaintSplat";
import { SectionDivider } from "@/components/motion/BrushUnderline";
import { DURATIONS, EASINGS, STAGGERS } from "@/motion.config";
import { useAtelier } from "@/components/AtelierContext";

const OUTLET_PIGMENTS = [
  PIGMENTS.ultramarine,
  PIGMENTS.cerulean,
  PIGMENTS.burntSienna,
  PIGMENTS.violet,
];

export function FeaturedIn() {
  const prefersReducedMotion = useReducedMotion();
  const { setCursorColor } = useAtelier();
  const theme = SECTION_THEMES.press;
  const [finePointer, setFinePointer] = useState(false);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const floatRef = useRef<HTMLDivElement>(null);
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
      if (floatRef.current) {
        floatRef.current.style.transform = `translate3d(${currentPos.current.x + 28}px, ${currentPos.current.y - 72}px, 0)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [finePointer, prefersReducedMotion]);

  return (
    <section
      id="press"
      aria-labelledby="press-heading"
      onMouseMove={(e) => {
        targetPos.current = { x: e.clientX, y: e.clientY };
      }}
      className="relative"
    >
      <SectionTheme themeKey="press" className="pt-section-rhythm">
        <PaintSplat
          variant={3}
          color={PIGMENTS.cerulean}
          className="absolute left-6 top-16 h-28 w-28 opacity-15 md:h-40 md:w-40"
        />

        {/* Floating press cover thumbnail following cursor */}
        {finePointer && !prefersReducedMotion && (
          <div
            ref={floatRef}
            aria-hidden="true"
            style={{
              borderColor:
                hoveredIdx !== null
                  ? OUTLET_PIGMENTS[hoveredIdx % OUTLET_PIGMENTS.length]
                  : theme.accent,
            }}
            className={`pointer-events-none fixed left-0 top-0 z-30 h-40 w-32 overflow-hidden border-2 bg-[#C9DFEE] shadow-2xl transition-opacity duration-300 ${
              hoveredIdx !== null ? "opacity-100" : "opacity-0"
            }`}
          >
            {hoveredIdx !== null && (
              <Image
                src={PRESS_ITEMS[hoveredIdx].thumbnail}
                alt=""
                fill
                sizes="128px"
                className="object-cover"
              />
            )}
          </div>
        )}

        <div className="mx-auto max-w-container px-6 pb-section-rhythm md:px-12">
          <div className="mb-12 flex flex-col justify-between gap-4 md:mb-16 md:flex-row md:items-end">
            <SectionHeader
              numeral="05"
              eyebrow="Press & Critical Writing"
              title="Featured In"
              highlightWord="In"
              accentColor={theme.accent}
              headingId="press-heading"
            />
            <p className="text-[11px] uppercase tracking-[0.14em] opacity-75">
              Selected Interviews &amp; Reviews
            </p>
          </div>

          <ul className="divide-y divide-black/10 border-y border-black/10">
            {PRESS_ITEMS.map((item, idx) => {
              const outletPigment = OUTLET_PIGMENTS[idx % OUTLET_PIGMENTS.length];
              return (
                <motion.li
                  key={item.id}
                  initial={
                    prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 30 }
                  }
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: DURATIONS.reveal,
                    delay: idx * STAGGERS.sibling,
                    ease: EASINGS.out,
                  }}
                >
                  <ColorFloodRow
                    pigment={outletPigment}
                    onHoverStart={() => {
                      setHoveredIdx(idx);
                      setCursorColor(outletPigment);
                    }}
                    onHoverEnd={() => {
                      setHoveredIdx(null);
                      setCursorColor(null);
                    }}
                  >
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="grid grid-cols-1 items-center gap-5 px-3 py-6 sm:px-5 md:grid-cols-12 md:gap-6 md:py-7"
                    >
                      <div className="flex items-center gap-4 md:col-span-4">
                        <div className="relative h-16 w-20 shrink-0 overflow-hidden bg-black/10">
                          <Image
                            src={item.thumbnail}
                            alt={`${item.outlet} feature thumbnail`}
                            fill
                            sizes="80px"
                            className="object-cover transition-transform duration-500 ease-gallery group-hover:scale-105"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <span className="inline-block border border-current/25 px-2 py-0.5 text-[11px] font-medium uppercase tracking-[0.14em] opacity-80">
                            {item.type}
                          </span>
                          <p className="text-sm font-medium">{item.outlet}</p>
                        </div>
                      </div>

                      <div className="md:col-span-5">
                        <h3 className="text-base font-medium leading-snug md:text-lg">
                          {item.title}
                        </h3>
                      </div>

                      <div className="flex items-center justify-between gap-4 md:col-span-3 md:justify-end">
                        <span className="text-[11px] uppercase tracking-[0.14em] opacity-75">
                          {item.date}
                        </span>
                        <span className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.14em]">
                          <span className="press-underline">Read Article</span>
                          <span
                            aria-hidden="true"
                            className="inline-block -rotate-45 transition-transform duration-300 ease-gallery group-hover:translate-x-1 group-hover:rotate-0"
                          >
                            →
                          </span>
                        </span>
                      </div>
                    </a>
                  </ColorFloodRow>
                </motion.li>
              );
            })}
          </ul>
        </div>

        <SectionDivider fillColor={SECTION_THEMES.contact.bg} />
      </SectionTheme>
    </section>
  );
}
