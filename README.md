# Abdul Rehman — Engineering & Technology Portfolio

An interactive scroll-animation portfolio integrating Abdul Rehman's complete electrical engineering, AI, embedded systems, and e-commerce portfolio below the preserved 40-frame GSAP ScrollTrigger canvas hero.

## Run Locally

```bash
npm install
npm run dev      # development server with live frame auto-detection
npm run build    # production build into dist/
npm run preview  # serve the production build locally
```

## Architecture & Protected Animation

All existing animation assets and mechanics remain intact:

- `public/frames/ezgif-frame-001.jpg` – `ezgif-frame-040.jpg` (original uploaded frames, untouched)
- `vite-plugins/frameManifestPlugin.ts` (auto-scans & sorts numerically, generates `public/frames/manifest.json`)
- `src/utils/frameLoader.ts` (3-stage preloader with `img.decode()` & nearest-frame fallback)
- `src/components/ScrollSequenceCanvas.tsx` (isolated GSAP ScrollTrigger pinned HTML5 Canvas engine with `ResizeObserver`, DPR cap, and resting-frame snap)
- `src/config/sequence.config.ts` (unchanged animation timing, `scrollDistanceVh: 360`, `scalingMode: 'contain'`, `smoothness: 0.14`, `blendAdjacentFrames: true`)

## Editing Portfolio Content

All portfolio data lives in a single centralized file:

- **`src/data/portfolio.ts`**
  - Personal summary, hero copy, and location
  - Education (`BS Electrical Engineering`, `7th Semester`, `Batch 233`) + editable `institution`, `expectedGraduation`, `gpa`, `awards`
  - Featured FYP (**VitaGuard AI**) + optional `imageUrl`
  - 9 engineering projects + AlQalb Shopify storefront (filterable with detail modals)
  - Technical skills across 6 categories (`Hands-On` vs `Academic` labels, no fake percentages)
  - Internships (**Utech Innovative**, **Al Khidmat Foundation**) + editable `certificateUrl`
  - E-commerce brand (**AlQalb**) & digital initiatives (**Smart Serve Labs**, **SchoolPilot AI**, **AI-Powered Advertising**)
  - Contact & resume fields (`email`, `linkedinUrl`, `githubUrl`, `portfolioUrl`, `resumePdfPath` — active buttons only render when set!)

## Adding or Replacing Animation Frames

Place sequential `.jpg`, `.jpeg`, `.png`, `.webp`, or `.avif` images in `public/frames/` and restart `npm run dev` or run `npm run build`. The Vite plugin automatically sorts them numerically and updates `manifest.json`.
