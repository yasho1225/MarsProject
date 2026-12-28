# Two website concepts for Project MARS

Two separate sites for the Medical Association of Research and Science. They share facts and a small router, and nothing visual. Neither replaces the current website, and nothing here is deployed.

| | Look closer (`closer/`) | Marked up (`markup/`) |
|---|---|---|
| Idea | Research means looking closer. You scroll from a map of Mars to pebbles beside a rock, then measure them. | A mentor's pen corrects the page, the way a mentor sharpens a question. |
| First screen | The headline stands behind Mount Sharp | "High school students can't do real research", with the 't crossed out |
| What you do | Zoom through six steps of a real NASA finding, measure pebbles, see your average carried into the next section | Sharpen example questions, change nine live science models, watch a paper get written week by week |
| Pictures | Real NASA and USGS photographs | No photographs. Every figure is computed in the browser |
| Type and color | Special Gothic, condensed. Ivory, basalt, iron red | STIX Two Text and Libre Franklin with one handwriting face. Paper, ink, blue pen, yellow |
| Menu | Bar at the bottom on the home page, top right on inner pages | Classic top menu, the pen circles where you are |
| Strongest at | Being remembered, and explaining what research is | Being understood at once, and showing what mentors study |
| Weakest at | Mars in the name can suggest a space group, so the site says twice that it is not one | Quieter first impression |
| Upkeep | New photographs need a source and a scale | New mentors need a figure, or can go without one |

## Run it

Needs Node 22 or newer.

```
npm install
npm run dev:closer      # or dev:markup
npm run typecheck
npm run build           # real pages for every route, in out/
npm test                # opens the built pages at six widths
npm run build:preview   # one-page builds for private previews
```

`SITE_URL=https://example.org npm run build` adds canonical links, absolute social images and a sitemap.

## Where things are

- `shared/content.ts` holds every fact, with its source. Change text about people, programs and forms there.
- `closer/src/Dive.tsx` and `dive-data.ts` draw the zoom. Each photo has its real width in meters.
- `closer/src/Measure.tsx` and `measure-data.ts` hold the measuring tool and its scale.
- `markup/src/figures.ts` holds the nine models, `Pen.tsx` the pen marks, `drafts.ts` the example questions.
- `scripts/photos.py FOLDER` makes the web pictures from the NASA and USGS originals.

## Read next

- `RESEARCH.md`: which sites were studied, and what could not be opened
- `AUDITS.md`: the independent reviews and their scores
- `LICENSES.md`: photos, fonts and code
- `LEGAL-REVIEW.md`: what has to be confirmed before either site goes live
