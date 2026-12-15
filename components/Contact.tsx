"use client";

import { useMemo, useRef, useState, type FormEvent } from "react";
import {
  motion,
  useInView,
  useScroll,
  useTransform,
} from "framer-motion";
import { useSafeReducedMotion as useReducedMotion } from "@/hooks/useSafeReducedMotion";
import { ARTIST_PROFILE } from "@/data/artist";
import { SECTION_THEMES } from "@/sections.theme";
import { PIGMENTS, PIGMENT_CYCLE } from "@/timeline.config";
import { Magnetic } from "@/components/motion/Magnetic";
import { Reveal } from "@/components/motion/Reveal";
import { GradientText } from "@/components/motion/GradientText";
import { SectionTheme } from "@/components/SectionTheme";
import { PaintSplat } from "@/components/motion/PaintSplat";
import { DURATIONS, EASINGS, STAGGERS } from "@/motion.config";

interface FormState {
  name: string;
  email: string;
  message: string;
}

export function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const theme = SECTION_THEMES.contact;
  const inView = useInView(sectionRef, { once: true, amount: 0.25 });

  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [feedback, setFeedback] = useState("");
  const [emailHoverIdx, setEmailHoverIdx] = useState(0);

  const { scrollYProgress: sectionProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "center center"],
  });

  const { scrollYProgress: pageProgress } = useScroll();
  const ringOffset = useTransform(pageProgress, [0, 1], [150.8, 0]);
  const headlineScale = useTransform(sectionProgress, [0, 1], [0.94, 1]);

  // 20 rising confetti-like paint droplets when Contact section enters (4s, once)
  const particles = useMemo(
    () =>
      Array.from({ length: 20 }, (_, idx) => ({
        left: `${6 + ((idx * 17) % 88)}%`,
        delay: (idx % 6) * 0.22,
        size: 5 + (idx % 4) * 2,
        driftX: ((idx % 2 === 0 ? 1 : -1) * (18 + (idx % 5) * 8)),
        color: PIGMENT_CYCLE[idx % PIGMENT_CYCLE.length],
      })),
    []
  );

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFeedback("");

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus("error");
      setFeedback("Please complete your name, email address, and message.");
      return;
    }

    setStatus("submitting");
    try {
      const response = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = (await response.json()) as { ok?: boolean; message?: string };

      if (!response.ok || !data.ok) {
        setStatus("error");
        setFeedback(
          data.message ||
            "Unable to send your inquiry right now. Please email directly."
        );
        return;
      }

      setStatus("success");
      setFeedback(
        data.message ||
          "Thank you. Your inquiry has been received by Atelier Mathewos."
      );
      setForm({ name: "", email: "", message: "" });
    } catch {
      setStatus("error");
      setFeedback(
        "Network error while sending your message. Please reach out via email."
      );
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      aria-labelledby="contact-heading"
      className="relative"
    >
      <SectionTheme themeKey="contact" className="py-section-rhythm">
        <PaintSplat
          variant={4}
          color={PIGMENTS.cadmiumYellow}
          className="absolute right-8 top-16 h-28 w-28 opacity-20 md:h-40 md:w-40"
        />

        {/* 20 gentle rising paint-droplet confetti particles (4s, once) */}
        {!prefersReducedMotion && inView && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden"
          >
            {particles.map((pt, idx) => (
              <motion.span
                key={idx}
                initial={{ y: "90vh", x: 0, opacity: 0 }}
                animate={{
                  y: "-10vh",
                  x: pt.driftX,
                  opacity: [0, 0.75, 0.75, 0],
                }}
                transition={{
                  duration: 4.0,
                  delay: pt.delay,
                  ease: EASINGS.out,
                }}
                style={{
                  left: pt.left,
                  width: pt.size,
                  height: pt.size,
                  backgroundColor: pt.color,
                }}
                className="absolute rounded-full"
              />
            ))}
          </div>
        )}

        <div className="mx-auto max-w-container px-6 md:px-12">
          {/* Top numeral + eyebrow */}
          <div className="mb-8 flex items-center gap-6">
            <motion.span
              aria-hidden="true"
              initial={prefersReducedMotion ? false : { opacity: 0.25 }}
              whileInView={{ opacity: 0.9, color: theme.accent }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: DURATIONS.reveal, ease: EASINGS.out }}
              className="section-numeral select-none font-display text-5xl font-bold leading-none tabular-nums sm:text-6xl"
            >
              06
            </motion.span>
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#D4BCCB]">
              Inquiries &amp; Commissions
            </p>
            <span
              aria-hidden="true"
              style={{ backgroundColor: theme.line }}
              className="h-px flex-1"
            />
          </div>

          {/* Enormous "Let's Collaborate" in full pigment-cycling gradient */}
          <motion.h2
            id="contact-heading"
            style={prefersReducedMotion ? undefined : { scale: headlineScale }}
            className="origin-left font-display text-[clamp(3.25rem,13vw,11rem)] font-bold uppercase leading-[0.86]"
          >
            <GradientText>
              Let&apos;s{" "}
              <em className="font-serif font-normal italic tracking-normal">
                Collaborate
              </em>
            </GradientText>
          </motion.h2>

          <div className="mt-14 grid grid-cols-1 gap-14 border-t border-white/15 pt-12 lg:grid-cols-12 lg:gap-16">
            {/* Left column: Magnetic email with pigment-cycling underline + social links + Back to top */}
            <div className="flex flex-col justify-between gap-12 lg:col-span-6">
              <dl className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <dt className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#D4BCCB]">
                    Direct Email
                  </dt>
                  <dd className="mt-2">
                    <Magnetic radius={80}>
                      <a
                        href={`mailto:${ARTIST_PROFILE.contact.email}`}
                        onMouseEnter={() =>
                          setEmailHoverIdx((i) => (i + 1) % PIGMENT_CYCLE.length)
                        }
                        className="group relative inline-block text-xl font-medium text-[#F4F0E8] transition-colors hover:text-[#F5C518] sm:text-2xl"
                      >
                        <span>{ARTIST_PROFILE.contact.email}</span>
                        <span
                          aria-hidden="true"
                          style={{
                            backgroundColor: PIGMENT_CYCLE[emailHoverIdx],
                          }}
                          className="absolute inset-x-0 -bottom-1 h-[2px] origin-left transition-all duration-300 ease-gallery group-hover:scale-x-105"
                        />
                      </a>
                    </Magnetic>
                  </dd>
                </div>

                <motion.div
                  initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: DURATIONS.reveal, ease: EASINGS.out }}
                >
                  <dt className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#D4BCCB]">
                    Phone
                  </dt>
                  <dd className="mt-1.5">
                    <a
                      href={ARTIST_PROFILE.contact.phoneHref}
                      className="text-base text-[#F4F0E8] transition-colors hover:text-[#F5C518]"
                    >
                      {ARTIST_PROFILE.contact.phoneDisplay}
                    </a>
                  </dd>
                </motion.div>

                <motion.div
                  initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{
                    duration: DURATIONS.reveal,
                    delay: STAGGERS.sibling,
                    ease: EASINGS.out,
                  }}
                >
                  <dt className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#D4BCCB]">
                    Location
                  </dt>
                  <dd className="mt-1.5 text-base text-[#F4F0E8]">
                    Location: {ARTIST_PROFILE.location}
                  </dd>
                </motion.div>

                <motion.div
                  initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{
                    duration: DURATIONS.reveal,
                    delay: STAGGERS.sibling * 2,
                    ease: EASINGS.out,
                  }}
                >
                  <dt className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#D4BCCB]">
                    Instagram
                  </dt>
                  <dd className="mt-1.5">
                    <a
                      href={ARTIST_PROFILE.contact.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2 text-base text-[#F4F0E8] transition-colors hover:text-[#F5C518]"
                    >
                      <span>{ARTIST_PROFILE.contact.instagramHandle}</span>
                      <span
                        aria-hidden="true"
                        className="inline-block -rotate-45 transition-transform duration-300 group-hover:rotate-0"
                      >
                        →
                      </span>
                    </a>
                  </dd>
                </motion.div>

                <motion.div
                  initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{
                    duration: DURATIONS.reveal,
                    delay: STAGGERS.sibling * 3,
                    ease: EASINGS.out,
                  }}
                >
                  <dt className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#D4BCCB]">
                    LinkedIn
                  </dt>
                  <dd className="mt-1.5">
                    <a
                      href={ARTIST_PROFILE.contact.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2 text-base text-[#F4F0E8] transition-colors hover:text-[#F5C518]"
                    >
                      <span>{ARTIST_PROFILE.contact.linkedinLabel}</span>
                      <span
                        aria-hidden="true"
                        className="inline-block -rotate-45 transition-transform duration-300 group-hover:rotate-0"
                      >
                        →
                      </span>
                    </a>
                  </dd>
                </motion.div>
              </dl>

              {/* Back to top with SVG scroll-progress ring */}
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={scrollToTop}
                  aria-label="Back to top"
                  className="group relative flex h-16 w-16 items-center justify-center rounded-full text-[#F4F0E8] transition-transform duration-300 hover:scale-105"
                >
                  <svg
                    viewBox="0 0 56 56"
                    className="absolute inset-0 h-full w-full -rotate-90"
                    aria-hidden="true"
                  >
                    <circle
                      cx="28"
                      cy="28"
                      r="24"
                      fill="none"
                      stroke="rgba(244,240,232,0.2)"
                      strokeWidth="1.5"
                    />
                    <motion.circle
                      cx="28"
                      cy="28"
                      r="24"
                      fill="none"
                      stroke={PIGMENTS.cadmiumYellow}
                      strokeWidth="2"
                      strokeDasharray="150.8"
                      style={{
                        strokeDashoffset: prefersReducedMotion ? 0 : ringOffset,
                      }}
                    />
                  </svg>
                  <span className="text-sm transition-transform duration-300 group-hover:-translate-y-1">
                    ↑
                  </span>
                </button>
                <span className="text-[11px] uppercase tracking-[0.18em] text-[#D4BCCB]">
                  Back to Top
                </span>
              </div>
            </div>

            {/* Right column: Commission inquiry form */}
            <Reveal className="lg:col-span-6">
              <form
                onSubmit={handleSubmit}
                noValidate
                className="space-y-6 border border-white/15 bg-[#2A0921]/75 p-6 backdrop-blur-sm sm:p-8"
              >
                <div className="space-y-1">
                  <h3 className="text-lg font-medium text-[#F4F0E8]">
                    Studio &amp; Commission Inquiry
                  </h3>
                  <p className="text-sm text-[#D4BCCB]">
                    For available works, private viewings, exhibitions, or commissioned paintings.
                  </p>
                </div>

                <div>
                  <label
                    htmlFor="inquiry-name"
                    className="mb-2 block text-[11px] font-medium uppercase tracking-[0.16em] text-[#D4BCCB]"
                  >
                    Name
                  </label>
                  <input
                    id="inquiry-name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, name: e.target.value }))
                    }
                    placeholder="Your full name"
                    className="w-full border border-white/20 bg-[#1B0515] px-4 py-3 text-sm text-[#F4F0E8] placeholder:text-[#D4BCCB]/55 focus:border-[#F5C518] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="inquiry-email"
                    className="mb-2 block text-[11px] font-medium uppercase tracking-[0.16em] text-[#D4BCCB]"
                  >
                    Email
                  </label>
                  <input
                    id="inquiry-email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, email: e.target.value }))
                    }
                    placeholder="you@example.com"
                    className="w-full border border-white/20 bg-[#1B0515] px-4 py-3 text-sm text-[#F4F0E8] placeholder:text-[#D4BCCB]/55 focus:border-[#F5C518] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="inquiry-message"
                    className="mb-2 block text-[11px] font-medium uppercase tracking-[0.16em] text-[#D4BCCB]"
                  >
                    Message
                  </label>
                  <textarea
                    id="inquiry-message"
                    name="message"
                    rows={4}
                    required
                    value={form.message}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, message: e.target.value }))
                    }
                    placeholder="Share details about the work, space, timeline, or exhibition..."
                    className="w-full resize-y border border-white/20 bg-[#1B0515] px-4 py-3 text-sm text-[#F4F0E8] placeholder:text-[#D4BCCB]/55 focus:border-[#F5C518] focus:outline-none"
                  />
                </div>

                {feedback && (
                  <p
                    role="status"
                    aria-live="polite"
                    className={`text-sm ${
                      status === "error" ? "text-[#F5C518]" : "text-[#F4F0E8]"
                    }`}
                  >
                    {feedback}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === "submitting"}
                  style={
                    { "--btn-pigment": PIGMENTS.cadmiumYellow } as React.CSSProperties
                  }
                  className="btn-sweep inline-flex w-full items-center justify-center border border-[#F4F0E8] bg-[#F4F0E8] px-7 py-3.5 text-[11px] font-medium uppercase tracking-[0.18em] text-[#151311] transition-colors hover:border-[#F5C518] hover:text-[#151311] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                >
                  {status === "submitting" ? "Sending Inquiry..." : "Send Inquiry"}
                </button>
              </form>
            </Reveal>
          </div>
        </div>
      </SectionTheme>
    </section>
  );
}
