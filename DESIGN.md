# Design: from tangle to line

**Idea.** Project MARS gives high school students a mentor who helps turn a question into real research. One drawing says that: a dot (your question) bursts into a tangle, a coral line (your mentor) joins, and the threads run straight (your research). At the end the mentor's line leaves and the work stays with the student.

**Rules**
- No photographs. Every picture is this drawing (`src/strands.js`) in another state.
- The headline is "Real research. Before college.", kept from the original site.
- Say a thing once, in large type. If a sentence repeats the drawing, cut it.
- Coral on blue always means the mentor or the next step.

**Color, flat:** blue `#1b36d0`, coral `#ff7455`, pale sky `#cfdcff`, paper `#f6f4ee`, ink `#0b1340`. `npm test` checks contrast.

**Type:** Host Grotesk for everything. Very large and tight for statements, plain for reading.

**Pages:** Home (the mission), Programs (compare three), Topics (search your interest), Join (apply, how it works, questions).

**Scroll motion.** All of it moves something from scattered to settled:
- Home: the camera travels along the drawing in four steps. The letters M A R S open into the full name.
- Programs: panels slide over each other, and each tangle settles into that program's shape.
- Topics: scrambled words fall into a question. Join: the line draws itself past each step.

GSAP ScrollTrigger drives the scenes, Lenis smooths mouse wheels, Motion settles search results. Nothing hijacks scrolling. With reduced motion, short screens or no scripts, every page is a still, complete layout.
