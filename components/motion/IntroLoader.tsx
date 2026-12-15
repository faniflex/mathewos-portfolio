"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { EASINGS } from "@/motion.config";
import { INTRO_TIMELINE, PIGMENT_CYCLE, t } from "@/timeline.config";
import { useAtelier } from "@/components/AtelierContext";
import { useSafeReducedMotion } from "@/hooks/useSafeReducedMotion";

const LINE_1 = "MATHEWOS";
const LINE_2 = "ATELIER";
const ROLLER_BANDS = [
  PIGMENT_CYCLE[0],
  PIGMENT_CYCLE[1],
  PIGMENT_CYCLE[3],
  PIGMENT_CYCLE[4],
  PIGMENT_CYCLE[6],
];

interface LetterScheduleItem {
  char: string;
  line: 0 | 1;
  indexInLine: number;
  globalIndex: number;
  startSec: number;
  pigment: string;
  hasDrip: boolean;
  dripHeight: number;
  droplets: { dx: number; dy: number; size: number }[];
}

function buildSchedule(): LetterScheduleItem[] {
  const items: LetterScheduleItem[] = [];
  let cursor = t(INTRO_TIMELINE.line1Start);

  // Line 1: MATHEWOS
  Array.from(LINE_1).forEach((char, idx) => {
    if (idx > 0) {
      const jitter = Math.sin(idx * 2.7 + 0.5) * t(INTRO_TIMELINE.letterJitter);
      cursor += t(INTRO_TIMELINE.line1LetterDelay) + jitter;
    }
    const droplets = Array.from({ length: 7 }, (_, dIdx) => {
      const angle = (dIdx / 7) * Math.PI * 2 + (idx * 0.7);
      const dist = 32 + ((idx * 17 + dIdx * 23) % 58); // 30-90px
      return {
        dx: Math.round(Math.cos(angle) * dist),
        dy: Math.round(Math.sin(angle) * dist),
        size: 4 + ((dIdx + idx) % 4) * 2,
      };
    });
    items.push({
      char,
      line: 0,
      indexInLine: idx,
      globalIndex: idx,
      startSec: cursor,
      pigment: PIGMENT_CYCLE[idx % PIGMENT_CYCLE.length],
      hasDrip: idx % 2 === 1,
      dripHeight: 45 + ((idx * 19) % 55), // 40-100px
      droplets,
    });
  });

  // Line 2: ATELIER starts at t=5.4s (after 4.8s pause + 600ms dip)
  cursor = t(INTRO_TIMELINE.line2Start);
  Array.from(LINE_2).forEach((char, idx) => {
    if (idx > 0) {
      const jitter = Math.cos(idx * 3.1 + 0.9) * t(INTRO_TIMELINE.letterJitter * 0.6);
      cursor += t(INTRO_TIMELINE.line2LetterDelay) + jitter;
    }
    const globalIndex = LINE_1.length + idx;
    const droplets = Array.from({ length: 7 }, (_, dIdx) => {
      const angle = (dIdx / 7) * Math.PI * 2 + (globalIndex * 0.6);
      const dist = 30 + ((globalIndex * 13 + dIdx * 19) % 58);
      return {
        dx: Math.round(Math.cos(angle) * dist),
        dy: Math.round(Math.sin(angle) * dist),
        size: 4 + ((dIdx + globalIndex) % 4) * 2,
      };
    });
    items.push({
      char,
      line: 1,
      indexInLine: idx,
      globalIndex,
      startSec: cursor,
      pigment: PIGMENT_CYCLE[globalIndex % PIGMENT_CYCLE.length],
      hasDrip: globalIndex % 2 === 1,
      dripHeight: 44 + ((globalIndex * 17) % 56),
      droplets,
    });
  });

  return items;
}

const WASH_BLOBS = [
  { x: "14%", y: "24%", size: "34vw", defaultColor: PIGMENT_CYCLE[0] },
  { x: "50%", y: "18%", size: "32vw", defaultColor: PIGMENT_CYCLE[1] },
  { x: "82%", y: "28%", size: "30vw", defaultColor: PIGMENT_CYCLE[4] },
  { x: "26%", y: "72%", size: "32vw", defaultColor: PIGMENT_CYCLE[3] },
  { x: "72%", y: "74%", size: "34vw", defaultColor: PIGMENT_CYCLE[6] },
];

export function IntroLoader() {
  const { preloaderDone, completePreloader } = useAtelier();
  const prefersReducedMotion = useSafeReducedMotion();

  const schedule = useMemo(() => buildSchedule(), []);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [skipVisible, setSkipVisible] = useState(false);
  const [exiting, setExiting] = useState(false);
  const [unmounted, setUnmounted] = useState(false);
  const [activeBlobColor, setActiveBlobColor] = useState<string | null>(null);
  const [pulseBlobIndex, setPulseBlobIndex] = useState<number>(0);

  const heroTriggeredRef = useRef(false);
  const skippedRef = useRef(false);

  const triggerHeroStart = useCallback(() => {
    if (heroTriggeredRef.current) return;
    heroTriggeredRef.current = true;
    completePreloader();
  }, [completePreloader]);

  const handleSkip = useCallback(() => {
    if (skippedRef.current || exiting) return;
    skippedRef.current = true;
    setExiting(true);
    setTimeout(() => {
      triggerHeroStart();
    }, 350);
  }, [exiting, triggerHeroStart]);

  // Escape key skips immediately
  useEffect(() => {
    if (preloaderDone && !exiting) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        handleSkip();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [exiting, handleSkip, preloaderDone]);

  // Reduced-motion path: show full name 1.5s, fade out 600ms
  useEffect(() => {
    if (preloaderDone || !prefersReducedMotion) return;
    const holdTimer = setTimeout(() => {
      setExiting(true);
      triggerHeroStart();
    }, t(INTRO_TIMELINE.reducedHold) * 1000);
    return () => clearTimeout(holdTimer);
  }, [prefersReducedMotion, preloaderDone, triggerHeroStart]);

  // Main 10-second timeline clock
  useEffect(() => {
    if (preloaderDone || prefersReducedMotion) return;

    let rafId = 0;
    const startMs = performance.now();
    let prevPainted = 0;

    const tick = (now: number) => {
      if (skippedRef.current) return;
      const sec = (now - startMs) / 1000;
      setElapsedSec(sec);

      if (sec >= t(INTRO_TIMELINE.skipAppearsAt)) {
        setSkipVisible(true);
      }

      const paintedNow = schedule.filter((item) => sec >= item.startSec).length;
      if (paintedNow > prevPainted && paintedNow <= schedule.length) {
        const latest = schedule[paintedNow - 1];
        setActiveBlobColor(latest.pigment);
        setPulseBlobIndex(latest.globalIndex % WASH_BLOBS.length);
        prevPainted = paintedNow;
      }

      if (sec >= t(INTRO_TIMELINE.exitStart) && !exiting) {
        setExiting(true);
      }

      if (sec >= t(INTRO_TIMELINE.heroStart)) {
        triggerHeroStart();
      }

      if (sec < t(INTRO_TIMELINE.heroStart) + 1.2) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [exiting, prefersReducedMotion, preloaderDone, schedule, triggerHeroStart]);

  if (unmounted || (preloaderDone && !exiting)) return null;

  // Counter eased 000 -> 100 across t=1.2s to 8.6s
  const counterStart = t(INTRO_TIMELINE.counterStart);
  const counterEnd = t(INTRO_TIMELINE.counterEnd);
  const rawProgress = Math.max(
    0,
    Math.min(1, (elapsedSec - counterStart) / Math.max(0.1, counterEnd - counterStart))
  );
  const easedProgress = 1 - Math.pow(1 - rawProgress, 2.2);
  const counterValue = exiting ? 100 : Math.round(easedProgress * 100);

  const settleStart = t(INTRO_TIMELINE.settleStart) + t(INTRO_TIMELINE.settleHold);
  const pulseStart = t(INTRO_TIMELINE.pulseStart);
  const inSettle = elapsedSec >= settleStart;
  const inPulse = elapsedSec >= pulseStart && !exiting;

  // Brush travel coordinate estimate across MATHEWOS (line 0) & ATELIER (line 1)
  const paintedItems = schedule.filter((item) => elapsedSec >= item.startSec);
  const currentPainted = paintedItems[paintedItems.length - 1];
  const brushVisible = elapsedSec >= t(INTRO_TIMELINE.brushEnterAt) && !inSettle;
  const inLinePause =
    elapsedSec >= t(INTRO_TIMELINE.linePauseAt) &&
    elapsedSec < t(INTRO_TIMELINE.line2Start);

  const brushXPercent = currentPainted
    ? currentPainted.line === 0
      ? 14 + (currentPainted.indexInLine / (LINE_1.length - 1)) * 72
      : 18 + (currentPainted.indexInLine / (LINE_2.length - 1)) * 64
    : 12;
  const brushYPercent = inLinePause
    ? 52
    : currentPainted?.line === 1
    ? 60
    : 34;

  const line1Items = schedule.filter((s) => s.line === 0);
  const line2Items = schedule.filter((s) => s.line === 1);

  return (
    <motion.div
      role="region"
      aria-label="Mathewos Atelier painted introduction — click or press Escape to skip"
      onClick={handleSkip}
      initial={
        prefersReducedMotion
          ? { opacity: 1 }
          : { y: "0%" }
      }
      animate={
        prefersReducedMotion
          ? exiting
            ? { opacity: 0 }
            : { opacity: 1 }
          : exiting
          ? { y: "-105%" }
          : { y: "0%" }
      }
      transition={{
        duration: prefersReducedMotion
          ? t(INTRO_TIMELINE.reducedFade)
          : t(INTRO_TIMELINE.exitDuration),
        ease: EASINGS.out,
      }}
      onAnimationComplete={() => {
        if (exiting) setUnmounted(true);
      }}
      className="fixed inset-0 z-[100] flex cursor-pointer flex-col justify-between overflow-hidden bg-[#0F0E0D] p-6 text-[#F4F0E8] md:p-12"
    >
      {/* SVG Paint Roughness Filter */}
      <svg className="sr-only" aria-hidden="true">
        <defs>
          <filter id="intro-paint-edge">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.045"
              numOctaves="3"
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="3.2"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      {/* Soft pigment wash blobs fading in t=0..1.2s (0 -> 0.3) and pulsing near active letters */}
      {!prefersReducedMotion && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          {WASH_BLOBS.map((blob, bIdx) => {
            const isPulsing = bIdx === pulseBlobIndex && activeBlobColor !== null;
            const blobColor = isPulsing && activeBlobColor ? activeBlobColor : blob.defaultColor;
            return (
              <motion.div
                key={bIdx}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{
                  opacity:
                    elapsedSec >= t(INTRO_TIMELINE.blobsStart)
                      ? isPulsing
                        ? [0.22, 0.36, 0.25]
                        : 0.26
                      : 0,
                  scale: isPulsing ? [1, 1.12, 1] : 1,
                }}
                transition={{
                  opacity: {
                    duration: isPulsing ? 0.9 : t(INTRO_TIMELINE.blobsFadeDuration),
                    ease: EASINGS.out,
                  },
                  scale: { duration: 0.9, ease: EASINGS.out },
                }}
                style={{
                  left: blob.x,
                  top: blob.y,
                  width: blob.size,
                  height: blob.size,
                  background: `radial-gradient(circle, ${blobColor} 0%, transparent 70%)`,
                  filter: "blur(95px)",
                  mixBlendMode: "screen",
                  transform: "translate(-50%, -50%)",
                }}
                className="absolute rounded-full transition-colors duration-700"
              />
            );
          })}
        </div>
      )}

      {/* Top utility bar + Skip control appearing at 1.5s */}
      <div className="relative z-20 flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-[#B8B0A6]">
        <span>Atelier Archive · Addis Ababa</span>

        <motion.button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            handleSkip();
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: skipVisible || prefersReducedMotion ? 1 : 0 }}
          transition={{ duration: 0.5, ease: EASINGS.out }}
          className="border border-white/25 px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[#F4F0E8] transition-colors hover:border-[#E3A72F] hover:text-[#E3A72F]"
        >
          Skip Intro →
        </motion.button>
      </div>

      {/* Center Canvas: Painted MATHEWOS / ATELIER + Brush Icon */}
      <div className="relative z-20 mx-auto flex w-full max-w-5xl flex-col items-center justify-center py-8">
        {/* Painter's brush entering from lower left on curved path */}
        {!prefersReducedMotion && (
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, left: "4%", top: "88%", rotate: -35 }}
            animate={
              brushVisible
                ? {
                    opacity: 0.92,
                    left: `${brushXPercent}%`,
                    top: `${brushYPercent}%`,
                    rotate: inLinePause ? -22 : 12,
                  }
                : { opacity: 0, left: "4%", top: "88%" }
            }
            transition={{
              duration:
                elapsedSec < t(INTRO_TIMELINE.line1Start)
                  ? t(INTRO_TIMELINE.brushEnterDuration)
                  : 0.42,
              ease: EASINGS.out,
            }}
            className="pointer-events-none absolute z-30 -translate-x-1/2 -translate-y-1/2"
          >
            <svg
              width="44"
              height="44"
              viewBox="0 0 48 48"
              fill="none"
              className="drop-shadow-lg"
            >
              <path
                d="M39 6L42 9L21 30L18 27L39 6Z"
                fill="#E3A72F"
                stroke="#F4F0E8"
                strokeWidth="1.2"
              />
              <path
                d="M17 28C13 28 10 31 10 35C10 37.5 8 40 6 41C10.5 42 15.5 40.5 18 37C19.5 34.8 19.5 31 17 28Z"
                fill={currentPainted?.pigment ?? PIGMENT_CYCLE[0]}
              />
            </svg>
          </motion.div>
        )}

        <motion.div
          aria-label="Mathewos Atelier"
          animate={
            inPulse && !prefersReducedMotion
              ? { scale: [1, 1.015, 1] }
              : { scale: 1 }
          }
          transition={{ duration: 0.7, ease: EASINGS.out }}
          className="flex flex-col items-center gap-2 sm:gap-3"
        >
          {[line1Items, line2Items].map((lineItems, lineIdx) => (
            <div
              key={lineIdx}
              aria-hidden="true"
              className={`flex items-baseline justify-center font-display text-[clamp(3.25rem,11vw,7.75rem)] font-bold uppercase leading-[0.86] tracking-[-0.02em] ${
                lineIdx === 1 ? "font-serif font-normal italic tracking-normal" : ""
              }`}
            >
              {lineItems.map((item) => {
                const isPainted =
                  prefersReducedMotion || elapsedSec >= item.startSec;
                const cascadeAt =
                  settleStart + item.globalIndex * t(INTRO_TIMELINE.cascadeStagger);
                const settledToIvory =
                  prefersReducedMotion || elapsedSec >= cascadeAt;

                return (
                  <span
                    key={item.globalIndex}
                    className="relative inline-block px-[0.015em]"
                  >
                    {/* Base unrevealed footprint so layout never shifts */}
                    <span className="opacity-0">{item.char}</span>

                    {/* Painted letter with brush clip wipe + feTurbulence edge + cascade */}
                    {isPainted && (
                      <motion.span
                        initial={
                          prefersReducedMotion
                            ? { opacity: 1 }
                            : { clipPath: "inset(0% 100% 0% 0%)", opacity: 0.85 }
                        }
                        animate={{
                          clipPath: "inset(0% 0% 0% 0%)",
                          opacity: 1,
                          color: settledToIvory ? "#F4F0E8" : item.pigment,
                        }}
                        transition={{
                          clipPath: {
                            duration: t(INTRO_TIMELINE.letterWipeDuration),
                            ease: EASINGS.out,
                          },
                          color: {
                            duration: t(INTRO_TIMELINE.cascadeDuration),
                            ease: EASINGS.out,
                          },
                        }}
                        style={{
                          filter: prefersReducedMotion
                            ? undefined
                            : "url(#intro-paint-edge)",
                        }}
                        className="absolute inset-0 inline-block overflow-hidden"
                      >
                        {item.char}

                        {/* Wet sheen diagonal sweep (800ms) */}
                        {!prefersReducedMotion && (
                          <motion.span
                            aria-hidden="true"
                            initial={{ x: "-120%", opacity: 0.55 }}
                            animate={{ x: "140%", opacity: 0 }}
                            transition={{ duration: 0.8, ease: EASINGS.out }}
                            className="pointer-events-none absolute inset-y-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/50 to-transparent"
                          />
                        )}
                      </motion.span>
                    )}

                    {/* Splash droplets + large splat blob */}
                    {!prefersReducedMotion && isPainted && (
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute left-1/2 top-1/2"
                      >
                        <motion.span
                          initial={{ scale: 0.3, opacity: 0.55 }}
                          animate={{ scale: 2.1, opacity: 0 }}
                          transition={{ duration: 1.4, ease: EASINGS.out }}
                          style={{ backgroundColor: item.pigment }}
                          className="absolute -left-5 -top-5 h-10 w-10 rounded-full blur-[2px]"
                        />
                        {item.droplets.map((drop, dIdx) => (
                          <motion.span
                            key={dIdx}
                            initial={{ x: 0, y: 0, scale: 1, opacity: 0.85 }}
                            animate={{
                              x: drop.dx,
                              y: drop.dy,
                              scale: 0.3,
                              opacity: 0,
                            }}
                            transition={{ duration: 1.0, ease: EASINGS.out }}
                            style={{
                              width: drop.size,
                              height: drop.size,
                              backgroundColor: item.pigment,
                            }}
                            className="absolute rounded-full"
                          />
                        ))}
                      </span>
                    )}

                    {/* Paint drip on every 2nd letter (40-100px over 2s) */}
                    {!prefersReducedMotion && isPainted && item.hasDrip && (
                      <motion.span
                        aria-hidden="true"
                        initial={{ scaleY: 0, opacity: 0.85 }}
                        animate={{ scaleY: 1, opacity: 0 }}
                        transition={{
                          scaleY: { duration: 2.0, ease: EASINGS.out },
                          opacity: { duration: 2.2, delay: 0.5, ease: EASINGS.out },
                        }}
                        style={{
                          height: item.dripHeight,
                          backgroundColor: item.pigment,
                        }}
                        className="pointer-events-none absolute left-1/2 top-[88%] w-[3px] origin-top -translate-x-1/2 rounded-b-full"
                      />
                    )}
                  </span>
                );
              })}
            </div>
          ))}

          {/* Brush-stroke SVG underline drawing during settle (1.4s) */}
          <svg
            viewBox="0 0 360 18"
            fill="none"
            aria-hidden="true"
            className="mt-4 h-4 w-56 text-[#E3A72F] sm:w-80"
          >
            <motion.path
              d="M6 12C82 4 218 4 354 11"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={
                inSettle || prefersReducedMotion
                  ? { pathLength: 1, opacity: 0.9 }
                  : { pathLength: 0, opacity: 0 }
              }
              transition={{
                duration: t(INTRO_TIMELINE.underlineDuration),
                ease: EASINGS.out,
              }}
            />
          </svg>
        </motion.div>
      </div>

      {/* Bottom counter 000 -> 100 */}
      <div className="relative z-20 space-y-4">
        <div className="h-px w-full overflow-hidden bg-white/15">
          <div
            style={{ transform: `scaleX(${counterValue / 100})` }}
            className="h-full origin-left bg-[#E3A72F] transition-transform duration-150 ease-out"
          />
        </div>

        <div className="flex items-end justify-between">
          <span className="font-display text-5xl font-bold tabular-nums leading-none tracking-[-0.03em] text-[#F4F0E8] sm:text-7xl">
            {String(counterValue).padStart(3, "0")}
          </span>
          <span className="text-[11px] uppercase tracking-[0.18em] text-[#B8B0A6]">
            {exiting ? "Entering Gallery" : "Signing Canvas · Click to Skip"}
          </span>
        </div>
      </div>

      {/* Multicolor 5-band roller sweep on exit */}
      {!prefersReducedMotion && exiting && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-40 grid grid-rows-5"
        >
          {ROLLER_BANDS.map((color, bIdx) => (
            <motion.div
              key={color}
              initial={{ x: "-100%" }}
              animate={{ x: "105%" }}
              transition={{
                duration: t(INTRO_TIMELINE.rollerBandDuration),
                delay: bIdx * t(INTRO_TIMELINE.rollerBandStagger),
                ease: EASINGS.out,
              }}
              style={{ backgroundColor: color, opacity: 0.78 }}
            />
          ))}
        </div>
      )}
    </motion.div>
  );
}
