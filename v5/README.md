# Project MARS, version 5

An independent design concept by BotWeb in React and TypeScript. Not the official Project MARS website.

**Idea.** Everything Project MARS does fits in one sentence, so the sentence is the website. It fills the screen like a poster. Scrolling (or choosing a line) stretches that line open to show its details.

- `npm install`, `npm run dev`, `npm run build` (output in `dist/`), `npm test`
- `src/App.tsx` and `src/content.ts` hold the words. `scripts/letters.py` redraws the poster lines if they change.
- **Color:** combination 276 in Sanzo Wada's *A Dictionary of Colour Combinations*: `#fdd4bd`, `#f37f94`, `#afd472`, `#111314`.
- **Type:** Chango and Familjen Grotesk (SIL Open Font License).
- **Motion:** GSAP ScrollTrigger opens the lines, Lenis smooths wheel scrolling. With reduced motion, no JavaScript or a very short window, every line is simply open.
- Facts come from Project MARS's own pages. There are no images, cookies or outside requests.
