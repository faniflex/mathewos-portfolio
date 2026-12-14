"use client";

import { SplitText } from "@/components/motion/SplitText";
import { PaintStrokeUnderline } from "@/components/motion/PaintStrokeUnderline";

interface SectionHeaderProps {
  numeral: string;
  eyebrow: string;
  title: string;
  italicTokens?: string[];
  headingId?: string;
  withPaintStroke?: boolean;
  dark?: boolean;
}

export function SectionHeader({
  numeral,
  eyebrow,
  title,
  italicTokens = [],
  headingId,
  withPaintStroke = false,
  dark = false,
}: SectionHeaderProps) {
  return (
    <div className="flex items-start gap-4 sm:gap-8">
      <span
        aria-hidden="true"
        className={`section-numeral select-none font-display text-5xl font-bold leading-none tabular-nums opacity-30 sm:text-7xl ${
          dark ? "text-fg-light" : "text-fg"
        }`}
      >
        {numeral}
      </span>

      <div className="space-y-3">
        <p
          className={`text-[11px] font-medium uppercase tracking-[0.18em] ${
            dark ? "text-muted-dark" : "text-muted"
          }`}
        >
          {eyebrow}
        </p>

        <div>
          <SplitText
            text={title}
            mode="chars"
            as="h2"
            italicTokens={italicTokens}
            className={`font-display text-section-heading font-bold uppercase ${
              dark ? "text-fg-light" : "text-fg"
            }`}
          />
          {headingId && <span id={headingId} className="sr-only">{title}</span>}
          {withPaintStroke && <PaintStrokeUnderline className="mt-2" />}
        </div>
      </div>
    </div>
  );
}
