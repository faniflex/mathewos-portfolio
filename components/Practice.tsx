"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { PRACTICE_HEADING, PRACTICE_SERVICES } from "@/data/services";
import { WORKS } from "@/data/works";
import { SectionHeader } from "@/components/SectionHeader";
import { DURATIONS, EASINGS, STAGGERS } from "@/motion.config";

const SERVICE_PREVIEWS = [
  WORKS[0].cover,
  WORKS[1].cover,
  WORKS[4].cover,
  WORKS[7].cover,
  WORKS[2].cover,
];

export function Practice() {
  const prefersReducedMotion = useReducedMotion();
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

  const handleMouseMove = (e: React.MouseEvent) => {
    targetPos.current = { x: e.clientX, y: e.clientY };
  };

  return (
    <section
      id="practice"
      aria-labelledby="practice-heading"
      onMouseMove={handleMouseMove}
      className="relative border-b border-border py-section-rhythm"
    >
      {/* Floating circular painting preview following cursor with lerp lag */}
      {finePointer && !prefersReducedMotion && (
        <div
          ref={previewRef}
          aria-hidden="true"
          className={`pointer-events-none fixed left-0 top-0 z-30 h-44 w-44 overflow-hidden rounded-full border border-border bg-surface shadow-xl transition-opacity duration-300 ${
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

      <div className="mx-auto max-w-container px-6 md:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeader
              numeral="03"
              eyebrow="Studio Practice"
              title={PRACTICE_HEADING}
              italicTokens={["Paint."]}
              headingId="practice-heading"
            />
          </div>

          <div className="lg:col-span-7">
            <ul className="relative">
              {PRACTICE_SERVICES.map((service, idx) => (
                <li
                  key={service.id}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  className="group relative py-7 md:py-8"
                >
                  {/* Top hairline draws left-to-right on scroll */}
                  <motion.span
                    aria-hidden="true"
                    initial={prefersReducedMotion ? false : { scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{
                      duration: 1.0,
                      delay: idx * 0.06,
                      ease: EASINGS.expo,
                    }}
                    className="absolute inset-x-0 top-0 h-px origin-left bg-border"
                  />

                  <motion.div
                    initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 22 }}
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
                      <span className="text-[11px] font-medium uppercase tracking-[0.14em] tabular-nums text-muted transition-colors duration-300 group-hover:text-accent">
                        {service.number}
                      </span>
                      <h3 className="text-xl font-medium tracking-[-0.01em] text-current transition-colors duration-300 group-hover:text-accent sm:text-2xl">
                        {service.title}
                      </h3>
                      <span
                        aria-hidden="true"
                        className="text-sm text-accent opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100"
                      >
                        →
                      </span>
                    </div>

                    <p className="pl-8 text-sm text-muted sm:max-w-xs sm:pl-0 sm:text-right">
                      {service.description}
                    </p>
                  </motion.div>
                </li>
              ))}
              {/* Closing bottom hairline */}
              <motion.li
                aria-hidden="true"
                initial={prefersReducedMotion ? false : { scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 1.0, ease: EASINGS.expo }}
                className="h-px origin-left bg-border"
              />
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
