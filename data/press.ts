export type PressType =
  | "Interview"
  | "Magazine"
  | "Exhibition Review"
  | "Video";

export interface PressItem {
  id: string;
  outlet: string;
  type: PressType;
  title: string;
  date: string;
  url: string;
  thumbnail: string;
}

/* TODO: Replace placeholder press entries with verified articles, interviews, and exhibition reviews */
export const PRESS_ITEMS: PressItem[] = [
  {
    id: "press-01",
    outlet: "Journal Placeholder I",
    type: "Interview",
    title: "In the Studio with Mathewos: Pigment, Patience, and Architectural Light",
    date: "November 2025",
    url: "https://example.com/press/interview-mathewos-atelier",
    thumbnail: "/Works/Oil-Paintings/Ochre-Threshold-I-2025-140x110/IMG_0102.webp",
  },
  {
    id: "press-02",
    outlet: "Arts Quarterly Placeholder",
    type: "Exhibition Review",
    title: "Terracotta & Silence: New Works on Linen at Atelier",
    date: "August 2025",
    url: "https://example.com/press/terracotta-silence-review",
    thumbnail: "/Works/Mixed-Media/Memory-in-Umber-2024-130x130/IMG_0402.webp",
  },
  {
    id: "press-03",
    outlet: "Studio Monograph Series",
    type: "Magazine",
    title: "Notes on Surface and Raw Earth in Contemporary Painting",
    date: "March 2025",
    url: "https://example.com/press/notes-on-surface",
    thumbnail: "/Works/Acrylic/Study-for-a-Quiet-Room-2024-100x80/IMG_0302.webp",
  },
  {
    id: "press-04",
    outlet: "Cultural Archive Film",
    type: "Video",
    title: "Five Minutes Inside Mathewos Atelier: Mixing Mineral Grounds",
    date: "October 2024",
    url: "https://example.com/press/studio-film",
    thumbnail: "/Works/Oil-Paintings/Red-Earth-Horizon-2022-160x120/IMG_0802.webp",
  },
];
