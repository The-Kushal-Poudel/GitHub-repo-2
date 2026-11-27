# New homepage (API-driven)

Files in this zip mirror your repo root. Copy them over the matching paths:

- src/pages/StudioHome.jsx   (replaces the old homepage)
- src/styles/home.css        (new, fully scoped under .v2)
- src/lib/techLogos.js       (new, real Simple Icons brand paths)
- public/images/kushal-about.jpg (new About photo; used when the API has no about.image)
- src/pages/ProjectDetail.jsx (replaces the single work page, same card design)
- src/styles/project.css     (new, project page styles)
- src/lib/useCardStack.js    (new, shared stacking effect)
- src/components/v2/Chrome.jsx (new, header and footer for project pages)
- src/pages/BlogDetail.jsx   (replaces the single note page)
- src/styles/blog.css        (new, note page styles)
- src/App.jsx                (only change: homepage, /project/* and /blog/* skip the old Header/Footer)

## Install the two fonts

npm i @fontsource-variable/bricolage-grotesque @fontsource-variable/newsreader

## Check, then push

npm run dev        # look at it at http://localhost:5173
npm run build
git checkout -b homepage-redesign
git add src package.json package-lock.json public/images/kushal-about.jpg
git commit -m "Redesign homepage and project page: stacked cards, new type and palette, real tech logos"
git push -u origin homepage-redesign

## Data
Everything still comes from usePortfolioData (Laravel API with the bundled snapshot as fallback):
hero, about (+principles), techStack.groups, projectsSection.items, journeySection.items,
blogsSection.items, contact, profile. The contact form still posts to /api/messages.

## Safe to delete later (no longer used by the homepage)
src/styles/site.css, src/styles/tokens.css, src/components/sections/*, src/pages/Home.jsx
Check nothing else imports them first.

## Motion (all optional, all turn off for "reduce motion")
- Page transitions: <Link viewTransition> on the new pages (React Router 7).
- Screenshot reveals and the note reading bar: CSS scroll-driven animations (home.css, blog.css).
To remove the page transitions, delete the word "viewTransition" from the Links.
