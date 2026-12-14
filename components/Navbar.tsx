"use client";

import { useEffect, useState } from "react";
import { ARTIST_PROFILE } from "@/data/artist";

const NAV_LINKS = [
  { href: "#gallery", label: "Gallery" },
  { href: "#practice", label: "Practice" },
  { href: "#studio", label: "Studio" },
  { href: "#press", label: "Press" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-500 ${
        scrolled
          ? "border-b border-border/80 bg-bg/90 text-fg backdrop-blur-md"
          : "bg-transparent text-[#F6F3EE]"
      }`}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 max-w-container items-center justify-between px-6 md:px-12"
      >
        <a
          href="#top"
          className="font-display text-xl font-bold uppercase tracking-[0.06em] transition-opacity hover:opacity-75"
        >
          {ARTIST_PROFILE.brandName}
        </a>

        <ul className="hidden items-center gap-7 text-xs font-medium uppercase tracking-[0.14em] sm:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="relative py-1 transition-opacity hover:opacity-70"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          className={`border px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.14em] transition-colors sm:hidden ${
            scrolled
              ? "border-fg/30 text-fg hover:border-accent hover:text-accent"
              : "border-[#F6F3EE]/40 text-[#F6F3EE] hover:border-[#F6F3EE]"
          }`}
        >
          Inquire
        </a>
      </nav>
    </header>
  );
}
