# Project MARS website
Website concept by BotWeb for Project MARS, the **Medical Association of Research and Science**: a student-led research mentorship organization for high school students. It is not a space or planetary research body, and the site must never imply that it is.

## Develop
Node 22+.

- `npm ci` installs dependencies
- `npm run dev` starts a hot-reloading server on port 5173
- `npm run build` writes seven prerendered pages to `dist/` (the deploy folder; any static host, any subfolder)
- `npm run preview` serves `dist/` on port 4173
- `npm test` checks the build: client content, links, privacy protections, image credits, contrast

## Where things live
- `src/content.js`: all client copy, official links, image credits
- `src/pages/`: one component per page. `src/styles/`: shared tokens in `base.css`, then one file per composition
- `src/lib/motion.js`: Lenis, GSAP/ScrollTrigger and the reduced-motion gate
- `public/img/`: imagery, credited in `public/assets/research-archive-credit.txt`

Design reasoning is in DESIGN.md. The preview is `noindex` and should be approved by the organization before public launch.
