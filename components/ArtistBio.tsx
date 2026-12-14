"use client";

import {
  motion,
  useReducedMotion,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { ARTIST_BIO_SENTENCES } from "@/data/artist";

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
  const start = (index / total) * 0.55;
  const end = Math.min(start + 0.12, 0.72);
  const opacity = useTransform(progress, [start, end], [0.42, 1]);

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
      <p
        className={`max-w-2xl text-base leading-[1.65] text-[#F6F3EE] md:text-lg ${className}`}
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
    );
  }

  return (
    <div
      className={`space-y-4 text-base leading-[1.65] ${
        variant === "hero" ? "max-w-2xl text-[#F6F3EE]/95 md:text-lg" : "max-w-2xl text-fg/90"
      } ${className}`}
    >
      {ARTIST_BIO_SENTENCES.map((sentence, idx) => (
        <p key={idx}>{sentence}</p>
      ))}
    </div>
  );
}
