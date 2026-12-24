<h1 align="center">Ayush Yadav · 3D Personal Résumé</h1>

<p align="center">
  <img src="https://img.shields.io/badge/React-18-61DAFB?style=flat&logo=react&logoColor=white" alt="React 18">
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=flat&logo=typescript&logoColor=white" alt="TypeScript 5">
  <img src="https://img.shields.io/badge/three.js-r169-000000?style=flat&logo=three.js&logoColor=white" alt="three.js r169">
  <img src="https://img.shields.io/badge/Vite-5-646CFF?style=flat&logo=vite&logoColor=white" alt="Vite 5">
</p>

<p align="center"><b>Scrolling is the camera move. An interactive 3D personal résumé built with React Three Fiber and TypeScript.</b></p>

<p align="center">
  <a href="#quick-start">Quick Start</a> |
  <a href="#features">Features</a> |
  <a href="#how-it-works">How It Works</a> |
  <a href="#repo-layout">Repo Layout</a> |
  <a href="#deploy">Deploy</a>
</p>

A scroll-driven personal 3D résumé built on **React Three Fiber + TypeScript**: one fixed 3D background (a character model that reacts to scroll) plus scrollable HTML content in front (About → Résumé → Works). The camera path is driven by the animation baked into `me.glb` — scrolling scrubs through its timeline — with auto-focus depth-of-field and eye-follows-cursor layered on top. It is a pure front-end SPA: `npm run build` produces a static `dist/` bundle that runs anywhere.

## Quick Start

The entire front-end app lives under [`web/`](web). All code and asset paths below are relative to `web/`, and npm commands run inside `web/`.

```bash
git clone https://github.com/RYUKxAYU/ayu-3d-resume.git
cd ayu-3d-resume/web
npm ci
npm run dev        # dev server at http://localhost:5173
```

Other scripts:

```bash
npm run build      # type-check + production bundle to dist/
npm run preview    # preview the production build locally
npm run typecheck  # TypeScript check only (tsc -b)
npm run lint       # ESLint
```

**Requirements:** Node.js 20+. No backend, no database, and no API keys required.

## Features

- **Scroll-driven camera:** Scrolling through résumé entries pushes the 3D camera smoothly to each focus anchor.
- **Interactive 3D scene:** Custom `me.glb` character model, eye-follows-cursor tracking on desktop, mouse parallax, auto-focus Depth of Field, Bloom, SMAA, and film grain.
- **Data-driven content:** Hero bio (`src/App.tsx`), 5-stop résumé timeline (`src/ui/Resume.tsx`), and a 4-section pinned horizontal works gallery with project detail modals (`src/data/works.ts` + `src/ui/Works.tsx`).
- **Optional Markdown write-ups:** Add `src/content/works/<slug>.md` to render rich Markdown project pages inside the detail modal.
- **Static deployment:** Relative output paths (`base: './'`) ready for GitHub Pages, Cloudflare Pages, Vercel, Netlify, or any static host.

## How It Works

A pure front-end SPA (`index.html` → `src/main.tsx` → `src/App.tsx`) combining a fixed `<Canvas>` 3D stage with a scrollable HTML + Framer Motion overlay:

- **3D background (`src/scene/Scene.tsx`):** Loads `public/models/me.glb` and scrubs through its baked `CameraAction` clip across scroll-driven segments, with IBL lighting from `src/scene/Env.tsx` (`public/textures/env.hdr`) and post-processing in `DepthOfField → Bloom → SMAA` order.
- **Scroll content:** `Hero` (`src/App.tsx`) → `Resume` (`src/ui/Resume.tsx`) → `Works` (`src/ui/Works.tsx`).
- **Overlays:** `LoadingScreen` (progress ring while 3D assets load), `NoiseOverlay` (film grain), scroll readability scrim, frosted right rail, and hero corner frame.
- **Camera frame convention (`24fps`):**

```
frame 0                                                          last frame
  │        │        │        │        │        │                    │
focus-0  focus-1  focus-2  focus-3  focus-4  focus-5  ···  ···  focus-works
hero    ├─50 fr.─┤ timeline nodes sit 50 frames apart      tail = works (any length)
```

```ts
// src/data/focusPoints.ts — single source of truth for timeline entries & camera stops
export const FOCUS_POINTS = ['focus-1', 'focus-2', 'focus-3', 'focus-4', 'focus-5'] as const
export const FRAMES_PER_NODE = 50
```

Keep `FOCUS_POINTS` and the entries array in `src/ui/Resume.tsx` equal in count and order; frame ranges adapt automatically.

## Repo Layout

```
web/
  src/
    App.tsx              Canvas + scroll-content assembly, hero bio, overlays
    main.tsx             App entry point
    store.ts             Lightweight Zustand state
    data/
      works.ts           Works sections, projects, tags, descriptions, and links
      workDocs.ts        Build-time Markdown loader and frontmatter parser
      focusPoints.ts     Timeline focus anchors (source of truth for entry count)
    content/works/       Optional Markdown write-ups per project slug
    scene/
      Scene.tsx          3D scene: me.glb, scroll camera, eye tracking, post-processing
      Env.tsx            HDR environment lighting (env.hdr)
    ui/
      Resume.tsx         5-entry résumé timeline and profile links
      Works.tsx          Pinned horizontal works gallery and detail modal
      LoadingScreen.tsx  Asset loading ring overlay
      NoiseOverlay.tsx   Film grain overlay
      SocialIcons.tsx    GitHub, LinkedIn, LeetCode, and Kaggle SVG icons
  public/
    models/me.glb        3D character model + CameraAction + focus anchors
    textures/env.hdr     HDRI lighting map
    fonts/               Local font files
  scripts/compress-media.sh
```

## Deploy

```bash
cd web
npm run build    # outputs static site to web/dist/
```

The repository includes [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) to build `web/` and deploy `web/dist/` automatically to GitHub Pages on every push to `main`.

## Tech Stack

React 18 · TypeScript · @react-three/fiber · @react-three/drei · @react-three/postprocessing · three · framer-motion · zustand · Vite
