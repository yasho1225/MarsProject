# Project MARS, version 3: light on the unknown

A dark plum and red-orange design by BotWeb for Project MARS, the Medical Association of Research and Science. It is an independent concept, not the official MARS website.

**Idea.** The planet stands for the unknown. It begins mostly in shadow, and light crosses it as a student moves from a question to findings. Project MARS is not a space organization, and the page says what the name means.

- `npm ci` installs dependencies
- `npm run dev` starts a hot-reloading server on port 5173
- `npm run build` writes the static site to `dist/`, which is what gets deployed
- `npm test` checks the built site: client facts, links, licenses, privacy settings and contrast

Client copy and links are in `src/content.js`, pages in `src/pages/`, the planet in `src/components/Planet.jsx`, styles in `src/styles/index.css`.

**Motion.** GSAP moves the light as you scroll; React Bits `ScrollReveal` reads the mission and `SpotlightCard` lights the programs; Lenis smooths mouse scrolling. All of it is off when a visitor prefers reduced motion. Without WebGL a still image is shown.

**Palette.** `#2e0d23`, `#f54828`, `#f7803c`, `#f8e4c1`, `#ffedbf`: no. 86 of the all-time top palettes on COLOURlovers, from the nice-color-palettes dataset, plus mixes of those five.
