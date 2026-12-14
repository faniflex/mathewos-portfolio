"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { PRESS_ITEMS } from "@/data/press";
import { SectionHeader } from "@/components/SectionHeader";
import { DURATIONS, EASINGS, STAGGERS } from "@/motion.config";

export function FeaturedIn() {
  const prefersReducedMotion = useReducedMotion();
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
      className="relative border-b border-border py-section-rhythm"
    >
      {/* Floating press cover thumbnail following cursor */}
      {finePointer && !prefersReducedMotion && (
        <div
          ref={floatRef}
          aria-hidden="true"
          className={`pointer-events-none fixed left-0 top-0 z-30 h-40 w-32 overflow-hidden border border-border bg-surface shadow-2xl transition-opacity duration-300 ${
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

      <div className="mx-auto max-w-container px-6 md:px-12">
        <div className="mb-12 flex flex-col justify-between gap-4 md:mb-16 md:flex-row md:items-end">
          <SectionHeader
            numeral="05"
            eyebrow="Press & Critical Writing"
            title="Featured In"
            italicTokens={["In"]}
            headingId="press-heading"
          />
          <p className="text-[11px] uppercase tracking-[0.14em] text-muted">
            Selected Interviews &amp; Reviews
          </p>
        </div>

        <ul className="divide-y divide-border border-y border-border">
          {PRESS_ITEMS.map((item, idx) => (
            <motion.li
              key={item.id}
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: DURATIONS.reveal,
                delay: idx * STAGGERS.sibling,
                ease: EASINGS.out,
              }}
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
            >
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative grid grid-cols-1 items-center gap-5 overflow-hidden px-3 py-6 sm:px-5 md:grid-cols-12 md:gap-6 md:py-7"
              >
                {/* Left-to-right background fill on hover */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -z-10 origin-left scale-x-0 bg-fg transition-transform duration-500 ease-gallery group-hover:scale-x-100"
                />

                {/* Thumbnail + Outlet & Type tag */}
                <div className="flex items-center gap-4 md:col-span-4">
                  <div className="relative h-16 w-20 shrink-0 overflow-hidden bg-surface">
                    <Image
                      src={item.thumbnail}
                      alt={`${item.outlet} feature thumbnail`}
                      fill
                      sizes="80px"
                      className="object-cover transition-transform duration-500 ease-gallery group-hover:scale-105"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <span className="inline-block border border-border px-2 py-0.5 text-[11px] font-medium uppercase tracking-[0.14em] text-muted transition-colors duration-300 group-hover:border-border-dark group-hover:text-muted-dark">
                      {item.type}
                    </span>
                    <p className="text-sm font-medium text-fg transition-colors duration-300 group-hover:text-fg-light">
                      {item.outlet}
                    </p>
                  </div>
                </div>

                {/* Article title */}
                <div className="md:col-span-5">
                  <h3 className="text-base font-medium leading-snug text-fg transition-colors duration-300 group-hover:text-fg-light md:text-lg">
                    {item.title}
                  </h3>
                </div>

                {/* Date & Read Article */}
                <div className="flex items-center justify-between gap-4 md:col-span-3 md:justify-end">
                  <span className="text-[11px] uppercase tracking-[0.14em] text-muted transition-colors duration-300 group-hover:text-muted-dark">
                    {item.date}
                  </span>
                  <span className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.14em] text-fg transition-colors duration-300 group-hover:text-fg-light">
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
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
