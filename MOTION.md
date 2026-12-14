# MOTION.md — Mathewos Atelier Motion Inventory

All shared curves, durations, staggers, springs, and scroll settings live in [`motion.config.ts`](./motion.config.ts), [`timeline.config.ts`](./timeline.config.ts), and [`app/globals.css`](./app/globals.css). Values tagged `[TUNE]` can be adjusted in one place.

## Shared Curves & Global Pace

| Token | Value | Purpose |
| :--- | :--- | :--- |
| `EASINGS.out` | `cubic-bezier(0.22, 1, 0.36, 1)` | Gentle primary deceleration across the entire site |
| `EASINGS.inOut` | `cubic-bezier(0.65, 0, 0.35, 1)` | Section background cross-fade & circular wipes |
| `EASINGS.expo` | `cubic-bezier(0.16, 1, 0.3, 1)` | Brush clip wipes & hairline draws |
| `DURATIONS.reveal` | `1.15s` `[TUNE]` | Slow gallery-grade scroll reveals (1.0–1.4s pace) |
| `STAGGERS.sibling` | `120ms` `[TUNE]` | Stagger across cards, service rows, and press rows |
| `LENIS_CONFIG` | `lerp: 0.07, wheelMultiplier: 0.85` `[TUNE]` | Floaty smooth scroll synced to Framer Motion RAF |

---

## Part A: Slow Painted-Name Intro (`timeline.config.ts` · `INTRO_SPEED = 1.0`)

| Window | Element | Animation | Duration | Easing |
| :--- | :--- | :--- | :--- | :--- |
| `t=0.0–0.8s` | **Canvas & Wash Blobs** | Charcoal screen `#0F0E0D`, grain & 5 pigment blobs fade in `0 → 0.3` | `1.2s` `[TUNE]` | `EASINGS.out` |
| `t=0.8s` | **Painter Brush Icon** | Enters from lower-left (`4%, 88%`) on curved path | `0.9s` `[TUNE]` | `EASINGS.out` |
| `t=1.2–4.4s` | **`MATHEWOS` (8 letters)** | `320ms ± 40ms` spacing; per letter: `450ms` brush clip wipe, SVG `feTurbulence` edge, 7 splash droplets (`1.0s`), splat blob (`1.4s`), drip on every 2nd letter (`2.0s`), wet sheen (`0.8s`), blob pulse (`0.9s`) | `650ms` paint overlap `[TUNE]` | `EASINGS.out` |
| `t=4.8–5.4s` | **Line Pause** | Brush lingers and dips down (`+18px`, `-22deg`) | `0.6s` `[TUNE]` | `EASINGS.out` |
| `t=5.4–7.4s` | **`ATELIER` (7 letters)** | `280ms` spacing with same per-letter paint, splash, sheen & drip | `650ms` paint overlap `[TUNE]` | `EASINGS.out` |
| `t=7.4–8.6s` | **The Settle** | Hold `500ms`, pigment-to-ivory cascade (`80ms` stagger, `900ms` each), brush underline draws (`1.4s`) | `1.4s` `[TUNE]` | `EASINGS.out` |
| `t=8.6–9.3s` | **Breathing Pulse** | Gentle `scale: 1 → 1.015 → 1` | `0.7s` `[TUNE]` | `EASINGS.out` |
| `t=9.3s` | **Multicolor Exit** | 5 pigment roller bands sweep across (`120ms` stagger, `1.0s` each) + curtain lifts `y: 0 → -105%` | `1.6s` `[TUNE]` | `EASINGS.out` |
| `t=10.0s` | **Hero Entrance** | Hero scales `1.22 → 1.0` & fades in | `2.0s` `[TUNE]` | `EASINGS.out` |
| `t=1.2–8.6s` | **Counter & Skip** | `000 → 100` eased counter; Skip button appears at `1.5s` (Esc or click anywhere skips) | — | Eased |

---

## Part B: Full-Site Color & Section Animations

| Section / Feature | Trigger | Animation | Duration |
| :--- | :--- | :--- | :--- |
| **Section Theme Shift** | `IntersectionObserver` | Page `--bg`, `--fg`, `--muted`, `--line`, `--accent` cross-fade | `900ms` |
| **Color Blobs** | Continuous (paused when hidden) | 4–5 blurred CSS radial blobs drift & scale | `22–30s` |
| **Title Block Name** | Continuous / Hover | Gradient cycles pigments (`20s`, solid on hover); aurora behind (`18s` hue-rotate `0→40deg`); `±6vw` drift | `18–20s` |
| **Section Numerals & Titles** | Scroll in-view | Outlined numerals fill with section color; italic word highlighter swipes (`900ms`); brush underline draws (`1.2s`) | `0.9–1.2s` |
| **Gallery Cards & Drips** | Scroll / Hover | Top edge pigment drips (`scaleY`), clip-path reveal (`1.2s`), `±24px` parallax, artwork dominant glow & caption | `1.2s` / `0.7s` |
| **Lightbox** | Click / Keys / Pinch | Shared-element FLIP (`0.7s`), dominant-color backdrop tint, `40px` slide cross-fade, 2× zoom + drag pan | `0.7s` / `0.4s` |
| **Practice & Press Rows** | Pointer hover | `<ColorFloodRow>` circle floods from cursor entry (`700ms`), text flips contrast, floating preview follows (`lerp 0.14`) | `0.7s` |
| **In The Studio** | Scroll | Expand-to-full-bleed (`scale 0.85 → 1.0`, `borderRadius 32px → 0`), horizontal parallax `±4%` | Scroll-linked |
| **Partner Marquee** | Continuous (paused when hidden) | `35s` linear loop, slows to `25%` on hover, speeds up with scroll velocity, color + glow on hover | `35s` |
| **Menu Overlay** | Menu click | 3 stacked pigment circles (`120ms` stagger, `1.0s` each) + staggered links & painting swap | `1.0s` |
| **Paint Trail Cursor** | Desktop fine pointer | Colored ring + 12-point `600ms` canvas paint trail (`VIEW` / `DRAG` / `link` states) | `600ms` trail |
| **Background Click Splats** | Click empty background | Random pigment SVG splat blooms & fades (max 8 concurrent) | `1.2s` |
| **Contact Finale** | Scroll in-view / Hover | Pigment-gradient headline, 20 rising droplets (`4.0s`, once), magnetic email with pigment-cycling underline | `4.0s` |

## Reduced Motion & Performance Guardrails
- `prefers-reduced-motion: reduce`: Intro holds `1.5s` then fades `600ms`; static section colors; blobs, cursor canvas trail, confetti particles, and background splats are disabled.
- Animations are restricted to `transform`, `opacity`, and `clip-path`; blobs and particles pause when `document.visibilityState === "hidden"`.
