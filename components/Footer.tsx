"use client";

import { ARTIST_PROFILE } from "@/data/artist";
import { Reveal } from "@/components/motion/Reveal";

export function Footer() {
  return (
    <footer className="border-t border-white/15 bg-[#3A0F2E] py-8 text-[11px] uppercase tracking-[0.14em] text-[#D4BCCB]">
      <Reveal delay={0.1} y={14}>
        <div className="mx-auto flex max-w-container flex-col items-start justify-between gap-3 px-6 sm:flex-row sm:items-center md:px-12">
          <p>© 2026 Mathewos Atelier. All rights reserved.</p>
          <p>Designed and Developed by {ARTIST_PROFILE.credit}</p>
        </div>
      </Reveal>
    </footer>
  );
}
