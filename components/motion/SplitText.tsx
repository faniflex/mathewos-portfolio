"use client";

import { motion } from "framer-motion";
import { useSafeReducedMotion as useReducedMotion } from "@/hooks/useSafeReducedMotion";
import { DURATIONS, EASINGS, STAGGERS } from "@/motion.config";

interface SplitTextProps {
  text: string;
  mode?: "chars" | "lines" | "words";
  as?: "h1" | "h2" | "h3" | "p" | "span";
  delay?: number;
  stagger?: number;
  rotateChars?: boolean;
  trigger?: "inView" | "mount";
  ready?: boolean;
  className?: string;
  italicTokens?: string[];
}

export function SplitText({
  text,
  mode = "lines",
  as = "h2",
  delay = 0,
  stagger,
  rotateChars = true,
  trigger = "inView",
  ready = true,
  className = "",
  italicTokens = [],
}: SplitTextProps) {
  const prefersReducedMotion = useReducedMotion();
  const Tag = motion[as];

  const isItalic = (token: string) =>
    italicTokens.some(
      (match) => token.toLowerCase().replace(/[.,]/g, "") === match.toLowerCase()
    );

  if (prefersReducedMotion) {
    return (
      <Tag
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.35, delay }}
        className={className}
      >
        {text.split(" ").map((word, idx, arr) => (
          <span key={`${word}-${idx}`}>
            {isItalic(word) ? (
              <em className="font-serif font-normal italic tracking-normal">
                {word}
              </em>
            ) : (
              word
            )}
            {idx < arr.length - 1 ? " " : ""}
          </span>
        ))}
      </Tag>
    );
  }

  if (mode === "chars") {
    const words = text.split(" ");
    const step = stagger ?? STAGGERS.char;
    let charCounter = 0;

    return (
      <Tag
        aria-label={text}
        className={`flex flex-wrap ${className}`}
      >
        {words.map((word, wordIdx) => {
          const italic = isItalic(word);
          const chars = Array.from(word);
          return (
            <span
              key={`${word}-${wordIdx}`}
              className={`inline-flex overflow-hidden ${
                italic ? "font-serif font-normal italic tracking-normal" : ""
              }`}
            >
              {chars.map((char, cIdx) => {
                const currentIdx = charCounter++;
                const charDelay = delay + currentIdx * step;
                return (
                  <motion.span
                    key={`${char}-${cIdx}`}
                    aria-hidden="true"
                    initial={{
                      y: "105%",
                      rotate: rotateChars ? 6 : 0,
                      opacity: 0,
                    }}
                    {...(trigger === "mount"
                      ? {
                          animate: ready
                            ? { y: "0%", rotate: 0, opacity: 1 }
                            : { y: "105%", rotate: rotateChars ? 6 : 0, opacity: 0 },
                        }
                      : {
                          whileInView: { y: "0%", rotate: 0, opacity: 1 },
                          viewport: { once: true, amount: 0.35 },
                        })}
                    transition={{
                      duration: DURATIONS.reveal,
                      delay: charDelay,
                      ease: EASINGS.expo,
                    }}
                    className="inline-block origin-bottom-left"
                  >
                    {char}
                  </motion.span>
                );
              })}
              {wordIdx < words.length - 1 && (
                <span aria-hidden="true" className="inline-block">
                  {"\u00A0"}
                </span>
              )}
            </span>
          );
        })}
      </Tag>
    );
  }

  // Lines or words mode: masked rise (y: 110% -> 0)
  const items = mode === "lines" ? text.split("\n") : text.split(" ");
  const step = stagger ?? STAGGERS.line;

  return (
    <Tag className={className}>
      {items.map((item, idx) => {
        const content =
          mode === "lines"
            ? item.split(" ").map((w, wIdx, arr) => (
                <span key={`${w}-${wIdx}`}>
                  {isItalic(w) ? (
                    <em className="font-serif font-normal italic tracking-normal">
                      {w}
                    </em>
                  ) : (
                    w
                  )}
                  {wIdx < arr.length - 1 ? " " : ""}
                </span>
              ))
            : isItalic(item)
            ? <em className="font-serif font-normal italic tracking-normal">{item}</em>
            : item;

        return (
          <span
            key={`${item}-${idx}`}
            className={
              mode === "lines"
                ? "block overflow-hidden"
                : "inline-block overflow-hidden align-bottom"
            }
          >
            <motion.span
              initial={{ y: "110%", opacity: 0 }}
              {...(trigger === "mount"
                ? {
                    animate: ready
                      ? { y: "0%", opacity: 1 }
                      : { y: "110%", opacity: 0 },
                  }
                : {
                    whileInView: { y: "0%", opacity: 1 },
                    viewport: { once: true, amount: 0.3 },
                  })}
              transition={{
                duration: DURATIONS.reveal,
                delay: delay + idx * step,
                ease: EASINGS.expo,
              }}
              className="inline-block"
            >
              {content}
              {mode === "words" && idx < items.length - 1 ? "\u00A0" : ""}
            </motion.span>
          </span>
        );
      })}
    </Tag>
  );
}
