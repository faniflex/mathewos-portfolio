"use client";

import { useState, type FormEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ARTIST_PROFILE } from "@/data/artist";

interface FormState {
  name: string;
  email: string;
  message: string;
}

export function Contact() {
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
          data.message || "Unable to send your inquiry right now. Please email directly."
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

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-bg py-section-sm md:py-section-lg"
    >
      <div className="mx-auto max-w-container px-6 md:px-12">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left column: Heading + direct contact links */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-10 lg:col-span-6"
          >
            <div>
              <p className="mb-3 text-xs font-medium uppercase tracking-[0.22em] text-muted">
                Inquiries &amp; Commissions
              </p>
              <h2
                id="contact-heading"
                className="font-display text-5xl font-bold uppercase leading-[0.95] tracking-[-0.02em] text-fg sm:text-6xl md:text-7xl"
              >
                Let&apos;s Collaborate
              </h2>
            </div>

            <dl className="grid grid-cols-1 gap-6 border-t border-border pt-8 sm:grid-cols-2">
              <div>
                <dt className="text-xs font-medium uppercase tracking-[0.18em] text-muted">
                  Email
                </dt>
                <dd className="mt-1.5">
                  <a
                    href={`mailto:${ARTIST_PROFILE.contact.email}`}
                    className="text-base text-fg underline decoration-border underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                  >
                    {ARTIST_PROFILE.contact.email}
                  </a>
                </dd>
              </div>

              <div>
                <dt className="text-xs font-medium uppercase tracking-[0.18em] text-muted">
                  Phone
                </dt>
                <dd className="mt-1.5">
                  <a
                    href={ARTIST_PROFILE.contact.phoneHref}
                    className="text-base text-fg underline decoration-border underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                  >
                    {ARTIST_PROFILE.contact.phoneDisplay}
                  </a>
                </dd>
              </div>

              <div>
                <dt className="text-xs font-medium uppercase tracking-[0.18em] text-muted">
                  Instagram
                </dt>
                <dd className="mt-1.5">
                  <a
                    href={ARTIST_PROFILE.contact.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-base text-fg underline decoration-border underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                  >
                    {ARTIST_PROFILE.contact.instagramHandle}
                  </a>
                </dd>
              </div>

              <div>
                <dt className="text-xs font-medium uppercase tracking-[0.18em] text-muted">
                  LinkedIn
                </dt>
                <dd className="mt-1.5">
                  <a
                    href={ARTIST_PROFILE.contact.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-base text-fg underline decoration-border underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                  >
                    {ARTIST_PROFILE.contact.linkedinLabel}
                  </a>
                </dd>
              </div>

              <div className="sm:col-span-2">
                <dt className="text-xs font-medium uppercase tracking-[0.18em] text-muted">
                  Location
                </dt>
                <dd className="mt-1.5 text-base text-fg">
                  Location: {ARTIST_PROFILE.location}
                </dd>
              </div>
            </dl>
          </motion.div>

          {/* Right column: Commission inquiry form */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="space-y-6 border border-border bg-surface/40 p-6 sm:p-8"
            >
              <div className="space-y-1">
                <h3 className="text-lg font-medium text-fg">
                  Studio &amp; Commission Inquiry
                </h3>
                <p className="text-sm text-muted">
                  For available works, private viewings, exhibitions, or commissioned paintings.
                </p>
              </div>

              <div>
                <label
                  htmlFor="inquiry-name"
                  className="mb-2 block text-xs font-medium uppercase tracking-[0.16em] text-muted"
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
                  className="w-full border border-border bg-bg px-4 py-3 text-sm text-fg placeholder:text-muted/70 focus:border-accent focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="inquiry-email"
                  className="mb-2 block text-xs font-medium uppercase tracking-[0.16em] text-muted"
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
                  className="w-full border border-border bg-bg px-4 py-3 text-sm text-fg placeholder:text-muted/70 focus:border-accent focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="inquiry-message"
                  className="mb-2 block text-xs font-medium uppercase tracking-[0.16em] text-muted"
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
                  className="w-full resize-y border border-border bg-bg px-4 py-3 text-sm text-fg placeholder:text-muted/70 focus:border-accent focus:outline-none"
                />
              </div>

              {feedback && (
                <p
                  role="status"
                  aria-live="polite"
                  className={`text-sm ${
                    status === "error" ? "text-accent" : "text-fg"
                  }`}
                >
                  {feedback}
                </p>
              )}

              <button
                type="submit"
                disabled={status === "submitting"}
                className="inline-flex w-full items-center justify-center bg-fg px-6 py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-bg transition-colors hover:bg-accent disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
              >
                {status === "submitting" ? "Sending Inquiry..." : "Send Inquiry"}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
