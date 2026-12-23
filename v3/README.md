# Project MARS, version 3: two windows

An independent design concept by BotWeb for Project MARS, the Medical Association of Research and Science. Not the official website.

**Idea.** Project MARS is a student and a mentor on a call, so the site opens with those two windows. Scrolling brings them up to fill the screen, then the mentor's four questions light up one at a time.

- `npm ci`, `npm run dev` (port 5173), `npm run build` (writes `dist/`, which is what gets deployed), `npm test`
- Words and links are in `src/content.js`, pages in `src/pages/`, styles in `src/styles/index.css`.

**Color.** Combination 273 in Sanzo Wada's *A Dictionary of Colour Combinations*: pink `#f9c1ce`, wine `#7d133a`, grey `#b6bfc1`. Nothing else is used, and the photographs are printed in the same two inks.
**Type.** Gabarito, a typeface first drawn for an online learning platform (SIL Open Font License).
**Motion.** GSAP ScrollTrigger and Lenis. With reduced motion or no JavaScript everything is simply visible.
**Photographs.** Stock images from Unsplash, not MARS students or mentors. The photographers' names still need to be added. Source photo ids: student 1541178735493-479c1a27ed24, mentor 1580894732444-8ecded7900cd, intro 1456513080510-7bf3a84b82f8, fair 1532094349884-543bc11b234d, journal 1434030216411-0b793f4b4173.
