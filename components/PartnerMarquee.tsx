"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { PARTNERS } from "@/data/partners";

export function PartnerMarquee() {
  const prefersReducedMotion = useReducedMotion();
  const marqueeList = [...PARTNERS, ...PARTNERS];

  return (
    <section
      aria-label="Exhibited and Collaborated With"
      className="border-b border-border bg-bg py-14 md:py-20"
    >
      <div className="mx-auto max-w-container px-6 md:px-12">
        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10 text-center text-xs font-medium uppercase tracking-[0.22em] text-muted"
        >
          Exhibited &amp; Collaborated With
        </motion.p>
      </div>

      <div
        className="group relative mx-auto max-w-container overflow-hidden px-6 md:px-12"
        style={{
          maskImage:
            "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
        }}
      >
        <div
          className={`animate-marquee flex items-center gap-12 sm:gap-16 ${
            prefersReducedMotion ? "flex-wrap justify-center !w-full" : ""
          }`}
        >
          {(prefersReducedMotion ? PARTNERS : marqueeList).map((partner, idx) => (
            <div
              key={`${partner.id}-${idx}`}
              aria-hidden={idx >= PARTNERS.length}
              className="flex shrink-0 items-center justify-center opacity-60 grayscale transition-all duration-300 hover:opacity-100 hover:grayscale-0"
              title={`${partner.name} — ${partner.role}`}
            >
              <Image
                src={partner.logo}
                alt={idx < PARTNERS.length ? partner.name : ""}
                width={180}
                height={54}
                className="h-11 w-auto object-contain text-fg"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
