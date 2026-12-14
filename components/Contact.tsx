"use client";

import { useRef, useState, type FormEvent } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ARTIST_PROFILE } from "@/data/artist";
import { Magnetic } from "@/components/motion/Magnetic";
import { Reveal } from "@/components/motion/Reveal";
import { DURATIONS, EASINGS, STAGGERS } from "@/motion.config";

interface FormState {
  name: string;
  email: string;
  message: string;
}

export function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [feedback, setFeedback] = useState("");

  const { scrollYProgress: sectionProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "center center"],
  });

  const { scrollYProgress: pageProgress } = useScroll();
  const ringOffset = useTransform(pageProgress, [0, 1], [150.8, 0]);
  const headlineScale = useTransform(sectionProgress, [0, 1], [0.94, 1]);
  const headlineTracking = useTransform(
    sectionProgress,
    [0, 1],
    ["-0.04em", "-0.015em"]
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
      className="py-section-rhythm text-fg-light"
    >
      <div className="mx-auto max-w-container px-6 md:px-12">
        {/* Top numeral + eyebrow */}
        <div className="mb-8 flex items-center gap-6">
          <span
            aria-hidden="true"
            className="section-numeral select-none font-display text-4xl font-bold leading-none tabular-nums opacity-30 sm:text-5xl"
          >
            06
          </span>
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-muted-dark">
            Inquiries &amp; Commissions
          </p>
          <span aria-hidden="true" className="h-px flex-1 bg-border-dark" />
        </div>

        {/* Enormous scroll-reactive headline */}
        <motion.h2
          id="contact-heading"
          style={
            prefersReducedMotion
              ? undefined
              : { scale: headlineScale, letterSpacing: headlineTracking }
          }
          className="origin-left font-display text-[clamp(3.25rem,13vw,11rem)] font-bold uppercase leading-[0.86] text-fg-light"
        >
          Let&apos;s{" "}
          <em className="font-serif font-normal italic tracking-normal text-accent">
            Collaborate
          </em>
        </motion.h2>

        <div className="mt-14 grid grid-cols-1 gap-14 border-t border-border-dark pt-12 lg:grid-cols-12 lg:gap-16">
          {/* Left column: Magnetic email, staggered social links, Back to top progress button */}
          <div className="flex flex-col justify-between gap-12 lg:col-span-6">
            <dl className="grid grid-cols-1 gap-8 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <dt className="text-[11px] font-medium uppercase tracking-[0.16em] text-muted-dark">
                  Direct Email
                </dt>
                <dd className="mt-2">
                  <Magnetic radius={80}>
                    <a
                      href={`mailto:${ARTIST_PROFILE.contact.email}`}
                      className="group relative inline-block text-xl font-medium text-fg-light transition-colors hover:text-accent sm:text-2xl"
                    >
                      <span>{ARTIST_PROFILE.contact.email}</span>
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 -bottom-1 h-px origin-left bg-accent transition-transform duration-300 ease-gallery group-hover:scale-x-105"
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
                <dt className="text-[11px] font-medium uppercase tracking-[0.16em] text-muted-dark">
                  Phone
                </dt>
                <dd className="mt-1.5">
                  <a
                    href={ARTIST_PROFILE.contact.phoneHref}
                    className="group inline-flex items-center gap-2 text-base text-fg-light transition-colors hover:text-accent"
                  >
                    <span>{ARTIST_PROFILE.contact.phoneDisplay}</span>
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
                <dt className="text-[11px] font-medium uppercase tracking-[0.16em] text-muted-dark">
                  Location
                </dt>
                <dd className="mt-1.5 text-base text-fg-light">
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
                <dt className="text-[11px] font-medium uppercase tracking-[0.16em] text-muted-dark">
                  Instagram
                </dt>
                <dd className="mt-1.5">
                  <a
                    href={ARTIST_PROFILE.contact.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 text-base text-fg-light transition-colors hover:text-accent"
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
                <dt className="text-[11px] font-medium uppercase tracking-[0.16em] text-muted-dark">
                  LinkedIn
                </dt>
                <dd className="mt-1.5">
                  <a
                    href={ARTIST_PROFILE.contact.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 text-base text-fg-light transition-colors hover:text-accent"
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

            {/* Large circular Back-to-top button with SVG scroll-progress ring */}
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={scrollToTop}
                aria-label="Back to top"
                className="group relative flex h-16 w-16 items-center justify-center rounded-full text-fg-light transition-transform duration-300 hover:scale-105"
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
                    stroke="rgba(244,240,232,0.16)"
                    strokeWidth="1.5"
                  />
                  <motion.circle
                    cx="28"
                    cy="28"
                    r="24"
                    fill="none"
                    stroke="#B4532A"
                    strokeWidth="1.75"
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
              <span className="text-[11px] uppercase tracking-[0.18em] text-muted-dark">
                Back to Top
              </span>
            </div>
          </div>

          {/* Right column: Commission inquiry form */}
          <Reveal className="lg:col-span-6">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="space-y-6 border border-border-dark bg-surface-dark/70 p-6 sm:p-8"
            >
              <div className="space-y-1">
                <h3 className="text-lg font-medium text-fg-light">
                  Studio &amp; Commission Inquiry
                </h3>
                <p className="text-sm text-muted-dark">
                  For available works, private viewings, exhibitions, or commissioned paintings.
                </p>
              </div>

              <div>
                <label
                  htmlFor="inquiry-name"
                  className="mb-2 block text-[11px] font-medium uppercase tracking-[0.16em] text-muted-dark"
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
                  className="w-full border border-border-dark bg-bg-dark px-4 py-3 text-sm text-fg-light placeholder:text-muted-dark/60 focus:border-accent focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="inquiry-email"
                  className="mb-2 block text-[11px] font-medium uppercase tracking-[0.16em] text-muted-dark"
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
                  className="w-full border border-border-dark bg-bg-dark px-4 py-3 text-sm text-fg-light placeholder:text-muted-dark/60 focus:border-accent focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="inquiry-message"
                  className="mb-2 block text-[11px] font-medium uppercase tracking-[0.16em] text-muted-dark"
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
                  className="w-full resize-y border border-border-dark bg-bg-dark px-4 py-3 text-sm text-fg-light placeholder:text-muted-dark/60 focus:border-accent focus:outline-none"
                />
              </div>

              {feedback && (
                <p
                  role="status"
                  aria-live="polite"
                  className={`text-sm ${
                    status === "error" ? "text-accent" : "text-fg-light"
                  }`}
                >
                  {feedback}
                </p>
              )}

              <button
                type="submit"
                disabled={status === "submitting"}
                className="btn-sweep inline-flex w-full items-center justify-center border border-fg-light bg-fg-light px-7 py-3.5 text-[11px] font-medium uppercase tracking-[0.18em] text-bg-dark transition-colors hover:border-accent hover:text-fg-light disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
              >
                {status === "submitting" ? "Sending Inquiry..." : "Send Inquiry"}
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
