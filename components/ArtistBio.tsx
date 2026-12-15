"use client";

import {
  motion,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { useSafeReducedMotion as useReducedMotion } from "@/hooks/useSafeReducedMotion";
import { ARTIST_BIO_SENTENCES } from "@/data/artist";
import { DURATIONS, EASINGS, STAGGERS } from "@/motion.config";

interface ArtistBioProps {
  variant?: "hero" | "editorial";
  scrollProgress?: MotionValue<number>;
  className?: string;
}

function ScrollWord({
  word,
  index,
  total,
  progress,
}: {
  word: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const start = (index / total) * 0.52;
  const end = Math.min(start + 0.14, 0.72);
  const opacity = useTransform(progress, [start, end], [0.15, 1]);

  return (
    <motion.span style={{ opacity }} className="inline-block">
      {word}
      {"\u00A0"}
    </motion.span>
  );
}

export function ArtistBio({
  variant = "editorial",
  scrollProgress,
  className = "",
}: ArtistBioProps) {
  const prefersReducedMotion = useReducedMotion();
  const fullText = ARTIST_BIO_SENTENCES.join(" ");

  if (variant === "hero" && scrollProgress && !prefersReducedMotion) {
    const words = fullText.split(" ");
    return (
      <>
        {/* Desktop: scroll-linked word-by-word reveal (0.15 -> 1) */}
        <p
          className={`hidden max-w-2xl text-base leading-[1.7] text-fg-light md:block md:text-lg ${className}`}
        >
          {words.map((word, idx) => (
            <ScrollWord
              key={`${word}-${idx}`}
              word={word}
              index={idx}
              total={words.length}
              progress={scrollProgress}
            />
          ))}
        </p>

        {/* Mobile: simple masked line-by-line reveal */}
        <div
          className={`space-y-3 text-base leading-[1.7] text-fg-light/95 md:hidden ${className}`}
        >
          {ARTIST_BIO_SENTENCES.map((sentence, idx) => (
            <div key={idx} className="overflow-hidden">
              <motion.p
                initial={{ y: "105%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{
                  duration: DURATIONS.reveal,
                  delay: 0.25 + idx * STAGGERS.line,
                  ease: EASINGS.expo,
                }}
              >
                {sentence}
              </motion.p>
            </div>
          ))}
        </div>
      </>
    );
  }

  return (
    <div
      className={`space-y-4 text-base leading-[1.7] ${
        variant === "hero"
          ? "max-w-2xl text-fg-light/95 md:text-lg"
          : "max-w-2xl text-current/90"
      } ${className}`}
    >
      {ARTIST_BIO_SENTENCES.map((sentence, idx) => (
        <p key={idx}>{sentence}</p>
      ))}
    </div>
  );
}
