# Studio V3.1 — Color & Typography refinement

This is the same working portfolio as Studio V3, with a focused change in visual direction based on your supplied reference.

## Core brand palette
- Black: `#000000`
- French Beige: `#AD7D56`
- Rodeo Dust: `#CDB49E`
- Supporting light canvas: `#E4D0BE` (a lightened Rodeo Dust for comfortable text reading)

## Updated
- Reduced headline sizes on hero, story, projects, toolkit, about, experience, writing and contact sections. Most desktop display titles are around 25–40% smaller than V3.
- Calmer text weights and line heights; better proportions between labels, headings, imagery, and supporting copy.
- Replaced bright orange and green accent treatment with French Beige / Rodeo Dust. Recolored custom project artwork and note panels to match.
- Kept existing animations, scrolling chapters, command palette, links, CMS, project detail and admin routes.
- Mobile-specific heading sizes tuned separately instead of inheriting desktop extremes.

## Files changed
- `src/styles/studio-balance.css` — new isolated brand + type refinement, imported after V3 styles
- `src/main.jsx` — stylesheet import
- `src/pages/StudioHome.jsx` — orbital highlight color only

## Run
```
npm ci
npm run dev
npm run build
```
If necessary, use the Node version specified in package.json. All original routes and settings are preserved.
