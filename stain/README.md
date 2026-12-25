# Project MARS: the stained stem

One real micrograph, a quarter of a lily of the valley stem, carries the whole site. It sits behind the words, moves with
the scroll, takes stain under the pointer, and is stained a different color on each page. The colored column on the left
is the label end of a microscope slide.

    npm install
    npm run dev
    npm run build    # type check, bundle, and write each page as finished HTML into dist/
    npm test         # pages and links, after a build

Where things are

- `src/content.ts`: names, programs, answers and form links, from the official site and its forms (read December 2026).
- `src/App.tsx`: the pages. A section with `data-shot` tells the specimen where to be.
- `src/scene.ts`: where the specimen sits for each `data-shot`, scrolling, and the change between pages (GSAP, ScrollTrigger, Lenis).
- `src/stage.ts`: draws the specimen and works out the color of each of its 3,654 cells. `tallies` holds the three About figures, one cell each.
- `src/palettes.ts`: one stain per page: paper, ink, label and cell colors.
- `scripts/specimen.py`: made `walls.webp`, `ids.webp` and `cells.ts` from the scikit-image `lily` dataset (CC0).

With reduced motion the specimen jumps between places instead of moving. Without WebGL or JavaScript a still image stands in,
and every word and link is there. Pages carry `noindex` while this is a preview; remove it in `index.html` for launch.
