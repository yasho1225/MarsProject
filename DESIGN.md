# Project MARS design

This file describes the site as it is now. When the design changes, edit the
matching section in place. Earlier versions, reviews and scores are in
[docs/DESIGN-HISTORY.md](docs/DESIGN-HISTORY.md); they are a record, not direction.

Goal: help high school students understand the opportunity, choose a research
path, explore fields, and continue to Project MARS's official site.

## Look

A tactile research journal: warm paper, ink, and one real microscope image as the
cover. The diatom micrograph is the hero's focal point.

| Token | Value | Use |
| --- | --- | --- |
| `--ground` | `#f7f2e9` | Page, warm paper |
| `--paper` | `#fffdf8` | Raised reading surface |
| `--ink` | `#19363c` | Text, petrol ink |
| `--link` | `#963e27` | Links and actions, copper |
| `--dark` | `#143b43` | Dark sections, petrol |
| `--accent` | `#f2ce95` | Accent, honey |

The full token list is in `public/styles.css`.

Type is self-hosted: Manrope for headlines and body, Newsreader for editorial
moments. Body text stays readable at 16px and up.

## Page order

Hero with the mission and the free mentorship offer, program index, question and
specimen explorer, journey, example fields, FAQs.

- Programs: name and summary visible, details in native disclosures.
- Explorer: one question and one artifact at a time. Field selectors come first in
  the DOM, so keyboard users choose a topic before reaching its result.
- Avoid stacked cards, nested panels, pill rows and dense comparison tables. The
  owner has rejected versions that felt generic and versions that felt overwhelming.

## Motion

Lenis for smooth scrolling, GSAP ScrollTrigger for the hero parallax, reading
progress and journey tracing, React Bits AnimatedContent for restrained reveals.
No scroll hijacking and no looping text effects. Direct UI changes finish in
180-230ms. `prefers-reduced-motion` turns animation off.

## Content and legal limits

These come from the December 22, 2026 review and still apply:

- This is an independent concept. Keep the visible label, `noindex` and the links
  to the official site.
- Link to official information pages, never directly to application forms that
  collect student data. Don't add data collection, accounts, payments or tracking.
- Don't name individual mentors or imply that they are currently available.
- Attribute impact figures to MARS as self-reported. Don't claim verified nonprofit
  or tax-exempt status, and don't promise publication or placement.
- Use real, credited images. No AI-generated imagery and no invented results.
- Keep the third-party license notices (GSAP, Lenis, React, React Bits, fonts, Babel).
- Before any public launch: written authorization from MARS, verified figures, and
  a privacy and minor-safeguarding review by qualified counsel.
