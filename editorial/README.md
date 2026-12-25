# Project MARS website: refined editorial version

Built from scratch for the "Version 1, refined and editorial" brief. The older versions (v1 to v4) live on their own branches.

- `npm install`, then `npm run build`. The finished site is plain HTML, CSS and JS in `dist/`.
- `npm run preview` serves `dist/`.
- All words, links and facts are in `src/content.ts`. Applications open Project MARS's own Google Forms.
- Before a public launch, remove the `robots` noindex line in `scripts/build.mjs`.

## Design

One idea: the comma. It is taken from the headline typeface, it separates items in a list, and two of them facing each other read as two people talking. In the home page's opening the pair parts to let the text through, and at the end of the page it comes back together. Programs has three marks, Questions has a question mark, and Mentors is a comma-separated list of names.

- Color: butter `#f2e394`, oxblood `#4b1020`, white.
- Type: Libre Caslon Condensed for headings, Schibsted Grotesk for text (both SIL OFL 1.1, self-hosted).
- Motion: GSAP and ScrollTrigger, Lenis for mouse users only, React Bits SplitText and ScrollReveal. Nothing is pinned, and reduced motion shows everything at rest.
- No photos, illustration or AI-generated images.

Licenses are in `public/licenses/`. React Bits is MIT with the Commons Clause: fine in a website, not for resale as components.
