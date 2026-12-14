"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { TYPEWRITER } from "@/motion.config";

export interface UseTypewriterOptions {
  lines: string[];
  speed?: number;
  jitter?: number;
  linePause?: number;
  startDelay?: number;
  active?: boolean;
  instant?: boolean;
  onLetter?: (revealedCount: number, totalLetters: number) => void;
  onComplete?: () => void;
}

export interface UseTypewriterResult {
  revealedCount: number;
  totalLetters: number;
  progress: number;
  isComplete: boolean;
  activeLineIndex: number;
  activeCharInLine: number;
  skip: () => void;
}

export function useTypewriter({
  lines,
  speed = TYPEWRITER.speed,
  jitter = TYPEWRITER.jitter,
  linePause = TYPEWRITER.linePause,
  startDelay = TYPEWRITER.startDelay,
  active = true,
  instant = false,
  onLetter,
  onComplete,
}: UseTypewriterOptions): UseTypewriterResult {
  const totalLetters = useMemo(
    () => lines.reduce((sum, line) => sum + line.length, 0),
    [lines]
  );

  // Compute deterministic-per-mount cumulative timestamps (seconds) once
  const schedule = useMemo(() => {
    const times: number[] = [];
    let cursor = startDelay;
    lines.forEach((line, lineIdx) => {
      for (let i = 0; i < line.length; i++) {
        if (i > 0) {
          const offset = (Math.random() - 0.5) * 2 * jitter;
          cursor += Math.max(0.045, speed + offset);
        }
        times.push(cursor);
      }
      if (lineIdx < lines.length - 1) {
        cursor += linePause + speed;
      }
    });
    return times;
  }, [lines, speed, jitter, linePause, startDelay]);

  const [revealedCount, setRevealedCount] = useState<number>(
    instant ? totalLetters : 0
  );
  const completedRef = useRef(instant);
  const onLetterRef = useRef(onLetter);
  const onCompleteRef = useRef(onComplete);
  onLetterRef.current = onLetter;
  onCompleteRef.current = onComplete;

  const skip = useCallback(() => {
    setRevealedCount(totalLetters);
    if (!completedRef.current) {
      completedRef.current = true;
      onCompleteRef.current?.();
    }
  }, [totalLetters]);

  useEffect(() => {
    if (instant) {
      skip();
      return;
    }
    if (!active || totalLetters === 0) return;
    if (completedRef.current) return;

    let rafId = 0;
    const startMs = performance.now();
    let prevCount = 0;

    const tick = (now: number) => {
      if (completedRef.current) return;
      const elapsedSec = (now - startMs) / 1000;

      let count = 0;
      while (count < schedule.length && schedule[count] <= elapsedSec) {
        count++;
      }

      if (count !== prevCount) {
        prevCount = count;
        setRevealedCount(count);
        onLetterRef.current?.(count, totalLetters);
      }

      if (count >= totalLetters) {
        completedRef.current = true;
        onCompleteRef.current?.();
        return;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [active, instant, schedule, skip, totalLetters]);

  // Compute which line and character currently hold the caret
  let activeLineIndex = 0;
  let activeCharInLine = -1;

  if (revealedCount > 0) {
    let remaining = revealedCount;
    for (let l = 0; l < lines.length; l++) {
      const len = lines[l].length;
      if (remaining <= len) {
        activeLineIndex = l;
        activeCharInLine = remaining - 1;
        break;
      }
      remaining -= len;
    }
  }

  return {
    revealedCount,
    totalLetters,
    progress: totalLetters > 0 ? revealedCount / totalLetters : 1,
    isComplete: revealedCount >= totalLetters,
    activeLineIndex,
    activeCharInLine,
    skip,
  };
}
