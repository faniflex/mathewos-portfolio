"use client";

import {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { motion, useSpring } from "framer-motion";
import { useSafeReducedMotion as useReducedMotion } from "@/hooks/useSafeReducedMotion";
import { EASINGS, SPRINGS, TYPEWRITER } from "@/motion.config";
import { useTypewriter } from "@/hooks/useTypewriter";

export interface TypeNameProps {
  text?: string;
  lines?: string[];
  speed?: number;
  jitter?: number;
  linePause?: number;
  startDelay?: number;
  caret?: boolean;
  caretHoldMs?: number;
  variant?: "pop" | "paint";
  emphasizeLast?: boolean;
  as?: "h1" | "h2" | "p" | "span" | "div";
  ariaLabel?: string;
  active?: boolean;
  instant?: boolean;
  controlledCount?: number;
  lineOffset?: number;
  totalAcrossLines?: number;
  className?: string;
  lineClassName?: string;
  italicLineIndex?: number;
  onLetter?: (revealedCount: number, totalLetters: number) => void;
  onProgress?: (
    progress: number,
    revealedCount: number,
    totalLetters: number
  ) => void;
  onComplete?: () => void;
}

interface TypeLineProps {
  line: string;
  globalStartIndex: number;
  revealedCount: number;
  totalAllLetters: number;
  showCaret: boolean;
  caretFading: boolean;
  variant: "pop" | "paint";
  emphasizeLast: boolean;
  isItalic: boolean;
  lineClassName: string;
  prefersReducedMotion: boolean;
}

function TypeLine({
  line,
  globalStartIndex,
  revealedCount,
  totalAllLetters,
  showCaret,
  caretFading,
  variant,
  emphasizeLast,
  isItalic,
  lineClassName,
  prefersReducedMotion,
}: TypeLineProps) {
  const letterRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const lineContainerRef = useRef<HTMLSpanElement>(null);
  const caretX = useSpring(0, SPRINGS.caret);
  const [caretReady, setCaretReady] = useState(false);

  const revealedInLine = Math.max(
    0,
    Math.min(line.length, revealedCount - globalStartIndex)
  );

  useLayoutEffect(() => {
    if (!showCaret || prefersReducedMotion) return;
    const updateCaretPos = () => {
      if (revealedInLine === 0) {
        const firstEl = letterRefs.current[0];
        if (firstEl) {
          caretX.set(Math.max(0, firstEl.offsetLeft - 4));
          setCaretReady(true);
        }
      } else {
        const activeEl = letterRefs.current[revealedInLine - 1];
        if (activeEl) {
          caretX.set(activeEl.offsetLeft + activeEl.offsetWidth + 3);
          setCaretReady(true);
        }
      }
    };

    updateCaretPos();

    const container = lineContainerRef.current;
    if (!container || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(updateCaretPos);
    ro.observe(container);
    return () => ro.disconnect();
  }, [caretX, prefersReducedMotion, revealedInLine, showCaret]);

  return (
    <span
      ref={lineContainerRef}
      aria-hidden="true"
      className={`relative inline-flex items-baseline justify-center whitespace-pre ${
        isItalic ? "font-serif font-normal italic tracking-normal" : ""
      } ${lineClassName}`}
    >
      {Array.from(line).map((char, idx) => {
        const globalIdx = globalStartIndex + idx;
        const isRevealed = globalIdx < revealedCount;
        const isFinalLetter =
          emphasizeLast && globalIdx === totalAllLetters - 1;

        if (prefersReducedMotion) {
          return (
            <span
              key={`${char}-${idx}`}
              className="inline-block"
            >
              {char}
            </span>
          );
        }

        if (variant === "paint") {
          return (
            <motion.span
              key={`${char}-${idx}`}
              ref={(el) => {
                letterRefs.current[idx] = el;
              }}
              initial={false}
              animate={
                isRevealed
                  ? {
                      opacity: 1,
                      clipPath: "inset(0% 0% 0% 0%)",
                      y: 0,
                      scale: isFinalLetter ? [0.92, 1.15, 1] : 1,
                    }
                  : {
                      opacity: 0,
                      clipPath: "inset(0% 100% 0% 0%)",
                      y: 8,
                      scale: 0.95,
                    }
              }
              transition={{
                duration: isFinalLetter ? 0.24 : TYPEWRITER.letterDuration,
                ease: EASINGS.out,
              }}
              className="relative inline-block"
            >
              <span
                className={`transition-colors duration-200 ${
                  isFinalLetter && isRevealed ? "animate-accent-flash" : ""
                }`}
              >
                {char}
              </span>
            </motion.span>
          );
        }

        return (
          <motion.span
            key={`${char}-${idx}`}
            ref={(el) => {
              letterRefs.current[idx] = el;
            }}
            initial={false}
            animate={
              isRevealed
                ? isFinalLetter
                  ? {
                      opacity: 1,
                      y: 0,
                      scale: [0.92, 1.15, 1],
                      color: ["var(--accent)", "var(--accent)", "currentColor"],
                    }
                  : {
                      opacity: 1,
                      y: 0,
                      scale: 1,
                    }
                : {
                    opacity: 0,
                    y: 12,
                    scale: 0.92,
                  }
            }
            transition={{
              duration: isFinalLetter ? 0.22 : TYPEWRITER.letterDuration,
              ease: EASINGS.out,
            }}
            className="inline-block origin-bottom"
          >
            {char}
          </motion.span>
        );
      })}

      {/* Gliding blinking caret (3px wide, 0.9em tall, --accent) */}
      {showCaret && !prefersReducedMotion && (
        <motion.span
          aria-hidden="true"
          style={{ x: caretX }}
          animate={{ opacity: caretFading ? 0 : caretReady ? 1 : 0 }}
          transition={{ opacity: { duration: 0.22, ease: EASINGS.out } }}
          className="pointer-events-none absolute bottom-[0.06em] left-0 h-[0.9em] w-[3px]"
        >
          <span className="block h-full w-full bg-accent animate-caret-blink" />
        </motion.span>
      )}
    </span>
  );
}

export function TypeName({
  text = "MATHEWOS",
  lines,
  speed = TYPEWRITER.speed,
  jitter = TYPEWRITER.jitter,
  linePause = TYPEWRITER.linePause,
  startDelay = TYPEWRITER.startDelay,
  caret = true,
  caretHoldMs = TYPEWRITER.caretPostBlinks * TYPEWRITER.caretBlinkMs,
  variant = "pop",
  emphasizeLast = true,
  as = "h1",
  ariaLabel,
  active = true,
  instant = false,
  controlledCount,
  lineOffset = 0,
  totalAcrossLines,
  className = "",
  lineClassName = "",
  italicLineIndex,
  onLetter,
  onProgress,
  onComplete,
}: TypeNameProps) {
  const prefersReducedMotion = useReducedMotion();
  const resolvedLines = useMemo(
    () => (lines && lines.length > 0 ? lines : [text]),
    [lines, text]
  );

  const isControlled = typeof controlledCount === "number";

  const internal = useTypewriter({
    lines: resolvedLines,
    speed,
    jitter,
    linePause,
    startDelay,
    active: active && !isControlled && !prefersReducedMotion,
    instant: instant || prefersReducedMotion,
    onLetter,
    onComplete,
  });

  const localTotal = useMemo(
    () => resolvedLines.reduce((sum, l) => sum + l.length, 0),
    [resolvedLines]
  );
  const totalAllLetters = totalAcrossLines ?? localTotal;
  const revealedCount = isControlled ? controlledCount : internal.revealedCount;

  useEffect(() => {
    if (!isControlled && onProgress) {
      onProgress(internal.progress, internal.revealedCount, internal.totalLetters);
    }
  }, [
    internal.progress,
    internal.revealedCount,
    internal.totalLetters,
    isControlled,
    onProgress,
  ]);

  // Fade caret out after post-completion blink window
  const allTyped = revealedCount >= totalAllLetters;
  const [caretFading, setCaretFading] = useState(false);

  useEffect(() => {
    if (!allTyped) {
      setCaretFading(false);
      return;
    }
    const timer = setTimeout(() => {
      setCaretFading(true);
    }, caretHoldMs);
    return () => clearTimeout(timer);
  }, [allTyped, caretHoldMs]);

  // Compute global start offsets for each line
  const lineOffsets = useMemo(() => {
    const offsets: number[] = [];
    let cursor = lineOffset;
    for (const l of resolvedLines) {
      offsets.push(cursor);
      cursor += l.length;
    }
    return offsets;
  }, [lineOffset, resolvedLines]);

  // Determine which line inside this TypeName owns the caret
  let activeLocalLine = -1;
  if (caret && active) {
    if (revealedCount <= lineOffset) {
      activeLocalLine = lineOffset === 0 ? 0 : -1;
    } else if (revealedCount < lineOffset + localTotal) {
      for (let i = 0; i < resolvedLines.length; i++) {
        const start = lineOffsets[i];
        const end = start + resolvedLines[i].length;
        if (revealedCount <= end && revealedCount > start) {
          activeLocalLine = i;
          break;
        }
      }
    } else if (lineOffset + localTotal === totalAllLetters) {
      activeLocalLine = resolvedLines.length - 1;
    }
  }

  const Tag = motion[as];
  const accessibleText = ariaLabel ?? resolvedLines.join(" ");

  return (
    <Tag
      aria-label={accessibleText}
      initial={prefersReducedMotion ? { opacity: 0 } : false}
      animate={prefersReducedMotion ? { opacity: 1 } : undefined}
      transition={prefersReducedMotion ? { duration: 0.3 } : undefined}
      className={`flex flex-col items-center ${className}`}
    >
      {resolvedLines.map((line, idx) => (
        <TypeLine
          key={`${line}-${idx}`}
          line={line}
          globalStartIndex={lineOffsets[idx]}
          revealedCount={revealedCount}
          totalAllLetters={totalAllLetters}
          showCaret={caret && idx === activeLocalLine}
          caretFading={caretFading}
          variant={variant}
          emphasizeLast={emphasizeLast}
          isItalic={italicLineIndex === idx}
          lineClassName={lineClassName}
          prefersReducedMotion={prefersReducedMotion}
        />
      ))}
    </Tag>
  );
}
