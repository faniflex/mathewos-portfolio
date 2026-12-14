"use client";

import { motion, useReducedMotion } from "framer-motion";
import { PRACTICE_HEADING, PRACTICE_SERVICES } from "@/data/services";

export function Practice() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="practice"
      aria-labelledby="practice-heading"
      className="border-b border-border bg-bg py-section-sm md:py-section-lg"
    >
      <div className="mx-auto max-w-container px-6 md:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <p className="mb-3 text-xs font-medium uppercase tracking-[0.22em] text-muted">
              Studio Practice
            </p>
            <h2
              id="practice-heading"
              className="font-display text-section-heading font-semibold uppercase text-fg"
            >
              {PRACTICE_HEADING}
            </h2>
          </motion.div>

          <div className="lg:col-span-7">
            <ul className="divide-y divide-border border-y border-border">
              {PRACTICE_SERVICES.map((service, idx) => (
                <motion.li
                  key={service.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.65,
                    delay: idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group py-6 transition-all duration-300 ease-gallery hover:pl-3 md:py-7 md:hover:pl-5"
                >
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                    <div className="flex items-baseline gap-4">
                      <span className="text-xs font-medium tabular-nums tracking-[0.14em] text-muted transition-colors group-hover:text-accent">
                        {service.number}
                      </span>
                      <h3 className="text-xl font-medium tracking-[-0.01em] text-fg transition-colors group-hover:text-accent">
                        {service.title}
                      </h3>
                    </div>
                    <p className="pl-8 text-sm text-muted sm:max-w-sm sm:pl-0 sm:text-right">
                      {service.description}
                    </p>
                  </div>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
