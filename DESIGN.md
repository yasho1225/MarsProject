# Design: the mentor's margin notes

**Idea.** Project MARS gives high school students someone to think with. So the page has two voices: print is the student's work, and a blue pen is the mentor's. The pen underlines, crosses out, asks and encourages. Visitors watch mentorship happen instead of reading a claim about it.

**Rule for the pen.** It only says what a mentor would say, or points at something true. It never decorates empty space, and never invents facts about MARS. Every mark sits on text that reads correctly without it.

## Type
- STIX Two Text: headings and reading. It was made for scientific publishing.
- Mynerve: the mentor's handwriting. Short notes only.
- Hanken Grotesk: navigation, buttons and small print.

## Color
Stationery, used flat: paper `#fcfcfa`, legal-pad yellow `#ffd94a`, eraser pink `#f6bccb`, graph-paper blue `#cfe4ea`, chalkboard green `#1c4a3b`, ink `#17201d`. The pen is `#1f3fd1`, or yellow chalk on green. `npm test` checks contrast on each ground.

## Pages
- Home: the offer, the barriers crossed out, one question across four drafts, programs as three sentences, apply. The student example is labelled as made up and states no findings.
- Mission (yellow): what MARS stands for, its goal, and what students do.
- Programs (pink): three entries, each with its own arrangement.
- Topics (blue): three real scientific images with the pen pointing at something true, then the subject search.
- FAQs (paper): every answer open.
- Get involved (green): three sentences to recognise yourself in.

## Motion
- Pen marks write themselves once, when their group arrives. This is the signature.
- Home: draft pages stack as you scroll (GSAP ScrollTrigger). Native sticky positioning, no scroll hijacking.
- Mission: the goal comes into focus word by word (React Bits ScrollReveal).
- Topics: search results settle (Motion). Lenis smooths mouse-wheel scrolling only.
- `.anim` on `<html>` gates all of it. Without scripts, or with reduced motion, everything is simply there.

## Avoid
Pills, card grids, icons as features, gradients, paper textures, labels above headings, fades on every section.
