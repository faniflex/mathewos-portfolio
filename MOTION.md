# MOTION.md — Mathewos Atelier Motion Inventory

All shared curves, durations, staggers, springs, and scroll settings live in [`motion.config.ts`](./motion.config.ts) and [`app/globals.css`](./app/globals.css). Values tagged `[TUNE]` are intended for fine-tuning against reference pacing.

## Shared Curves & Springs

| Token | Value | Purpose |
| :--- | :--- | :--- |
| `EASINGS.out` | `cubic-bezier(0.22, 1, 0.36, 1)` | Primary deceleration for editorial reveals and parallax exits |
| `EASINGS.inOut` | `cubic-bezier(0.65, 0, 0.35, 1)` | Symmetrical curtain & circular clip-path transitions |
| `EASINGS.expo` | `cubic-bezier(0.16, 1, 0.3, 1)` | Sharp theatrical reveals (preloader lift, clip wipes, masked text) |
| `SPRINGS.tab` | `stiffness: 380, damping: 34` `[TUNE]` | Active gallery filter underline (`layoutId`) |
| `SPRINGS.layout` | `stiffness: 320, damping: 32` `[TUNE]` | Gallery masonry reflow on filter change |
| `SPRINGS.magnetic` | `stiffness: 260, damping: 22` `[TUNE]` | Magnetic email link return |
| `LENIS_CONFIG` | `lerp: 0.09, wheelMultiplier: 0.9` `[TUNE]` | Smooth scroll inertia synced to Framer Motion RAF |

---

## Global Chrome & Intro Sequence

| Element | Trigger | Animation | Duration / Timing | Easing |
| :--- | :--- | :--- | :--- | :--- |
| **Preloader Counter & Curtain** | First visit per `sessionStorage` | `0 → 100` count bottom-left; curtain `y: 0 → -105%` with curved bottom radius `50% 18% → 0` | `1.15s` count + `1.1s` lift `[TUNE]` | `EASINGS.expo` |
| **Navbar Entrance** | `preloaderDone` | `opacity: 0 → 1`, `y: -12 → 0` | `0.4s` (delay `0.35s`) | `EASINGS.out` |
| **Navbar Auto-Hide** | Scroll down / up (`>140px`) | `y: 0 ↔ -100%` | `0.4s` | `EASINGS.out` |
| **Menu Overlay** | Menu button click | `clipPath: circle(0% at 95% 5%) → circle(150% at 95% 5%)` + staggered link rise (`0.063s`) | `0.9s` `[TUNE]` | `EASINGS.inOut` |
| **Page Progress Bar** | Page scroll (`0 → 1`) | Top `2px` bar `scaleX: 0 → 1` (`origin-left`) | Scroll-linked | Linear |
| **Film Grain** | Continuous (paused when tab hidden) | Fixed noise background `steps(1)` jitter | `1s` cycle (~8fps) | `steps(1)` |
| **Custom Cursor** | Desktop fine pointer (`pointer: fine`) | `10px` dot + `36px` ring (`lerp 0.15`), grows `1.8×` on links, morphs to `VIEW` / `DRAG` | `0.2s–0.3s` | `EASINGS.out` |
| **Dark Section Shift** | `IntersectionObserver` on `#gallery` & `#contact` | Canvas background `#F4F0E8 ↔ #0F0E0D` & foreground invert | `0.7s` | `EASINGS.out` |

---

## Section-by-Section Animations

### 1. Hero (`components/Hero.tsx` & `components/ArtistBio.tsx`)
| Element | Trigger | Animation | Duration / Timing | Easing |
| :--- | :--- | :--- | :--- | :--- |
| **Hero Image Entrance** | `preloaderDone` | `scale: 1.25 → 1.0` | `1.8s` `[TUNE]` | `EASINGS.out` |
| **Hero Ken Burns** | After `preloaderDone` (continuous) | `scale: 1.0 → 1.08` alternating | `20s` `[TUNE]` | `EASINGS.inOut` |
| **Hero Scroll Parallax** | Hero scroll progress | `y: 0% → 20%` | Scroll-linked | Linear |
| **Hero Intro Heading** | `preloaderDone` | Masked `<SplitText mode="lines">` `y: 110% → 0%` | `0.95s` (stagger `0.09s`) `[TUNE]` | `EASINGS.expo` |
| **Hero Bio (Desktop)** | Hero scroll progress | Per-word `opacity: 0.15 → 1` | Scroll-linked | Linear |
| **Hero Bio (Mobile)** | Mount | Masked line-by-line `y: 105% → 0%` | `0.95s` (stagger `0.09s`) | `EASINGS.expo` |
| **Scroll Cue** | Continuous | Vertical hairline `scaleY` draw-down loop | `2.4s` | `EASINGS.inOut` |

### 2. Title Block (`components/TitleBlock.tsx`)
| Element | Trigger | Animation | Duration / Timing | Easing |
| :--- | :--- | :--- | :--- | :--- |
| **Label & Hairline** | Scroll in-view | Label fade + hairline `scaleX: 0 → 1` | `0.95s` / `1.0s` | `EASINGS.expo` |
| **"MATHEWOS" / "ATELIER"** | Scroll in-view | Per-char masked rise `y: 105% → 0`, `rotate: 6deg → 0` | `0.95s` (stagger `0.035s`) `[TUNE]` | `EASINGS.expo` |
| **Horizontal Drift Parallax** | Section scroll | `MATHEWOS` `x: 4vw → -8vw`; `ATELIER` `x: -4vw → +8vw` | Scroll-linked | Linear |
| **Portrait Reveal & Parallax** | Scroll in-view + scroll | `<ClipImage>` `inset(100% 0 0 0) → inset(0)` + `y: 36 → -36` | `1.2s` wipe `[TUNE]` | `EASINGS.expo` |

### 3. Gallery & Lightbox (`components/Gallery.tsx`, `ArtworkCard.tsx`, `Lightbox.tsx`)
| Element | Trigger | Animation | Duration / Timing | Easing |
| :--- | :--- | :--- | :--- | :--- |
| **Section Title & Paint Stroke** | Scroll in-view | Char masked reveal + SVG `pathLength: 0 → 1` | `0.95s` | `EASINGS.expo` |
| **Filter Tabs** | Click / Hover | Active underline `layoutId` spring; inactive `opacity: 0.4`; hover `y: -2` | `SPRINGS.tab` / `0.2s` | Spring |
| **Filter Reflow** | Filter change | Exit `scale: 0.96, opacity: 0` (`0.2s`); grid `layout`; enter `y: 40, blur(8px) → 0` | `0.2s` / `0.95s` `[TUNE]` | `EASINGS.expo` |
| **Card Clip Reveal** | Scroll in-view | `clipPath: inset(0 0 100% 0) → inset(0)` + inner `scale: 1.2 → 1.0` | `1.2s` `[TUNE]` | `EASINGS.expo` |
| **Card Scroll Parallax** | Card scroll | Inner image `y: -30px → +30px` | Scroll-linked | Linear |
| **Card Hover** | Pointer hover | Image `scale: 1.04`, caption bar `y: 100% → 0`, siblings dim `0.5`, pill expands to `VIEW SERIES (N)`, cursor `"VIEW"` | `0.35s–0.7s` | `EASINGS.out` |
| **Lightbox Open / Close** | Card click / Close | Shared-element FLIP `layoutId` + backdrop fade & `blur(12px)` | `0.7s` `[TUNE]` | `EASINGS.expo` |
| **Lightbox Slide & Zoom** | Prev/Next / Double-click / Pinch | `x: ±40px` slide cross-fade; `scale: 1 ↔ 2` + drag-to-pan (`"DRAG"` cursor) | `0.35s` | `EASINGS.out` |

### 4. Practice / Services (`components/Practice.tsx`)
| Element | Trigger | Animation | Duration / Timing | Easing |
| :--- | :--- | :--- | :--- | :--- |
| **Row Hairlines** | Scroll in-view | `scaleX: 0 → 1` (`origin-left`) | `1.0s` (stagger `0.06s`) | `EASINGS.expo` |
| **Row Hover & Preview** | Pointer hover | Title shifts `+24px` right, arrow fades in, circular painting preview follows cursor (`lerp 0.14`) | `0.5s` | `EASINGS.out` |

### 5. In The Studio (`components/InTheStudio.tsx`)
| Element | Trigger | Animation | Duration / Timing | Easing |
| :--- | :--- | :--- | :--- | :--- |
| **Expand to Full-Bleed** | Scroll into center | `scale: 0.85 → 1.0` and `borderRadius: 32px → 0px` | Scroll-linked | Linear |
| **Horizontal Frame Parallax** | Section scroll | Inner image `x: -4% → +4%` | Scroll-linked | Linear |

### 6. Partner Marquee (`components/PartnerMarquee.tsx` & `components/motion/Marquee.tsx`)
| Element | Trigger | Animation | Duration / Timing | Easing |
| :--- | :--- | :--- | :--- | :--- |
| **Marquee Loop** | Continuous (paused on hidden tab) | `translate3d(0 → -50%, 0, 0)`, slows to `25%` on hover, speeds up with scroll velocity | `35s` base loop `[TUNE]` | Linear |
| **Logo Hover** | Pointer hover | `grayscale(1) opacity(0.55) → grayscale(0) opacity(1) scale(1.08)` | `0.3s` | `EASINGS.out` |

### 7. Featured In (`components/FeaturedIn.tsx`)
| Element | Trigger | Animation | Duration / Timing | Easing |
| :--- | :--- | :--- | :--- | :--- |
| **Row Reveal** | Scroll in-view | `y: 30 → 0, opacity: 0 → 1` | `0.95s` (stagger `0.075s`) | `EASINGS.out` |
| **Row Hover** | Pointer hover | Background `scaleX: 0 → 1` from left, text invert, arrow `-45deg → 0`, floating cover follows cursor (`lerp 0.14`), underline out-and-back | `0.5s` / `0.52s` | `EASINGS.out` |

### 8. Contact & Footer (`components/Contact.tsx` & `components/Footer.tsx`)
| Element | Trigger | Animation | Duration / Timing | Easing |
| :--- | :--- | :--- | :--- | :--- |
| **Enormous Headline** | Section scroll | `scale: 0.94 → 1.0`, `letterSpacing: -0.04em → -0.015em` | Scroll-linked | Linear |
| **Magnetic Email** | Pointer within `80px` | Translates toward cursor, spring return on leave | `SPRINGS.magnetic` | Spring |
| **Submit Button Sweep** | Hover / Focus | Accent fill wipes in from bottom (`translateY: 102% → 0`) | `0.4s` | `EASINGS.out` |
| **Back-to-Top Ring** | Page scroll | SVG `strokeDashoffset: 150.8 → 0` | Scroll-linked | Linear |

## Reduced Motion & Mobile Behavior
- Wrapped globally in `<MotionConfig reducedMotion="user">`.
- Under `prefers-reduced-motion: reduce`: custom cursor, magnetic pull, Ken Burns, film grain shift, scroll-linked word reveals, and marquee motion are disabled or swapped for simple `0.35s` opacity fades.
- On mobile (`<768px`): custom cursor and hover-follow previews are disabled, `<Reveal>` distances shorten by 40%, hero bio uses masked line-by-line reveals, and the lightbox supports touch swipe & pinch-to-zoom.
