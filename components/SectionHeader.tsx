"use client";

import { motion } from "framer-motion";
import { useSafeReducedMotion as useReducedMotion } from "@/hooks/useSafeReducedMotion";
import { EASINGS } from "@/motion.config";
import { BrushUnderline } from "@/components/motion/BrushUnderline";

interface SectionHeaderProps {
  numeral: string;
  eyebrow: string;
  title: string;
  highlightWord?: string;
  accentColor?: string;
  headingId?: string;
  withBrushUnderline?: boolean;
  isDark?: boolean;
}

export function SectionHeader({
  numeral,
  eyebrow,
  title,
  highlightWord,
  accentColor = "var(--accent)",
  headingId,
  withBrushUnderline = true,
  isDark = false,
}: SectionHeaderProps) {
  const prefersReducedMotion = useReducedMotion();
  const words = title.split(" ");

  return (
    <div className="flex items-start gap-4 sm:gap-8">
      {/* Outlined section numeral that fills with section pigment on enter */}
      <motion.span
        aria-hidden="true"
        initial={prefersReducedMotion ? false : { opacity: 0.25 }}
        whileInView={{ opacity: 0.85, color: accentColor }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 1.1, ease: EASINGS.out }}
        className="section-numeral select-none font-display text-5xl font-bold leading-none tabular-nums sm:text-7xl"
      >
        {numeral}
      </motion.span>

      <div className="space-y-3">
        <p className="text-[11px] font-medium uppercase tracking-[0.18em] opacity-75">
          {eyebrow}
        </p>

        <div>
          <motion.h2
            id={headingId}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 1.1, ease: EASINGS.out }}
            className="font-display text-section-heading font-bold uppercase"
          >
            {words.map((word, idx) => {
              const clean = word.toLowerCase().replace(/[.,]/g, "");
              const isHighlight =
                highlightWord && clean === highlightWord.toLowerCase().replace(/[.,]/g, "");

              if (isHighlight) {
                return (
                  <span key={`${word}-${idx}`} className="relative inline-block px-1">
                    {/* Colored highlighter swipe behind italic serif word */}
                    <motion.span
                      aria-hidden="true"
                      initial={prefersReducedMotion ? false : { scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true, amount: 0.6 }}
                      transition={{ duration: 0.9, delay: 0.2, ease: EASINGS.expo }}
                      style={{
                        backgroundColor: accentColor,
                        opacity: isDark ? 0.34 : 0.22,
                      }}
                      className="pointer-events-none absolute inset-x-0 bottom-[0.06em] top-[0.18em] -z-10 origin-left"
                    />
                    <em className="font-serif font-normal italic tracking-normal">
                      {word}
                    </em>
                    {idx < words.length - 1 ? " " : ""}
                  </span>
                );
              }

              return (
                <span key={`${word}-${idx}`}>
                  {word}
                  {idx < words.length - 1 ? " " : ""}
                </span>
              );
            })}
          </motion.h2>

          {withBrushUnderline && (
            <BrushUnderline color={accentColor} className="mt-2.5" />
          )}
        </div>
      </div>
    </div>
  );
}
