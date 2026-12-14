"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { PRESS_ITEMS } from "@/data/press";

export function FeaturedIn() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="press"
      aria-labelledby="press-heading"
      className="border-b border-border bg-bg py-section-sm md:py-section-lg"
    >
      <div className="mx-auto max-w-container px-6 md:px-12">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10 flex flex-col justify-between gap-4 md:mb-14 md:flex-row md:items-end"
        >
          <div>
            <p className="mb-3 text-xs font-medium uppercase tracking-[0.22em] text-muted">
              Press &amp; Critical Writing
            </p>
            <h2
              id="press-heading"
              className="font-display text-section-heading font-semibold uppercase text-fg"
            >
              Featured In
            </h2>
          </div>
          <p className="text-xs uppercase tracking-[0.16em] text-muted">
            Selected Interviews &amp; Reviews
          </p>
        </motion.div>

        <ul className="divide-y divide-border border-y border-border">
          {PRESS_ITEMS.map((item, idx) => (
            <motion.li
              key={item.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.65,
                delay: idx * 0.07,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group grid grid-cols-1 items-center gap-5 px-2 py-6 transition-colors duration-300 hover:bg-surface/70 sm:px-4 md:grid-cols-12 md:gap-6 md:py-7"
              >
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
                    <span className="inline-block border border-border px-2 py-0.5 text-[10px] font-medium uppercase tracking-[0.14em] text-muted transition-colors group-hover:border-accent/40 group-hover:text-accent">
                      {item.type}
                    </span>
                    <p className="text-sm font-medium text-fg">{item.outlet}</p>
                  </div>
                </div>

                {/* Article title */}
                <div className="md:col-span-5">
                  <h3 className="text-base font-medium leading-snug text-fg transition-colors group-hover:text-accent md:text-lg">
                    {item.title}
                  </h3>
                </div>

                {/* Date & Read Article */}
                <div className="flex items-center justify-between gap-4 md:col-span-3 md:justify-end">
                  <span className="text-xs uppercase tracking-[0.14em] text-muted">
                    {item.date}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.14em] text-fg transition-colors group-hover:text-accent">
                    Read Article
                    <span
                      aria-hidden="true"
                      className="inline-block transition-transform duration-300 ease-gallery group-hover:-translate-y-0.5 group-hover:translate-x-1"
                    >
                      ↗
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
