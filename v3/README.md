# Project MARS, version 3: 150 dots

An independent design concept by BotWeb for Project MARS, the Medical Association of Research and Science. Not the official website.

**Idea.** Project MARS counts 150+ researchers, so the site has 150 dots. They rearrange into pictures of what its mentors study: a lattice that traps lead, a one-millimeter worm, bands on a gel, a biofilm. The red dot is always the question, and red is used for nothing else.

- `npm ci`, `npm run dev`, `npm run build` (writes `dist/`, which is what gets deployed), `npm test`
- Words and links are in `src/content.js`, pages in `src/pages/`, styles in `src/styles/index.css`.
- The pictures are in `src/figures.js`: each one lays 150 dots out in a box of any size. `src/DotField.jsx` draws them in every element that has `data-figure`.

**Color.** Combination 232 in Sanzo Wada's *A Dictionary of Colour Combinations*: pinkish cinnamon `#eeb480`, deep indigo `#051230`, carmine `#cc1236`, with an off-white for text on the dark colors.
**Type.** Special Gothic (SIL Open Font License).
**Motion.** Lenis smooths the wheel, GSAP ScrollTrigger opens each picture and picks the mentor in view, and SplitText and ScrollReveal come from React Bits (license in `public/licenses/`). With reduced motion the dots snap into place; without JavaScript all text and links are there.
**Images.** None. Everything is drawn in code.
