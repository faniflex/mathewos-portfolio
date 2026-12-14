"use client";

import Image from "next/image";
import { PARTNERS } from "@/data/partners";
import { Marquee } from "@/components/motion/Marquee";
import { Reveal } from "@/components/motion/Reveal";

export function PartnerMarquee() {
  return (
    <section
      aria-label="Exhibited and Collaborated With"
      className="border-b border-border py-16 md:py-24"
    >
      <div className="mx-auto max-w-container px-6 md:px-12">
        <Reveal>
          <p className="mb-10 text-center text-[11px] font-medium uppercase tracking-[0.2em] text-muted">
            Exhibited &amp; Collaborated With
          </p>
        </Reveal>
      </div>

      <div className="mx-auto max-w-container px-6 md:px-12">
        <Marquee>
          {PARTNERS.map((partner) => (
            <div
              key={partner.id}
              title={`${partner.name} — ${partner.role}`}
              className="flex shrink-0 items-center justify-center opacity-55 grayscale transition-all duration-300 ease-gallery hover:scale-[1.08] hover:opacity-100 hover:grayscale-0"
            >
              <Image
                src={partner.logo}
                alt={partner.name}
                width={180}
                height={54}
                className="h-11 w-auto object-contain"
              />
            </div>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
