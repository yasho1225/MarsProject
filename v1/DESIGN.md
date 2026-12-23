# Project MARS — a research editorial

> **Version 1 colors.** This version keeps the original design and changes only its palette. One combination is used throughout: navy `#031634` and cream `#e8ddcb` alternate as the ground, and gold `#cdb380` is the only accent (softer navy `#1c2d49` for links). It comes from the no. 6 all-time top palette on COLOURlovers; that palette's teal is left out. There are no white sections. Each section swaps tokens at the end of `public/styles.css`. Color names further down describe the earlier palette.

Goal: help high school students understand the opportunity, choose a research path, explore fields and find related mentors, and apply via Project MARS's existing official forms.

## Art direction

Real research, within reach. A high-contrast graphite canvas and warm coral accent are inspired by the colors and circular shape of a real CC0 photograph of a human retina. The circular photograph echoes the MARS name without suggesting the organization researches the planet. Photo source and license are credited in the site and assets. No AI-generated imagery.

Typography uses self-hosted Manrope variable and Newsreader display faces, with OFL licenses bundled. Manrope headlines have clear scales and strong weight; Newsreader is reserved for the opening, sample questions, mission, program detail headings, and closing. Body is readable at 17–22px. The visual system uses neutral white/gray surfaces, rust as an accessible action color, and dark graphite bookends.

The real question explorer avoids nested panels; the selected field updates an illustrative question and related mentor names from the actual directory data. Counts and names are computed. The program catalog offers direct, open comparison on wide screens and a natural reading order on compact screens. The mission is an editorial two-column narrative with a stable left statement and normal-flow ordered process on the right. The directory, FAQs and participation pathways remain actionable.

## Motion

Lenis smooth scrolling and GSAP/ScrollTrigger provide a restrained opening reveal, gentle scroll-driven specimen magnification, and once-only React Bits AnimatedContent reveals as chapters and ordered steps enter view. Direct UI changes complete in 180–230ms; keyboard actions do not add decorative movement. Anchor navigation transfers focus after scroll. Motion preference changes are observed at runtime. Mobile retains natural scroll, no pinning/hijacking.

## Review standards

Impeccable Design, Awesome Design editorial guidance, UI UX Pro Max design-system CLI, Anthropic Frontend Design, and Emil Kowalski's design engineering guidelines informed revisions. The initial independent audit found an oversized typographic template; a subsequent audit rated the nested-panel draft 6.8/10. A second visual reviewer evaluated the new graphite/coral hero revision at 8.1/10 and asked for stronger editorial treatment below the fold, an integrated mobile hero, a stable question layout, and refined program navigation. These findings were used to iterate further.

## Asset provenance

Retina photograph: Mikael Häggström, CC0. Source scikit-image v0.25.2, cf. https://scikit-image.org/docs/stable/api/skimage.data.html#skimage.data.retina. Local font subsets from Google Fonts; bundled SIL OFL 1.1 licenses. No generative art or unverified mentor portraits.

## Validation

Build and syntax checks, palette contrast, font/resource checks, test on rendered desktop and responsive 390/768px harness, functional program tabs/disclosures and focus transfer, mentor search, topic matching, and FAQ. Not a comprehensive accessibility or physical-device audit; existing external forms are linked, not submitted.

## Final independent review

The independent reviewer scored the latest rendered revision 9.0/10 (unrounded aggregate 9.02): art direction 9.3, typography/hierarchy 9.2, UI craftsmanship/usability 9.0, responsive 9.1, motion implementation 8.5. Motion was reviewed from implementation rather than independent playback. Follow-up browser testing verified scroll-driven specimen transform, anchor focus and alignment, mobile disclosure positioning and closure, FAQ, topic filtering, and zero horizontal overflow at the tested mobile and tablet widths.

## Focused readability revision

Following user feedback on sections two and three, the explorer now uses compact horizontal sample-field controls, a prominent research question, and mentor names and the filter action grouped together on a single warm paper surface. The programs section exposes all three paths at once in three equal open columns on desktop, comparison rows on tablet, and a single reading column on phones; removed hidden tabs, duplicated headings and repeated application actions, without changing application destinations. Reused the established typography, palette and reduced-motion-aware motion system. Independent code review identified unequal desktop columns, disconnected mentor action, ambiguous sample fields and inconsistent metadata; addressed these in the revised layout. Reviewed browser renders and verified three explorer topic selections, filtered mentor navigation and focus, desktop equal columns and no horizontal overflow at the tested 320px, 390px and 768px widths. This was a targeted revision, not a new independent numerical rating.


## Editorial archive revision

After the readability-only revision was rejected as generic, an independent design critique identified the main issue: conventional UI-component styling lacked a distinct scientific identity. Reworked the two sections as continuous editorial spreads, rather than stacked cards. A warm paper reading surface pairs each sample research question with a real, attributed historical scientific plate. The field selector is a ruled text index, not a row of pills. The question and matching-mentor action share a continuous reading axis. The archive plates illustrate fields, not Project MARS results.

The programs section is a deep forest-ink catalog with open horizontal entries, consistent comparison columns, one action, and no redundant panels. It reflows into natural article order on narrow screens. The darker section is a deliberate new color decision, using a complementary muted green with the existing warm coral accent.

Applied framework principles: Impeccable Design's clear hierarchy and avoidance of generic UI patterns, Awesome Design's editorial art direction and visual rhythm, UI UX Pro Max's Swiss-modernist grid recommendation and contrast/interaction checklist, Frontend Design's cohesive distinctive palette and intentional typography, and Emil Kowalski's fast, non-disruptive interaction motion. Lenis provides smooth navigation, GSAP draws catalog rules on entry and animates field changes, and React Bits provides restrained scroll reveals. Reduced-motion and keyboard behavior are preserved. The checks cover the actual archive and forest foreground/background contrast pairs. No AI-generated imagery or fabricated research results.


## External design study and second art-direction iteration

Reference case studies: National Geographic / Gladeye, Into the Amazon (https://www.gladeye.com/work/into-the-amazon), for genuine scientific subject matter as a visual experience; IBM / GPJ, The Harmonic State (https://www.gpj.com/case-study/ibm-watson-creating-harmony-with-new-digital-activation/), for differentiated pathways; Google Arts & Culture Science Expeditions (https://artsandculture.google.com/project/expeditions-science), for grouped exhibits; Google DeepMind's visual identity case study (https://pim.dev/work/google-deepmind/), for context-specific visual systems; Apple Research (https://www.apple.com/ios/research-app/), for participant-first hierarchy. No interface, text, or proprietary assets were reproduced.

The research desk now separates the full-bleed, topic-specific archival stage from a warm readable inquiry panel. Selecting a field changes its exhibit, question, palette, and computed mentor options together. Large display typography follows the substantive question; the smaller heading explains the action. Program rows use the parallel verbs Learn, Investigate, Write, with actual program names and outcome details. A shared branching thread marks choices rather than a sequential curriculum; narrow devices use ordinary independent articles. Application and full-details actions remain official external destinations.

Independent rendered screenshot review: 8.8/10 overall (originality 8.4; art direction 9.0; hierarchy 9.1; usability 8.7; execution 8.8). It identified disconnected landscape art/caption, ambiguous route sequencing and potentially misleading publication language, and excessive program heading space. Revised the landscape exhibit alignment, changed Publish to Write, added clearly branching horizontal connectors, removed route line on mobile, compacted the title and moved the full-details action above the comparison.

Final independent rendered audit: 9.0/10 (unrounded 9.02). Originality 8.7, art direction 9.2, hierarchy/readability 9.2, usability 9.0, execution 9.0. Verified the revised exhibit caption (25px gap), the compact program heading and independent branching paths, Write rather than Publish, visible full-details action, and independent mobile articles. Parent browser checks confirmed no horizontal overflow at tested 320px and 390px widths, field-to-mentor filtering and focus, and settled catalog rules. Remaining tradeoffs: on phones the archival illustration follows the question and mentor action; landscape exhibits intentionally have more breathing room, and the program catalog prioritizes comparison over an elaborate immersive experience. Motion was checked by parent interactions and implementation, not independently replayed. This is not a claim of perfection or a comprehensive accessibility audit.

## Follow-up: reduced cognitive load

User feedback identified the explorer and program sections as overwhelming. The explorer now presents a single sample question, three field controls, one matching-mentor action, and a compact credited historical artifact. Matching mentor names are available in the linked filtered directory, rather than repeated in the explorer. Display type and exhibit height have been reduced, while readable body sizes and the topic-specific palette remain. The program catalog now exposes two columns (name and summary) rather than three; detailed skill outcomes are native, keyboard-accessible disclosures, with only one expanded at a time in supporting browsers. The shared CTA and official program detail link sit below the catalog. Decorative route markers and the duplicate comparison header were removed. This deliberately trades some at-a-glance detail for lower initial information density.

Local preview QA: desktop field switching, computed matching mentor count and filtered directory navigation; exclusive program disclosure; 320px and 390px phone-width previews without horizontal overflow; Enter-key disclosure activation; successful build, syntax and contrast tests. No new independent numerical rating was requested or assigned.

## Follow-up: calm program index

Replaced the green comparison catalog with a soft sage editorial index: one section heading, three concise program summaries, and a shared application action. Full program descriptions, time estimates where known, and skill outcomes remain in exclusive native disclosures. No other sections were redesigned. Checked desktop, 390px and 320px rendered widths, keyboard activation, exclusive selection, and contrast; no horizontal overflow at the tested sizes. The default view deliberately trades immediately visible detail for a much clearer scan.

## Independent legal-risk and usability audit (December 22, 2026)

An independent legal-risk reviewer identified unauthorized official-site appearance, direct application links into student-data collection without a visible MARS-specific privacy/guardian notice, incomplete distributed software license notices, directory matches that could imply current availability, self-reported impact figures/unsupported tax status, and missing safety guidance. Official MARS home, services, FAQ, mentor and chapter pages and public forms were checked, without submission. This remains an owner-only design concept; no claim of legal compliance, approval or immunity from suit.

Changes: visible independent-concept label and official-site links, metadata noindex and no-referrer (not access controls), scoped CSP, no direct form destinations, no mirrored personal mentor names, transparent local-only research field examples, self-reported metrics with home source, no verified nonprofit or tax-exemption claims, no publication/placement guarantees, and education/research-approval guidance. Privacy/accessibility/credits page documents application-provider separation, hosting caveat, guardian guidance, archival provenance, and license texts. Replaced the anonymous human retinal photo with non-human NOAA archival microscopy to avoid unnecessary medical-image privacy concerns; both archival and hero captions are credited. Preserved GSAP proprietary notices, locally deployed React/ReactDOM and Lenis MIT licenses, React Bits MIT + Commons Clause, font OFLs, and Babel build-tool license in repository. The site has no custom tracking, applicant data collection, account, payment or donation code. Links to official destinations open in the same tab. Keyboard anchor transitions are immediate, menu focus/reflow improved, control borders strengthened, focus target scroll margins added and compact-height sticky header disabled.

Reference sources: MARS https://projectmars.squarespace.com/ ; https://projectmars.squarespace.com/services ; https://projectmars.squarespace.com/faqs-3 ; https://projectmars.squarespace.com/team ; DOJ https://www.ada.gov/web-guidance/ ; FTC https://www.ftc.gov/business-guidance/resources/complying-coppa-frequently-asked-questions ; IRS https://www.irs.gov/charities-non-profits/search-for-tax-exempt-organizations ; Society for Science https://www.societyforscience.org/isef/international-rules/rules-for-all-projects/ ; GSAP https://gsap.com/standard-license/ ; upstream React license at tag v18.3.1, React Bits LICENSE.md and Babel license at tag v7.26.10 fetched from GitHub.

Before any public launch: obtain written authorization and brand/content/mentor publication permissions; verify legal entity and impact figures; review actual Google Forms privacy notices, data minimization, retention/deletion, consent and minor safeguarding with MARS leadership and qualified legal counsel. Verify public accessibility with assistive technology and actual devices. No automatic comprehensive compliance or legal assurance is implied.

## Research notebook art-direction refinement

Following the user's human-centric spatial UI direction, the opening now uses warm paper, matte rust and ink, a subtle low-contrast paper surface, and a real optical specimen rather than a default dark technology landing page. The explorer is a single editorial notebook spread: archival plate, field selector, example question, and one contextual starting-point note that updates with the selected field. No simulated AI, prompt box, unnecessary sliders, personal data input or fabricated research output was added. The program list stays calm and progressive-disclosure based. Motion is shorter and critical headline copy does not fade in; Lenis, GSAP ScrollTrigger and React Bits remain, with reduced support and keyboard behavior.

Independent code reviewer rated the notebook refinement 8.6/10 before final fixes, identifying home focus on hidden #top, potentially shifting explorer content, absent explorer nav, sticky-offset assumptions, long CTA text and repeated archival image. Fixed the home focus target, coalesced layout refreshes and stabilized desktop question/note height; shortened question/notes and CTA; added Explore navigation and hero link; computed pointer anchor offset based on actual header positioning. Diatom micrograph deliberately reused as the environment field's full image and the hero's circular crop to avoid introducing unverified media. Independent legal reviewer rechecked the corrected source and passed it for private review; no public legal compliance guarantee.

Final verification: live local desktop and 390/320px-width previews, visual inspection of notebook, program index and site notes, field selection and browser-local filtering, keyboard home focus on hero heading, keyboard program disclosure and mobile navigation, build and contrast checks. These are targeted browser and code checks, not a screen-reader, multi-device, comprehensive security or legal conformance certification.

## Mineral atlas revision
User rejected the prior color and generic layout. Rebuilt the visual system around deep mineral blue, glacier, white and citron; a full-bleed real diatom micrograph is the cover rather than a circular side illustration. Strong display typography is paired with readable prose, a single full-width impact strip, an interactive specimen atlas, an uncluttered three-row program index and a scroll-linked journey. The microscope framing is decorative, not a measurement. The image enlargement control directly modifies the selected specimen view and works by keyboard, touch or pointer. Field selection carries directly into directory context. No fabricated AI service or student-data intake.

Motion: actual Lenis drives native wheel smoothing, GSAP ScrollTrigger links hero image/aperture parallax and scale, horizontal page progress, specimen rail and mission route progress to scroll; React Bits AnimatedContent is used for chapter entries and journey steps. Native navigation, direct input, and reduced-motion fallbacks are retained. No forced scroll hijacking.

Independent source audit 8.8/10 initially, 9.1/10 after improving mid-size navigation, mobile pacing, hero value proposition, field-specific context and tactile specimen enlargement. Corrected the remaining short-viewport menu and figure semantics. The independent rating is source-level only. Parent browser verified rendered desktop appearance, actual changing scroll transforms, exclusive program disclosure, correct topic changes, keyboard enlargement and query context. Responsive rules and contrast checked in source; the mobile iframe render was not available in this turn. This revision preserves the prior privacy and licensing improvements and is not a claim of organization approval or comprehensive legal or accessibility compliance.

## Mission-first hero revision
Preserved the notebook variant as a separate public design preview. The atlas concept now leads with a direct headline, “Do real research. Before college.” Its first supporting sentence explicitly names high school students, STEM research, and virtual mentorship, with clear program discovery and official application destinations. The hero uses a stronger asymmetric archival image composition and a slightly shorter opening viewport. The mission section explicitly explains the organization's access goal and retains the scroll-linked research journey. Public previews remain clearly labeled independent concepts and not official MARS websites.

## Final combined editorial edition

Combine the notebook’s tactile editorial warmth and the atlas version’s mission-first clarity: warm paper (#f7f2e9), petrol ink (#19363c), copper action (#963e27), dark petrol (#143b43), and honey (#f2ce95). A single asymmetrical microscope image acts as the journal-cover focal point. The mission and free mentorship offer appear before the image credit in the reading order, then the program index, question/specimen explorer, journey, example fields and FAQs. Program details are progressively disclosed; the explorer presents one question and one artifact, with selectors first in the DOM so keyboard users select a topic before examining its result. A portrait-tablet breakpoint avoids tight headline wrapping. Retain Lenis smooth navigation, GSAP entrance and scroll-linked parallax, reading progress and journey tracing, and React Bits restrained content reveals; no scroll hijacking or perpetual text effects. Reduced-motion preferences disable animation.

UI/UX Pro Max CLI design-system and GSAP recommendations informed the final palette, density and animation settings; the other four requested design principles are carried forward from earlier documented reviews (standalone skill packages unavailable in this environment). Independent source-level review scored the new direction 9.0/10; hero document order and portrait tablet breakpoint addressed. Desktop browser tested program expansion, topic switch, image enlargement via keyboard and image loading; no full physical-device review.

## Program stack (current second section)

Three full-screen panels stack over each other as the page scrolls, one per program. Each holds the object a student works with, and it opens as the panel arrives: a research notebook, a science fair board, a journal paper. The headings and copy stay still. Native sticky positioning with Lenis smoothing and GSAP ScrollTrigger, after the idea of React Bits' ScrollStack. Short screens and reduced motion get the same content, already open, in normal scroll. The objects are illustrations; the questions on them are the site's sample questions, not student results.

Guided by Impeccable, Frontend Design, UI/UX Pro Max, Emil Kowalski's design skills and the Apple file in awesome-design-md: one authored moment, full-width color panels, motion that explains, no scroll lock.


## Independent review fixes, December 23, 2026

Reviewed at 7.6/10 before these fixes; not re-scored since. The opening now fits short windows, wide screens keep the two-line title, the photo credit is clickable, field search matches word starts, and the image enlargement control was removed because it cropped the image and could not pan.
