/**
 * Build-time Artwork Color Extraction Script
 * Reads each cover image in data/works.ts with sharp, quantizes pixel buckets
 * to extract { dominant, secondary, muted }, and writes them directly into data/works.ts.
 *
 * Run: node scripts/extract-colors.ts
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

interface ExtractedColors {
  dominant: string;
  secondary: string;
  muted: string;
}

function toHex(r: number, g: number, b: number): string {
  return (
    "#" +
    [r, g, b]
      .map((n) => Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, "0"))
      .join("")
      .toUpperCase()
  );
}

function colorDistance(a: [number, number, number], b: [number, number, number]): number {
  return Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
}

function saturation(r: number, g: number, b: number): number {
  const max = Math.max(r, g, b) / 255;
  const min = Math.min(r, g, b) / 255;
  if (max === min) return 0;
  const l = (max + min) / 2;
  return (max - min) / (1 - Math.abs(2 * l - 1));
}

async function extractFromImage(absPath: string): Promise<ExtractedColors> {
  const { data, info } = await sharp(absPath)
    .resize(48, 48, { fit: "cover" })
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const buckets = new Map<
    string,
    { r: number; g: number; b: number; count: number; score: number }
  >();

  for (let i = 0; i < data.length; i += info.channels) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    const qr = Math.round(r / 24) * 24;
    const qg = Math.round(g / 24) * 24;
    const qb = Math.round(b / 24) * 24;
    const key = `${qr},${qg},${qb}`;
    const sat = saturation(r, g, b);
    const prev = buckets.get(key);
    if (prev) {
      prev.r += r;
      prev.g += g;
      prev.b += b;
      prev.count += 1;
      prev.score += 1 + sat * 2.2;
    } else {
      buckets.set(key, { r, g, b, count: 1, score: 1 + sat * 2.2 });
    }
  }

  const clusters = Array.from(buckets.values())
    .map((c) => ({
      rgb: [c.r / c.count, c.g / c.count, c.b / c.count] as [number, number, number],
      count: c.count,
      score: c.score,
      sat: saturation(c.r / c.count, c.g / c.count, c.b / c.count),
    }))
    .sort((a, b) => b.score - a.score);

  const dominantCluster = clusters[0] ?? {
    rgb: [180, 83, 42] as [number, number, number],
    sat: 0.5,
  };

  const secondaryCluster =
    clusters.find((c) => colorDistance(c.rgb, dominantCluster.rgb) > 55) ??
    clusters[1] ??
    dominantCluster;

  const mutedCluster =
    [...clusters]
      .sort((a, b) => a.sat - b.sat)
      .find((c) => colorDistance(c.rgb, dominantCluster.rgb) > 25) ??
    clusters[clusters.length - 1] ??
    dominantCluster;

  return {
    dominant: toHex(...dominantCluster.rgb),
    secondary: toHex(...secondaryCluster.rgb),
    muted: toHex(...mutedCluster.rgb),
  };
}

async function main() {
  const worksPath = path.join(process.cwd(), "data", "works.ts");
  let source = fs.readFileSync(worksPath, "utf8");

  const coverRegex = /id:\s*"([^"]+)"[\s\S]*?cover:\s*"([^"]+)"/g;
  const results = new Map<string, ExtractedColors>();
  let match: RegExpExecArray | null;

  while ((match = coverRegex.exec(source)) !== null) {
    const [, id, coverRel] = match;
    const absImg = path.join(process.cwd(), "public", coverRel.replace(/^\//, ""));
    if (!fs.existsSync(absImg)) {
      console.warn(`Skipping missing image for ${id}: ${absImg}`);
      continue;
    }
    const colors = await extractFromImage(absImg);
    results.set(id, colors);
    console.log(`${id}:`, colors);
  }

  // Update or insert colors: { dominant, secondary, muted } for each work block
  for (const [id, colors] of results.entries()) {
    const colorBlock = `colors: {\n      dominant: "${colors.dominant}",\n      secondary: "${colors.secondary}",\n      muted: "${colors.muted}",\n    },`;
    const existingColorsRe = new RegExp(
      `(id:\\s*"${id}"[\\s\\S]*?)colors:\\s*\\{[^}]*\\},?`,
      "m"
    );
    if (existingColorsRe.test(source)) {
      source = source.replace(existingColorsRe, `$1${colorBlock}`);
    } else {
      const blurRe = new RegExp(
        `(id:\\s*"${id}"[\\s\\S]*?blurDataURL:\\s*makeBlur\\([^)]*\\),?)`,
        "m"
      );
      source = source.replace(blurRe, `$1\n    ${colorBlock}`);
    }
  }

  fs.writeFileSync(worksPath, source, "utf8");
  console.log(`Updated ${results.size} artworks in data/works.ts.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
