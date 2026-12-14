/**
 * Shared Motion Configuration for Mathewos Atelier
 * All timings, easings, and springs live here so the entire site moves as one hand.
 * Values marked [TUNE] can be adjusted directly to match reference pacing.
 */

export const EASINGS = {
  /** Primary deceleration curve (--ease-out) */
  out: [0.22, 1, 0.36, 1] as const,
  /** Symmetrical curtain / clip-path transitions (--ease-in-out) */
  inOut: [0.65, 0, 0.35, 1] as const,
  /** Sharp theatrical gallery reveal (--ease-expo) */
  expo: [0.16, 1, 0.3, 1] as const,
};

export const DURATIONS = {
  /** Micro interactions: hover states, pills, filter fade-out [TUNE] */
  micro: 0.25,
  /** Standard editorial reveals (1.0-1.4s slow pace) [TUNE] */
  reveal: 1.15,
  /** Major section / curtain transitions [TUNE] */
  section: 1.4,
  /** Preloader curtain lift [TUNE] */
  preloaderSlide: 1.1,
  /** Hero entrance image scale 1.25 -> 1.0 [TUNE] */
  heroEntrance: 1.8,
  /** Slow continuous hero Ken Burns loop [TUNE] */
  kenBurns: 20,
  /** Gallery card clip-path wipe + inner scale [TUNE] */
  clipReveal: 1.2,
  /** Shared-element lightbox FLIP [TUNE] */
  lightboxFlip: 0.7,
  /** Fullscreen menu circle clip-path reveal [TUNE] */
  menuReveal: 0.9,
  /** Partner marquee loop duration in seconds [TUNE] */
  marqueeLoop: 35,
};

export const STAGGERS = {
  /** Sibling cards, press rows, service rows (100-140ms slow stagger) [TUNE] */
  sibling: 0.12,
  /** Masked text line reveals [TUNE] */
  line: 0.12,
  /** Per-character display title reveals [TUNE] */
  char: 0.035,
};

export const TYPEWRITER = {
  /** Base seconds per letter (90-130ms range) [TUNE] */
  speed: 0.11,
  /** Random human jitter (+/-25ms) [TUNE] */
  jitter: 0.025,
  /** Pause between line 1 and line 2 in seconds [TUNE] */
  linePause: 0.4,
  /** Initial delay before first letter on intro load [TUNE] */
  startDelay: 0.3,
  /** Hold after typing finishes before curtain exit [TUNE] */
  holdAfterTyping: 0.6,
  /** Per-letter pop transition duration [TUNE] */
  letterDuration: 0.18,
  /** Caret blink period in ms (steps(1)) [TUNE] */
  caretBlinkMs: 530,
  /** Number of blinks after last letter before fading out [TUNE] */
  caretPostBlinks: 3,
  /** Speed multiplier for Title Block scroll reveal (30% faster) [TUNE] */
  titleBlockMultiplier: 0.7,
};

export const SPRINGS = {
  /** Active filter pill/underline spring [TUNE] */
  tab: { type: "spring" as const, stiffness: 380, damping: 34 },
  /** Grid reflow spring [TUNE] */
  layout: { type: "spring" as const, stiffness: 320, damping: 32 },
  /** Magnetic link return spring [TUNE] */
  magnetic: { type: "spring" as const, stiffness: 260, damping: 22 },
  /** Caret horizontal glide spring [TUNE] */
  caret: { type: "spring" as const, stiffness: 520, damping: 36, mass: 0.6 },
  /** Lightbox shared-element FLIP transition */
  flip: { duration: DURATIONS.lightboxFlip, ease: EASINGS.expo },
};

export const LENIS_CONFIG = {
  /** Floaty smooth scroll inertia [TUNE] */
  lerp: 0.07,
  /** Scroll wheel multiplier [TUNE] */
  wheelMultiplier: 0.85,
};
