# Project MARS, version 3

An independent design concept by BotWeb for Project MARS, the Medical Association of Research and Science. Not the official website.

**Idea.** Say it plainly, and show one simple object at a time: a microscope, a notebook, a display board, journals, a marked-up draft, a clipboard and a slide. They are modeled in Blender in the same three colors as the page.

- `npm ci`, `npm run dev`, `npm run build` (writes `dist/`, which is what gets deployed), `npm test`
- Words and links are in `src/content.js`, pages in `src/pages/`, styles in `src/styles/index.css`.
- Every section uses the one layout in `src/Section.jsx`: title on the left (on top on a phone), content on the right, on an apricot, cream or indigo band.
- `src/Picture.jsx` shows the objects. Each is a short set of renders (17 to 31) of the object doing one thing: the lens slides over the page, the board opens, the books stack up. The scroll plays them. The build packs each set into one file (`dist/objects/NAME.js`), so a phone makes one request per object.
- The words on the objects are set in the site title type: set `FONT` to a .ttf cut from Special Gothic at weight 680, width 75.
- To change an object, edit `blender/objects.py` and run (Python 3.13, `pip install bpy==5.3.1 pillow`):
  - `python blender/objects.py renders --only board` (add `--size`, `--samples` or `--frames` to change the quality or length)
  - `python blender/pack.py renders public/objects`

**Color.** Combination 232 in Sanzo Wada's *A Dictionary of Colour Combinations*: pinkish cinnamon `#eeb480`, deep indigo `#051230`, carmine `#cc1236`, with an off-white.
**Type.** Special Gothic (SIL Open Font License).
**Motion.** Lenis smooths the wheel and jump links (a finger keeps the phone's own scrolling). GSAP ScrollTrigger plays the objects, rules off each row, and fills in the steps (`src/motion.js`). SplitText and ScrollReveal come from React Bits (license in `public/licenses/`). With reduced motion nothing moves; without JavaScript all text, links and pictures are there.
