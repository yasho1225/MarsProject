# Project MARS — site concept
A responsive React research-mentorship website designed by BotWeb.

## Development
Use Node 24+. Run `npm run build`, `npm test` and `npm run dev`. Dependencies are locally vendored. The static deploy directory is `dist/`. Edit `src/app.jsx` for React and interactions, `src/content.js` for content/official application destinations, and `public/styles.css` for design tokens and responsive styling.

## Design & UX
Read DESIGN.md for the editorial rationale, motion choreography, licensing and independent review. A published navy, cream and gold palette (see DESIGN.md); self-hosted Manrope and Newsreader. Actual Lenis, GSAP ScrollTrigger and React Bits AnimatedContent; motion preference respected. Example research field filtering, a scroll-driven program path with one changing diagram, accessible search/reset, FAQs, links to official application-information pages. The private concept should be approved by the organization before public launch.

## Third-party code and assets
- React and ReactDOM 18.3.1: https://github.com/react/react (MIT; public/licenses/react.txt)
- GSAP and ScrollTrigger: https://github.com/greensock/GSAP
- Lenis: https://github.com/darkroomengineering/lenis (MIT; included license)
- React Bits AnimatedContent: https://github.com/DavidHDev/react-bits (adapted for local dependencies and reduced motion; MIT + Commons Clause, public/licenses/react-bits.txt)
- Babel Standalone: https://github.com/babel/babel (build tooling; see tools/BABEL-LICENSE.txt)
- Manrope / Newsreader: SIL OFL 1.1 (see public/fonts licenses)
- Scientific archive: Cajal neuron drawing, John Snow cholera map, and NOAA diatom micrograph; see assets/research-archive-credit.txt for credits and provenance.
