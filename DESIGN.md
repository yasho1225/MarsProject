# Design

**The idea: opening.** The MARS mission is opening research to more students, and its mark is a circle. A small round window onto research opens until it fills the screen. The same shape carries the four-step story, the program photos, the FAQ markers, the three ways to get involved, and the footer horizon.

**Mission first.** Every page must say, in plain words, what this is and what to do next. Never invent facts; say when something needs confirming with MARS. The name is explained once ("Not the planet") because the palette nods to it.

**Color.** Terracotta, oxidized copper, sandstone, charcoal, mineral white and amber. Each page opens on its own ground, and the header takes that color. Pairs are defined as `.t-*` in the stylesheet and checked by `npm test`.

**Type.** Schibsted Grotesk, set large at medium weight. Size and space do the work; no labels above headings, no decorative numbering, no cards.

**Motion.** One focal moment per page.
- Home: the opening (GSAP ScrollTrigger, pinned for about 1.6 screens), then the four steps, where each picture opens over the last.
- Mission: the goal brightens word by word as it is read (React Bits ScrollReveal).
- Programs and Topics: pictures open once from a circle. The field list rearranges with Motion.
- Lenis lightly smooths mouse-wheel scrolling. Touch and keyboard scrolling are left alone.
- With reduced motion, without JavaScript, or on very short screens the opening is a still page with everything visible.

**Photos.** Stock, lightly warmed so they read as one set, and labeled as stock. Replace them with real MARS photos when available. The three archive images are real scientific records and are not altered in color.
