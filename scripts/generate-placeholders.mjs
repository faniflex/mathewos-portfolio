/**
 * Generates clean, painterly abstract color-field placeholder assets for local development.
 * No third-party photos, logos, or external assets are used.
 * Replace these files with Mathewos Atelier's real photography and artwork scans.
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const PUBLIC_DIR = path.join(ROOT, "public");

function ensureDir(filePath) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
}

function paintingSvg(width, height, palette, variant = 0) {
  const [bg, p1, p2, p3, line] = palette;
  const shift = variant * 55;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
    <defs>
      <linearGradient id="g1" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${bg}"/>
        <stop offset="55%" stop-color="${p1}"/>
        <stop offset="100%" stop-color="${p2}"/>
      </linearGradient>
      <radialGradient id="g2" cx="${40 + (variant * 12) % 40}%" cy="${35 + (variant * 15) % 40}%" r="55%">
        <stop offset="0%" stop-color="${p3}" stop-opacity="0.82"/>
        <stop offset="100%" stop-color="${p1}" stop-opacity="0"/>
      </radialGradient>
      <filter id="grain">
        <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch"/>
        <feColorMatrix type="saturate" values="0"/>
        <feComponentTransfer>
          <feFuncA type="linear" slope="0.06"/>
        </feComponentTransfer>
      </filter>
    </defs>
    <rect width="${width}" height="${height}" fill="url(#g1)"/>
    <rect width="${width}" height="${height}" fill="url(#g2)"/>
    <path d="M ${width * 0.08} ${height * 0.72 - shift * 0.4} Q ${width * 0.45} ${height * 0.25 + shift * 0.5} ${width * 0.92} ${height * 0.54}" stroke="${p3}" stroke-width="${Math.max(12, width * 0.04)}" fill="none" stroke-linecap="round" opacity="0.55"/>
    <rect x="${width * 0.16 + shift * 0.3}" y="${height * 0.18}" width="${width * 0.42}" height="${height * 0.52}" fill="${p2}" opacity="0.38"/>
    <circle cx="${width * 0.65 - shift * 0.3}" cy="${height * 0.44}" r="${Math.min(width, height) * 0.18}" fill="none" stroke="${line}" stroke-width="${Math.max(2, width * 0.004)}" opacity="0.45"/>
    <rect width="${width}" height="${height}" filter="url(#grain)"/>
  </svg>`;
}

async function generateImage(relPath, svg, format = "webp") {
  const outPath = path.join(PUBLIC_DIR, relPath);
  ensureDir(outPath);
  const pipeline = sharp(Buffer.from(svg));
  if (format === "png") {
    await pipeline.png({ quality: 92 }).toFile(outPath);
  } else if (format === "jpg") {
    await pipeline.jpeg({ quality: 88 }).toFile(outPath);
  } else {
    await pipeline.webp({ quality: 86 }).toFile(outPath);
  }
}

async function main() {
  // 1. OG Image (1200x630 PNG)
  const ogSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
    <rect width="1200" height="630" fill="#F6F3EE"/>
    <rect x="48" y="48" width="1104" height="534" fill="none" stroke="#DCD5CA" stroke-width="2"/>
    <rect x="760" y="96" width="340" height="438" fill="#8C3B2B" opacity="0.92"/>
    <rect x="810" y="150" width="240" height="330" fill="#D5B89E" opacity="0.35"/>
    <text x="96" y="255" font-family="Georgia, serif" font-size="76" font-weight="700" letter-spacing="3" fill="#141210">MATHEWOS</text>
    <text x="96" y="340" font-family="Georgia, serif" font-size="76" font-weight="700" letter-spacing="3" fill="#141210">ATELIER</text>
    <text x="98" y="410" font-family="sans-serif" font-size="22" letter-spacing="5" fill="#5C564E">PAINTER · ADDIS ABABA</text>
  </svg>`;
  await generateImage("og.png", ogSvg, "png");

  // 2. Hero Image (1920x1080 JPG)
  await generateImage(
    "hero.jpg",
    paintingSvg(1920, 1080, ["#1F1714", "#5A281D", "#9B4B33", "#D8A47F", "#F6F3EE"], 0),
    "jpg"
  );

  // 3. Artist Portrait Placeholder (900x1200 WebP — calm studio silhouette study)
  const portraitSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="1200" viewBox="0 0 900 1200">
    <defs>
      <linearGradient id="pbg" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#D7CEC2"/>
        <stop offset="68%" stop-color="#B9AC9C"/>
        <stop offset="100%" stop-color="#EDE7DF"/>
      </linearGradient>
    </defs>
    <rect width="900" height="1200" fill="url(#pbg)"/>
    <ellipse cx="450" cy="400" rx="138" ry="170" fill="#2E2622" opacity="0.88"/>
    <path d="M 190 1080 C 210 770 300 660 450 660 C 600 660 690 770 710 1080 Z" fill="#221C18" opacity="0.9"/>
    <rect x="60" y="60" width="780" height="1080" fill="none" stroke="#F6F3EE" stroke-width="2" opacity="0.45"/>
  </svg>`;
  await generateImage("portrait.webp", portraitSvg, "webp");

  // 4. Studio Image (1600x1000 WebP)
  await generateImage(
    "studio.webp",
    paintingSvg(1600, 1000, ["#3B312A", "#6D5645", "#8C3B2B", "#D9CFC3", "#F6F3EE"], 2),
    "webp"
  );

  // 5. Gallery Works matching data/works.ts exact paths and aspect ratios
  const works = [
    {
      w: 1100,
      h: 1400,
      palette: ["#8C3B2B", "#B85C41", "#4A2218", "#E6C7A8", "#F6F3EE"],
      files: [
        "Works/Oil-Paintings/Ochre-Threshold-I-2025-140x110/IMG_0101.webp",
        "Works/Oil-Paintings/Ochre-Threshold-I-2025-140x110/IMG_0102.webp",
        "Works/Oil-Paintings/Ochre-Threshold-I-2025-140x110/IMG_0103.webp",
      ],
    },
    {
      w: 1500,
      h: 1200,
      palette: ["#4B533E", "#758062", "#2D3326", "#D9D2B8", "#F6F3EE"],
      files: [
        "Works/Oil-Paintings/Afternoon-at-Entoto-2025-120x150/IMG_0201.webp",
        "Works/Oil-Paintings/Afternoon-at-Entoto-2025-120x150/IMG_0202.webp",
      ],
    },
    {
      w: 960,
      h: 1200,
      palette: ["#C8B59B", "#9D8468", "#594A3A", "#EFE7DA", "#141210"],
      files: [
        "Works/Acrylic/Study-for-a-Quiet-Room-2024-100x80/IMG_0301.webp",
        "Works/Acrylic/Study-for-a-Quiet-Room-2024-100x80/IMG_0302.webp",
        "Works/Acrylic/Study-for-a-Quiet-Room-2024-100x80/IMG_0303.webp",
      ],
    },
    {
      w: 1200,
      h: 1200,
      palette: ["#45332A", "#6D5142", "#261B15", "#C7A687", "#F6F3EE"],
      files: [
        "Works/Mixed-Media/Memory-in-Umber-2024-130x130/IMG_0401.webp",
        "Works/Mixed-Media/Memory-in-Umber-2024-130x130/IMG_0402.webp",
      ],
    },
    {
      w: 1400,
      h: 1050,
      palette: ["#2A3E52", "#476582", "#1B2836", "#CBD6DF", "#F6F3EE"],
      files: [
        "Works/Oil-Paintings/Blue-Courtyard-No-2-2024-90x120/IMG_0501.webp",
      ],
    },
    {
      w: 900,
      h: 1320,
      palette: ["#DDD6CB", "#B5ACA0", "#736B62", "#F4F0EA", "#141210"],
      files: [
        "Works/Mixed-Media/Monolith-in-Chalk-2023-110x75/IMG_0601.webp",
        "Works/Mixed-Media/Monolith-in-Chalk-2023-110x75/IMG_0602.webp",
      ],
    },
    {
      w: 1500,
      h: 1000,
      palette: ["#7B3D2B", "#A65A42", "#3C1F17", "#E3BA98", "#F6F3EE"],
      files: [
        "Works/Acrylic/Vespers-on-Canvas-2023-150x100/IMG_0701.webp",
        "Works/Acrylic/Vespers-on-Canvas-2023-150x100/IMG_0702.webp",
      ],
    },
    {
      w: 1050,
      h: 1400,
      palette: ["#6B2A1E", "#99412F", "#3A1710", "#D99F7E", "#F6F3EE"],
      files: [
        "Works/Oil-Paintings/Red-Earth-Horizon-2022-160x120/IMG_0801.webp",
        "Works/Oil-Paintings/Red-Earth-Horizon-2022-160x120/IMG_0802.webp",
        "Works/Oil-Paintings/Red-Earth-Horizon-2022-160x120/IMG_0803.webp",
      ],
    },
  ];

  for (const work of works) {
    for (let i = 0; i < work.files.length; i++) {
      await generateImage(
        work.files[i],
        paintingSvg(work.w, work.h, work.palette, i),
        "webp"
      );
    }
  }

  console.log("Generated all placeholder assets in public/.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
