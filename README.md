# Kushal Poudel — Portfolio Studio V3.3 / Frosted

React + Vite portfolio, refined from the V3.2 source with the supplied **Frosted** six-swatch visual reference. The 2XL (1536px) content width, repaired scroll story, real project data, detail pages, blog pages, CMS integration, admin routes, original hero video and functional interactions are preserved.

## Color system

| Token | Color | Use |
| --- | --- | --- |
| Dark slate | `#28353E` | Hero, deep surfaces, footer |
| Steel navy | `#45576D` | Career, secondary depth and text |
| Blue grey | `#778B96` | Supporting surfaces and muted labels |
| Frost blue | `#AAC7D5` | Brand accent, About, contact |
| Ice blue | `#DFEBF7` | Story, content surfaces |
| Cloud grey | `#E7E7E7` | Selected projects, neutral backgrounds |

## What changed

- Removed decorative numerical labels and counters across the homepage (formerly `01 / 02 / 03` in chapter headings, navigation, projects, archive, skill cards, field notes, timeline and contact form). Meaningful years and dates remain.
- Retoned the original orbital hero, project illustrations, scrolled header, story, toolbox, About, Notes, contact section and footer using the Frosted palette.
- Kept responsive typography, scroll animation, keyboard command search (`Ctrl/Cmd + K`), and reduced-motion support.
- Preserved the V3.2 fully readable three-chapter approach and 1536px 2XL content width.

## Run locally

Requires Node 24 per the existing `package.json` engine setting.

```bash
npm ci
npm run dev
npm run build
```

The codebase does not include `node_modules`; install dependencies on your own computer. Use a backup or a Git branch when merging, and preserve your deployment and `.env` settings.

## Main files

- `src/pages/StudioHome.jsx` — updated homepage labels and content.
- `src/styles/studio-frosted.css` — final scoped Frosted color and layout overrides.
- `src/styles/studio-balance.css`, `src/styles/awwwards.css`, `src/styles/studio-v3-2.css` — updated underlying design colors.
- `src/main.jsx` — imports the new Frosted stylesheet last.
- `FROSTED_PALETTE_V3_3.md` — change notes.

## Verification

All 51 JS/JSX files parsed successfully and the studio stylesheets passed CSS parsing. The production Vite build could not be completed here because the available bundled dependencies were built for Windows and lack the required native Linux Rolldown binding. Run `npm ci` and `npm run build` locally to complete verification before replacing a live deployment.
