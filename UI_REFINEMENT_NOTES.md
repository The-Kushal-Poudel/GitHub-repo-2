# Portfolio UI refinement — November 2026

This is the original React / Vite portfolio, refined in place. Routes, CMS integration, assets, and existing page content have been preserved.

## Visual changes

- Full-screen, video-led hero with stronger type, restrained supporting copy, clearer actions, status metadata, and a scrolling cue.
- Adaptive navigation: translucent dark header over the video and light paper header over the rest of the site.
- Cohesive graphite, warm off-white, and cool-blue palette replacing conflicting bright background treatments.
- Tech-stack showcase now has a working seamless marquee. Desktop visitors can pause it by hovering or focusing; mobile visitors can swipe through stationary cards.
- Project orbit preserves its auto-rotation and drag interaction, prevents navigation from accidental drags, and suspends off-screen animation work.
- Once-per-section reveal motions, responsive typography, focus outlines, and reduced-motion accommodations.

## Where to customize

- `src/styles/refinement.css`: the consolidated polish layer, imported last in `src/main.jsx`.
- `src/components/sections/Hero.jsx`: cinematic hero structure and CTA copy.
- `src/components/sections/TechStack.jsx`: technology marquee cards.
- `src/components/sections/Projects.jsx`: orbit behavior.
- `src/components/layout/Header.jsx`: responsive/adaptive navigation.

## Run locally

The repository specifies Node 24.x. Install Node 24 and run:

```bash
npm ci
npm run dev
npm run build
```

The edited JSX was parsed with TypeScript's JSX transpiler, and both stylesheets passed a CSS parser check. Visual layout was inspected at 1440px and 390px using a representative static browser preview. Full Vite build and runtime integration were **not** verified here because dependency installation timed out. Test the running React app before deploying.

This copy intentionally does not contain the original `.env` files or `.git` history. Supply deployment secrets through your own local environment or Vercel settings.
