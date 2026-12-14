export type WorkCategory =
  | "All"
  | "Oil Paintings"
  | "Acrylic"
  | "Mixed Media"
  | "Series"
  | "Exhibitions"
  | "Commissions"
  | "Works on Paper";

export type WorkStatus = "Available" | "Sold" | "Private Collection";

export interface ArtworkColors {
  dominant: string;
  secondary: string;
  muted: string;
}

export interface Artwork {
  id: string;
  title: string;
  category: Exclude<WorkCategory, "All">;
  medium: string;
  dimensions: string;
  year: number;
  status: WorkStatus;
  series?: string;
  cover: string;
  gallery: string[];
  /** True pixel dimensions of cover image so cards never crop paintings */
  width: number;
  height: number;
  blurDataURL: string;
  colors: ArtworkColors;
}

export const GALLERY_CATEGORIES: WorkCategory[] = [
  "All",
  "Oil Paintings",
  "Acrylic",
  "Mixed Media",
  "Series",
  "Exhibitions",
  "Commissions",
  "Works on Paper",
];

// Tiny warm-stone SVG blur placeholder encoded as data URI (replaced automatically if needed)
const makeBlur = (hex: string) =>
  `data:image/svg+xml;base64,${Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16"><rect width="16" height="16" fill="${hex}"/></svg>`
  ).toString("base64")}`;

export const WORKS: Artwork[] = [
  {
    id: "ochre-threshold-2025",
    title: "Ochre Threshold I",
    category: "Oil Paintings",
    medium: "Oil on Belgian linen",
    dimensions: "140 × 110 cm",
    year: 2025,
    status: "Available",
    series: "Terracotta & Silence",
    cover: "/Works/Oil-Paintings/Ochre-Threshold-I-2025-140x110/IMG_0101.webp",
    gallery: [
      "/Works/Oil-Paintings/Ochre-Threshold-I-2025-140x110/IMG_0101.webp",
      "/Works/Oil-Paintings/Ochre-Threshold-I-2025-140x110/IMG_0102.webp",
      "/Works/Oil-Paintings/Ochre-Threshold-I-2025-140x110/IMG_0103.webp",
    ],
    width: 1100,
    height: 1400,
    blurDataURL: makeBlur("#9E543C"),
    colors: {
      dominant: "#AB5C44",
      secondary: "#7C402E",
      muted: "#AB8570",
    },
  },
  {
    id: "afternoon-at-entoto-2025",
    title: "Afternoon at Entoto",
    category: "Oil Paintings",
    medium: "Oil on canvas",
    dimensions: "120 × 150 cm",
    year: 2025,
    status: "Private Collection",
    series: "Highland Light",
    cover: "/Works/Oil-Paintings/Afternoon-at-Entoto-2025-120x150/IMG_0201.webp",
    gallery: [
      "/Works/Oil-Paintings/Afternoon-at-Entoto-2025-120x150/IMG_0201.webp",
      "/Works/Oil-Paintings/Afternoon-at-Entoto-2025-120x150/IMG_0202.webp",
    ],
    width: 1500,
    height: 1200,
    blurDataURL: makeBlur("#6B7259"),
    colors: {
      dominant: "#747B62",
      secondary: "#505844",
      muted: "#8A8F75",
    },
  },
  {
    id: "study-for-a-quiet-room-2024",
    title: "Study for a Quiet Room",
    category: "Acrylic",
    medium: "Acrylic and raw pigment on canvas",
    dimensions: "100 × 80 cm",
    year: 2024,
    status: "Available",
    series: "Interior Echoes",
    cover: "/Works/Acrylic/Study-for-a-Quiet-Room-2024-100x80/IMG_0301.webp",
    gallery: [
      "/Works/Acrylic/Study-for-a-Quiet-Room-2024-100x80/IMG_0301.webp",
      "/Works/Acrylic/Study-for-a-Quiet-Room-2024-100x80/IMG_0302.webp",
      "/Works/Acrylic/Study-for-a-Quiet-Room-2024-100x80/IMG_0303.webp",
    ],
    width: 960,
    height: 1200,
    blurDataURL: makeBlur("#B99E80"),
    colors: {
      dominant: "#A49078",
      secondary: "#75634F",
      muted: "#8F7B63",
    },
  },
  {
    id: "memory-in-umber-2024",
    title: "Memory in Umber",
    category: "Mixed Media",
    medium: "Oil, charcoal, and earth pigment on linen",
    dimensions: "130 × 130 cm",
    year: 2024,
    status: "Sold",
    series: "Terracotta & Silence",
    cover: "/Works/Mixed-Media/Memory-in-Umber-2024-130x130/IMG_0401.webp",
    gallery: [
      "/Works/Mixed-Media/Memory-in-Umber-2024-130x130/IMG_0401.webp",
      "/Works/Mixed-Media/Memory-in-Umber-2024-130x130/IMG_0402.webp",
    ],
    width: 1200,
    height: 1200,
    blurDataURL: makeBlur("#594338"),
    colors: {
      dominant: "#654E40",
      secondary: "#362920",
      muted: "#816C58",
    },
  },
  {
    id: "blue-courtyard-no-2-2024",
    title: "Blue Courtyard No. 2",
    category: "Oil Paintings",
    medium: "Oil on canvas",
    dimensions: "90 × 120 cm",
    year: 2024,
    status: "Available",
    series: "Highland Light",
    cover: "/Works/Oil-Paintings/Blue-Courtyard-No-2-2024-90x120/IMG_0501.webp",
    gallery: [
      "/Works/Oil-Paintings/Blue-Courtyard-No-2-2024-90x120/IMG_0501.webp",
    ],
    width: 1400,
    height: 1050,
    blurDataURL: makeBlur("#3D556B"),
    colors: {
      dominant: "#496178",
      secondary: "#748696",
      muted: "#707F8F",
    },
  },
  {
    id: "monolith-in-chalk-2023",
    title: "Monolith in Chalk",
    category: "Mixed Media",
    medium: "Gesso, marble dust, and oil stick on wood panel",
    dimensions: "110 × 75 cm",
    year: 2023,
    status: "Available",
    cover: "/Works/Mixed-Media/Monolith-in-Chalk-2023-110x75/IMG_0601.webp",
    gallery: [
      "/Works/Mixed-Media/Monolith-in-Chalk-2023-110x75/IMG_0601.webp",
      "/Works/Mixed-Media/Monolith-in-Chalk-2023-110x75/IMG_0602.webp",
    ],
    width: 900,
    height: 1320,
    blurDataURL: makeBlur("#C5BCB0"),
    colors: {
      dominant: "#B0A9A0",
      secondary: "#918A7F",
      muted: "#888077",
    },
  },
  {
    id: "vespers-on-canvas-2023",
    title: "Vespers on Canvas",
    category: "Acrylic",
    medium: "Acrylic glaze on raw cotton",
    dimensions: "150 × 100 cm",
    year: 2023,
    status: "Sold",
    series: "Interior Echoes",
    cover: "/Works/Acrylic/Vespers-on-Canvas-2023-150x100/IMG_0701.webp",
    gallery: [
      "/Works/Acrylic/Vespers-on-Canvas-2023-150x100/IMG_0701.webp",
      "/Works/Acrylic/Vespers-on-Canvas-2023-150x100/IMG_0702.webp",
    ],
    width: 1500,
    height: 1000,
    blurDataURL: makeBlur("#8F4F39"),
    colors: {
      dominant: "#A36048",
      secondary: "#62372A",
      muted: "#A6826E",
    },
  },
  {
    id: "red-earth-horizon-2022",
    title: "Red Earth Horizon",
    category: "Oil Paintings",
    medium: "Oil on linen",
    dimensions: "160 × 120 cm",
    year: 2022,
    status: "Private Collection",
    series: "Terracotta & Silence",
    cover: "/Works/Oil-Paintings/Red-Earth-Horizon-2022-160x120/IMG_0801.webp",
    gallery: [
      "/Works/Oil-Paintings/Red-Earth-Horizon-2022-160x120/IMG_0801.webp",
      "/Works/Oil-Paintings/Red-Earth-Horizon-2022-160x120/IMG_0802.webp",
      "/Works/Oil-Paintings/Red-Earth-Horizon-2022-160x120/IMG_0803.webp",
    ],
    width: 1050,
    height: 1400,
    blurDataURL: makeBlur("#7D3526"),
    colors: {
      dominant: "#914433",
      secondary: "#602B20",
      muted: "#9A6B59",
    },
  },
];
