# Project MARS, version 4

An independent design concept by BotWeb for Project MARS, the Medical Association of Research and Science. Not the official website.

**Idea.** A drawer of paper folders in muted card-stock colors. Each section is a folder with a tab. The folders stand fanned out in the hero and close up into a row of tabs that stays at the top as the navigation. Everything inside them is plain text and white paper.

- `npm ci`, `npm run dev`, `npm run build` (writes `dist/`, which is what gets deployed), `npm test`
- Words and links are in `src/content.js`, the page in `src/Home.jsx`, styles in `src/styles/index.css`, scroll motion in `src/motion.js`.

**Color.** Plum ink `#35102b` on pink, yellow, blue, orange, green and lilac, one per folder.
**Type.** Funnel Display and Funnel Sans (SIL Open Font License).
**Motion.** Lenis smooths the wheel. GSAP ScrollTrigger closes the folders. SplitText and Stack (the swipeable mentor cards) come from React Bits, license in `public/licenses/`. With reduced motion only the folders closing up remains.
