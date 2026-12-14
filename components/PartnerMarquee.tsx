"use client";

import Image from "next/image";
import { PARTNERS } from "@/data/partners";
import { SECTION_THEMES } from "@/sections.theme";
import { PIGMENT_CYCLE } from "@/timeline.config";
import { Marquee } from "@/components/motion/Marquee";
import { Reveal } from "@/components/motion/Reveal";
import { SectionTheme } from "@/components/SectionTheme";
import { PaintSplat } from "@/components/motion/PaintSplat";
import { SectionDivider } from "@/components/motion/BrushUnderline";

export function PartnerMarquee() {
  return (
    <section
      id="marquee"
      aria-label="Exhibited and Collaborated With"
      className="relative"
    >
      <SectionTheme themeKey="marquee" className="pt-20 md:pt-28">
        <PaintSplat
          variant={6}
          color={PIGMENT_CYCLE[7]}
          className="absolute right-8 top-10 h-24 w-24 opacity-15 md:h-32 md:w-32"
        />

        <div className="mx-auto max-w-container px-6 md:px-12">
          <Reveal>
            <p className="mb-10 text-center text-[11px] font-medium uppercase tracking-[0.2em] opacity-80">
              Exhibited &amp; Collaborated With
            </p>
          </Reveal>
        </div>

        <div className="mx-auto max-w-container px-6 pb-20 md:px-12 md:pb-28">
          <Marquee>
            {PARTNERS.map((partner, idx) => {
              const glow = PIGMENT_CYCLE[idx % PIGMENT_CYCLE.length];
              return (
                <div
                  key={partner.id}
                  title={`${partner.name} — ${partner.role}`}
                  style={{ "--glow": glow } as React.CSSProperties}
                  className="flex shrink-0 items-center justify-center opacity-60 grayscale transition-all duration-300 ease-gallery hover:scale-[1.08] hover:opacity-100 hover:grayscale-0 hover:drop-shadow-[0_6px_18px_var(--glow)]"
                >
                  <Image
                    src={partner.logo}
                    alt={partner.name}
                    width={180}
                    height={54}
                    className="h-11 w-auto object-contain"
                  />
                </div>
              );
            })}
          </Marquee>
        </div>

        <SectionDivider fillColor={SECTION_THEMES.press.bg} />
      </SectionTheme>
    </section>
  );
}
