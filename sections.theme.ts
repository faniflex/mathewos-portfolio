import { PIGMENTS } from "@/timeline.config";

export interface SectionBlobSpec {
  color: string;
  size: string;
  x: string;
  y: string;
  duration: number;
}

export interface SectionThemeConfig {
  id: string;
  label: string;
  bg: string;
  fg: string;
  muted: string;
  line: string;
  surface: string;
  accent: string;
  isDark: boolean;
  blobs: SectionBlobSpec[];
}

export const SECTION_THEMES: Record<string, SectionThemeConfig> = {
  top: {
    id: "top",
    label: "Hero",
    bg: "#0F0E0D",
    fg: "#F4F0E8",
    muted: "#B8B0A6",
    line: "rgba(244, 240, 232, 0.14)",
    surface: "#1B1816",
    accent: PIGMENTS.ochre,
    isDark: true,
    blobs: [
      { color: PIGMENTS.burntSienna, size: "46vw", x: "8%", y: "18%", duration: 24 },
      { color: PIGMENTS.ochre, size: "38vw", x: "66%", y: "12%", duration: 28 },
      { color: PIGMENTS.alizarin, size: "40vw", x: "72%", y: "64%", duration: 22 },
      { color: PIGMENTS.ultramarine, size: "34vw", x: "18%", y: "72%", duration: 26 },
    ],
  },
  "title-block": {
    id: "title-block",
    label: "Title Block",
    bg: "#F4EBDD",
    fg: "#151311",
    muted: "#5E574F",
    line: "rgba(21, 19, 17, 0.12)",
    surface: "#EAE0CE",
    accent: PIGMENTS.burntSienna,
    isDark: false,
    blobs: [
      { color: PIGMENTS.ochre, size: "44vw", x: "-6%", y: "12%", duration: 26 },
      { color: PIGMENTS.burntSienna, size: "40vw", x: "64%", y: "20%", duration: 22 },
      { color: PIGMENTS.cadmiumYellow, size: "32vw", x: "55%", y: "68%", duration: 30 },
      { color: PIGMENTS.cadmiumRed, size: "28vw", x: "10%", y: "74%", duration: 25 },
    ],
  },
  gallery: {
    id: "gallery",
    label: "The Gallery",
    bg: "#0B1020",
    fg: "#F4F0E8",
    muted: "#A7B1C8",
    line: "rgba(244, 240, 232, 0.15)",
    surface: "#131A30",
    accent: PIGMENTS.cerulean,
    isDark: true,
    blobs: [
      { color: PIGMENTS.ultramarine, size: "48vw", x: "5%", y: "10%", duration: 25 },
      { color: PIGMENTS.cerulean, size: "38vw", x: "68%", y: "22%", duration: 29 },
      { color: PIGMENTS.violet, size: "42vw", x: "58%", y: "65%", duration: 23 },
      { color: PIGMENTS.viridian, size: "34vw", x: "12%", y: "72%", duration: 27 },
    ],
  },
  practice: {
    id: "practice",
    label: "Studio Practice",
    bg: "#EAF0E4",
    fg: "#151311",
    muted: "#4F5949",
    line: "rgba(21, 19, 17, 0.12)",
    surface: "#DCE6D3",
    accent: PIGMENTS.viridian,
    isDark: false,
    blobs: [
      { color: PIGMENTS.viridian, size: "42vw", x: "6%", y: "14%", duration: 24 },
      { color: PIGMENTS.ochre, size: "36vw", x: "65%", y: "18%", duration: 28 },
      { color: PIGMENTS.cerulean, size: "34vw", x: "60%", y: "72%", duration: 22 },
      { color: PIGMENTS.cadmiumYellow, size: "30vw", x: "14%", y: "74%", duration: 27 },
    ],
  },
  studio: {
    id: "studio",
    label: "In The Studio",
    bg: "#F4F0E8",
    fg: "#151311",
    muted: "#5D574F",
    line: "rgba(21, 19, 17, 0.12)",
    surface: "#EAE4D8",
    accent: PIGMENTS.burntSienna,
    isDark: false,
    blobs: [], // Full-bleed, no tint
  },
  marquee: {
    id: "marquee",
    label: "Collaborations",
    bg: "#F9E7A8",
    fg: "#151311",
    muted: "#574E31",
    line: "rgba(21, 19, 17, 0.14)",
    surface: "#F2DA86",
    accent: PIGMENTS.alizarin,
    isDark: false,
    blobs: [
      { color: PIGMENTS.cadmiumYellow, size: "44vw", x: "4%", y: "10%", duration: 26 },
      { color: PIGMENTS.ochre, size: "38vw", x: "62%", y: "16%", duration: 22 },
      { color: PIGMENTS.burntSienna, size: "34vw", x: "30%", y: "60%", duration: 29 },
    ],
  },
  press: {
    id: "press",
    label: "Featured In",
    bg: "#DCEBF5",
    fg: "#151311",
    muted: "#445463",
    line: "rgba(21, 19, 17, 0.12)",
    surface: "#C9DFEE",
    accent: PIGMENTS.ultramarine,
    isDark: false,
    blobs: [
      { color: PIGMENTS.cerulean, size: "44vw", x: "6%", y: "16%", duration: 25 },
      { color: PIGMENTS.ultramarine, size: "36vw", x: "68%", y: "20%", duration: 29 },
      { color: PIGMENTS.ochre, size: "30vw", x: "55%", y: "74%", duration: 23 },
      { color: PIGMENTS.viridian, size: "32vw", x: "12%", y: "70%", duration: 27 },
    ],
  },
  contact: {
    id: "contact",
    label: "Contact",
    bg: "#3A0F2E",
    fg: "#F4F0E8",
    muted: "#D4BCCB",
    line: "rgba(244, 240, 232, 0.16)",
    surface: "#4D173E",
    accent: PIGMENTS.cadmiumYellow,
    isDark: true,
    blobs: [
      { color: PIGMENTS.alizarin, size: "48vw", x: "6%", y: "12%", duration: 24 },
      { color: PIGMENTS.violet, size: "42vw", x: "62%", y: "18%", duration: 28 },
      { color: PIGMENTS.cadmiumRed, size: "36vw", x: "64%", y: "70%", duration: 22 },
      { color: PIGMENTS.ochre, size: "32vw", x: "14%", y: "72%", duration: 26 },
    ],
  },
};

export const SECTION_ORDER = [
  "top",
  "title-block",
  "gallery",
  "practice",
  "studio",
  "marquee",
  "press",
  "contact",
] as const;
