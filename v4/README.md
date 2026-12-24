# Project MARS, version 4

An independent design concept by BotWeb for Project MARS, the Medical Association of Research and Science. Not the official website.

**Idea.** A drawer of colored file folders. Each section is a folder with a tab. In the hero the folders stand fanned out, with questions the mentors have worked on sticking out of them in blue handwriting. As you scroll they close up into a row of tabs that stays at the top as the navigation. Programs are three kinds of paper, mentors are index cards, Apply holds a sample form that picks up the mentor and question you last looked at, and the folders fan out again at the end of the page.

- `npm ci`, `npm run dev`, `npm run build` (writes `dist/`, which is what gets deployed), `npm test`
- Words and links are in `src/content.js`, the page in `src/Home.jsx`, styles in `src/styles/index.css`, scroll motion in `src/motion.js`.

**Color.** Plum ink `#35102b` on pink, yellow, blue, orange, green and lilac, one per folder.
**Type.** Funnel Display and Funnel Sans (SIL Open Font License).
**Motion.** Lenis smooths the wheel. GSAP ScrollTrigger closes the folders, slides each one over the last, piles up the program sheets and writes the sample form's answers. SplitText and Stack (the swipeable mentor cards) come from React Bits, license in `public/licenses/`. With reduced motion only the folders closing up remains.
