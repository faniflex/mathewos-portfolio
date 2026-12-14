/**
 * Intro & Global Pace Timeline Configuration
 * Adjust INTRO_SPEED to scale the entire intro duration uniformly:
 *   1.0 = as specified (~9-10s cinematic pace)
 *   1.3 = 30% slower
 */
export const INTRO_SPEED = 1.0; // [TUNE]

export const t = (seconds: number): number =>
  Number((seconds * INTRO_SPEED).toFixed(3));

export const PIGMENTS = {
  cadmiumRed: "#E03A1E",
  ochre: "#E3A72F",
  cadmiumYellow: "#F5C518",
  viridian: "#1F8A70",
  cerulean: "#2A8FC9",
  ultramarine: "#23399A",
  violet: "#6B3FA0",
  alizarin: "#B3123F",
  burntSienna: "#B4532A",
} as const;

export const PIGMENT_CYCLE: string[] = [
  PIGMENTS.cadmiumRed,
  PIGMENTS.ochre,
  PIGMENTS.cadmiumYellow,
  PIGMENTS.viridian,
  PIGMENTS.cerulean,
  PIGMENTS.ultramarine,
  PIGMENTS.violet,
  PIGMENTS.alizarin,
  PIGMENTS.burntSienna,
];

export const INTRO_TIMELINE = {
  /** t=0.0-0.8s: charcoal screen, grain & soft blobs fade in (0 -> 0.3 over 1.2s) [TUNE] */
  blobsStart: 0.0,
  blobsFadeDuration: 1.2,

  /** t=0.8s: brush icon enters from lower left on curved path (900ms) [TUNE] */
  brushEnterAt: 0.8,
  brushEnterDuration: 0.9,

  /** t=1.2s: Letter 1 starts; wipe 450ms + splash 400ms (650ms total), 320ms +/- 40ms between letters [TUNE] */
  line1Start: 1.2,
  letterWipeDuration: 0.45,
  letterSplashDuration: 0.4,
  letterPaintTotal: 0.65,
  line1LetterDelay: 0.32,
  letterJitter: 0.04,

  /** t=4.8s: Pause 600ms; brush lingers, then dips down [TUNE] */
  linePauseAt: 4.8,
  linePauseDuration: 0.6,

  /** t=5.4s: "ATELIER" (7 letters) at 280ms spacing, ending ~7.4s [TUNE] */
  line2Start: 5.4,
  line2LetterDelay: 0.28,

  /** t=7.4-8.6s: THE SETTLE — hold 500ms, pigment-to-final cascade (80ms stagger, 900ms each), underline 1.4s [TUNE] */
  settleStart: 7.4,
  settleHold: 0.5,
  cascadeStagger: 0.08,
  cascadeDuration: 0.9,
  underlineDuration: 1.4,

  /** t=8.6s: Hold 700ms with gentle breathing pulse [TUNE] */
  pulseStart: 8.6,
  pulseHold: 0.7,

  /** t=9.3s: EXIT — curtain lifts 1.6s with 5-band multicolor roller sweep (120ms stagger, 1s each) [TUNE] */
  exitStart: 9.3,
  exitDuration: 1.6,
  rollerBandStagger: 0.12,
  rollerBandDuration: 1.0,

  /** t=10.0s: Hero begins easing in over 2s [TUNE] */
  heroStart: 10.0,
  heroDuration: 2.0,

  /** Counter climbs 000 -> 100 across t=1.2s to 8.6s [TUNE] */
  counterStart: 1.2,
  counterEnd: 8.6,

  /** Skip button appears at 1.5s [TUNE] */
  skipAppearsAt: 1.5,

  /** Reduced-motion fallback: show name 1.5s, fade out 600ms */
  reducedHold: 1.5,
  reducedFade: 0.6,
} as const;
