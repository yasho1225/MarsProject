# Project MARS, version 2: the garden

A new design by BotWeb for Project MARS, the Medical Association of Research and Science. It is an independent concept, not the official MARS website, and shares nothing visual with version 1.

**Idea.** A question is a seed. A mentor is the stake that supports it. Evidence is growth. Research is the bloom.

- `npm ci` installs dependencies
- `npm run dev` starts a hot-reloading server on port 5173
- `npm run build` writes the static site to `dist/`, which is what gets deployed
- `npm test` checks the built site: client facts, links, licenses, privacy settings and contrast

Client copy and links are in `src/content.js`, pages in `src/pages/`, the plants in `src/components/Flora.jsx`, styles in `src/styles/index.css`.

**Motion.** Only where it carries meaning, and off when a visitor prefers reduced motion:

- GSAP: the opening meadow grows once (flowers are lowered where they would touch the words), one plant grows through the four "how it works" steps as you scroll, and each program's flower opens once
- React Bits: `ScrollReveal` for the mission statement and `CountUp` (only once in view) for the three reported figures (MIT with Commons Clause, `public/licenses/react-bits.txt`)
- Lenis: light wheel smoothing for mice

**Palette.** Combination 341 in Sanzo Wada's *A Dictionary of Colour Combinations*: Light Glaucous Blue `#a5c8d1`, Cossack Green `#437742`, Deep Slate Olive `#253122`, Grenadine Pink `#f48067`, plus lighter and darker mixes of them. Blue is the ground, olive the text and dark band, and coral appears only on flowers.
