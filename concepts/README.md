# Two website concepts for Project MARS

Two separate sites for the Medical Association of Research and Science. They share facts and a small router, and nothing visual. Neither replaces the current website, and nothing here is deployed.

| | Look closer (`closer/`) | Daybreak (`daybreak/`) |
|---|---|---|
| First screen | "Research mentors for high schoolers", standing behind Mount Sharp | "Do real research in high school", over the edge of Mars at sunrise |
| Scrolling | Six rock-colored layers stack up, one for each step of a project. At the end all six stand on one screen | One planet moves aside and gets lighter with each step of a project |
| Pictures | NASA photographs | A planet drawn from USGS maps, and NASA photographs |
| Type and color | Special Gothic, condensed. Ivory, basalt, iron red | Mona Sans, wide. Night black, then pale blue-gray |
| Menu | Bar at the bottom on the home page, top right on inner pages | Classic top menu, full screen on phones |
| To know | Mars in the name can suggest a space group, so both sites say that it is not one | The planet needs WebGL 2. Without it the page is plain and still works |

An earlier second site, "Marked up", was dropped on 28 December 2026. It is in the git history.

## Run it

Needs Node 22 or newer.

```
npm install
npm run dev:closer      # or dev:daybreak
npm run typecheck
npm run build           # real pages for every route, in out/
npm test                # opens the built pages at six widths
npm run build:preview   # one-page builds for private previews
```

`SITE_URL=https://example.org npm run build` adds canonical links, absolute social images and a sitemap.

## Where things are

- `shared/content.ts` holds every fact, with its source. Change text about people, programs and forms there.
- `closer/src/Stack.tsx` is the six layers.
- `daybreak/src/Planet.tsx` draws the planet. `daybreak/scripts/planet.py` makes its two maps.
- `scripts/photos.py FOLDER` makes the web pictures from the NASA and USGS originals.

## Read next

- `RESEARCH.md`: which sites were studied, and what could not be opened
- `AUDITS.md`: the independent reviews and their scores
- `LICENSES.md`: photos, fonts and code
- `LEGAL-REVIEW.md`: what has to be confirmed before either site goes live
