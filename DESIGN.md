# Design: "Not the planet"

A photograph of a human retina looks like Mars. MARS is a *medical* association. The site lives in that double take: everything that appears to be a planet, a horizon or a star field is living tissue seen closely, and the caption says so. It delivers planetary scale and colour without suggesting the organization studies space.

## Pages
| Page | Specimen | Ground | Signature interaction |
|---|---|---|---|
| Home | Retina | Verdigris | Zoom into the eye; its dark centre opens onto the next section |
| Programs | Lily stem | Amber, sand, patina, mineral | A research diagram per program, drawn by scrolling; sheets stack |
| Explore | Cell monolayer, archive plates | Charcoal, paper, deep water | Scroll focuses through a real 30-image stack; sideways plates with a magnifier |
| Mission | Stained skin section | Slide grey, haematoxylin, eosin | The same 34 marks go from scattered to measured to explained |
| FAQs | None, type only | Patina | Letters widen near the pointer; answers are always visible |
| Get involved | Cell nuclei | Iron oxide, amber, verdigris | Pull back from a few cells to the population; magnetic apply button |

## System
- **Colour** comes from the subject: iron oxide, copper patina, sandstone, amber, and the H&E stain. Each `.t-*` class sets ground, ink and accent; `npm test` holds every pair to 4.5:1.
- **Type:** Archivo, using its width axis as a voice (condensed to expanded). Newsreader is reserved for questions and the student's perspective.
- **Shared identity:** the circle (field of view), type, header, footer, captions. Never a shared page template.
- No eyebrow labels, cards, pills, glass, decorative gradients or fade-up reveals.

## Motion
Each movement explains something: magnification, focus, measurement, or place. UI feedback stays under 320ms with strong ease-out. Page changes use native cross-document view transitions that carry the specimen across, and browsers without support simply navigate. React Bits supplies Magnet and VariableProximity; Motion handles the field search list.

`boot.js` adds `.anim` only when motion is welcome. Without it (reduced motion or no JavaScript) pages are complete, unpinned static layouts.

## Credibility rules
- Every specimen is real, licensed and captioned. Added colour is disclosed.
- Diagrams are labelled as illustrations, not data. Focus depth on Explore is real: slices are 0.29 µm apart and every second one is used.
- Impact figures keep "reported by Project MARS; not independently verified". Add no findings, people or partners without a source.

## Principles applied
Frontend Design and Impeccable (subject-led direction, refusal list, craft floor); Emil Kowalski (purpose gate, easing, durations, reduced motion). UI UX Pro Max's earlier recommendation for this project, a Swiss modernist grid with a contrast and interaction checklist, was carried over.
