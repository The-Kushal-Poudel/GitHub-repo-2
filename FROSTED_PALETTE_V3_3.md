# Portfolio V3.3 — Frosted Palette & Unnumbered Layout

Based on V3.2 with the 1536px 2XL content width and repaired story flow preserved.

## Design tokens

- Dark Slate — `#28353E`
- Steel Navy — `#45576D`
- Blue Grey — `#778B96`
- Frost Blue — `#AAC7D5`
- Ice Blue — `#DFEBF7`
- Cloud Grey — `#E7E7E7`

## Changes

- Removed decorative numeric prefixes from section headers, mobile navigation, chapters, project cards, experience entries, articles, contact form, artwork, and hero pagination. Real dates/years and project data stay unchanged.
- Replaced the black/beige palette throughout the public homepage, including its project illustrations and interactive elements.
- Preserved React components, Framer Motion behaviors, routing, real case study links, blog links, and contact form.
- Retained V3.2 2XL container and non-sticky, visible story chapters.
- Applied scoped `src/styles/studio-frosted.css` last to guarantee final visual hierarchy.

Run `npm ci && npm run dev` to preview, then `npm run build` before deploying.
