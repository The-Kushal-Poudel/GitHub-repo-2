# New homepage (API-driven)

Files in this zip mirror your repo root. Copy them over the matching paths:

- src/pages/StudioHome.jsx   (replaces the old homepage)
- src/styles/home.css        (new, fully scoped under .v2)
- src/lib/techLogos.js       (new, real Simple Icons brand paths)
- public/images/kushal-about.jpg (new About photo; used when the API has no about.image)

## Install the two fonts

npm i @fontsource-variable/bricolage-grotesque @fontsource-variable/newsreader

## Check, then push

npm run dev        # look at it at http://localhost:5173
npm run build
git checkout -b homepage-redesign
git add src/pages/StudioHome.jsx src/styles/home.css src/lib/techLogos.js public/images/kushal-about.jpg package.json package-lock.json
git commit -m "Redesign homepage: stacked cards, new type and palette, real tech logos"
git push -u origin homepage-redesign

## Data
Everything still comes from usePortfolioData (Laravel API with the bundled snapshot as fallback):
hero, about (+principles), techStack.groups, projectsSection.items, journeySection.items,
blogsSection.items, contact, profile. The contact form still posts to /api/messages.

## Safe to delete later (no longer used by the homepage)
src/styles/site.css, src/styles/tokens.css, src/components/sections/*, src/pages/Home.jsx
Check nothing else imports them first.
