# Mathewos Atelier — Portfolio

A quiet, gallery-grade single-page portfolio for painter **Mathewos Atelier**, built with Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion, and Lenis.

## Stack

- **Framework:** Next.js App Router + TypeScript
- **Styling:** Tailwind CSS + CSS Custom Property Design Tokens (`app/globals.css`, `tailwind.config.ts`)
- **Motion & Scroll:** Framer Motion (`<MotionConfig reducedMotion="user">`) + Lenis smooth scrolling
- **Typography:** `next/font/google` (`Barlow Condensed` display + `DM Sans` body)
- **Images:** `next/image` across every image (`fill`, `sizes`, `priority` on hero, lazy elsewhere, WebP, blur placeholders, true aspect ratio preserved in gallery)

## Getting Started

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Generate placeholder assets (optional — already generated in `public/`)**
   ```bash
   node scripts/generate-placeholders.mjs
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000).

4. **Production build & lint**
   ```bash
   npm run lint
   npm run build
   npm run start
   ```

## Deploying to Vercel

1. Push the repository to GitHub/GitLab/Bitbucket.
2. Import the project in Vercel (Next.js preset is detected automatically).
3. Set `NEXT_PUBLIC_SITE_URL` in Vercel Environment Variables to your canonical domain (for OpenGraph & Twitter image URLs).
4. Wire your preferred email/CRM provider inside `app/api/inquiry/route.ts` to deliver commission inquiries.

## Remaining `TODO` Tokens & Content Checklist

- [ ] **Design Tokens (`app/globals.css` & `tailwind.config.ts`)**: Confirm `--bg`, `--fg`, `--accent` (sampled from Mathewos's dominant painting pigment), and `--muted`.
- [ ] **SEO & Metadata (`app/layout.tsx`)**: Update `NEXT_PUBLIC_SITE_URL`, confirm `"Painter based in [City, Country]."`, and replace `public/og.png` (`1200×630`).
- [ ] **Artist Bio & Contact (`data/artist.ts`)**: Replace placeholder city/country, years of experience, themes, mediums, studio name, email, phone, Instagram, LinkedIn, and footer credit.
- [ ] **Artwork Catalog (`data/works.ts` & `public/Works/`)**: Replace placeholder works, exact dimensions, years, availability status, and high-res `.webp` scans using `/Works/{Category}/{Title-Year-Size}/IMG_xxxx.webp`.
- [ ] **Hero, Portrait & Studio Photography (`public/`)**: Replace `public/hero.jpg`, `public/portrait.webp`, and `public/studio.webp` with real photographs.
- [ ] **Partner Logos (`data/partners.ts` & `public/Partners/`)**: Replace placeholder SVG marks and partner names with confirmed galleries and cultural spaces.
- [ ] **Press (`data/press.ts`)**: Replace placeholder interviews, magazine features, and exhibition reviews with live article URLs and thumbnails.
- [ ] **Commission Form Delivery (`app/api/inquiry/route.ts`)**: Connect Resend, Postmark, or your preferred email webhook.
