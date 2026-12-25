# Project MARS: three website directions

Three independent sites built from one set of verified facts. The existing site at the root of this repository is unchanged.

| | `cinematic/` (Version 1) | `editorial/` (Version 2) | `connective/` (Version 3, a sister to Version 1) |
|---|---|---|---|
| Idea | Biologists stain a slide to see it. Images take their colour like dye spreading through tissue. | A visitor finishes a sentence, and the real program schedule draws itself underneath. | Connective tissue holds a body together, as Project MARS does for students and research. Slides are framed like landscapes. |
| Imagery | Photographs of real stained slides | None. Every graphic is drawn from published information. | Photographs of real stained slides, mostly connective tissue |
| Type | Hedvig Letters Serif, Figtree | Mona Sans (variable width), Source Serif 4 | Marcellus, Instrument Sans |
| Colour | Taken from the stains: lilac, violet, eosin pink, teal | Six flat colours, one for each kind of research work | Taken from collagen: coral, apricot, wine |
| Motion | Dye, focus, magnification, depth | Type width, pouring bands, rows that travel, colour wipes | Fibers that part, an arch that draws itself, a sideways walk, a drawn thread |

## Run

Node 22.6 or newer.

```sh
cd sites
npm install
npm run dev:cinematic      # or dev:editorial, dev:connective
npm run build              # all sites, prerendered, in out/
npm test                   # opens every page of the build in Chromium
npm run build:preview      # one-page build with # routes, marked noindex
```

`SITE_URL=https://example.org npm run build` adds canonical links, absolute social images and a sitemap. The output is static and runs on any free static host (GitHub Pages, Cloudflare Pages, Netlify). For a project subfolder, also set `SITE_BASE=/folder/`.

`npm test` needs Chromium. Set `CHROMIUM=/path/to/chrome` if it is not found.

## Where things are

- `shared/content.ts`: every fact, link and word that describes the organization. Edit once, every site changes.
- `shared/router.tsx`, `shared/smooth.ts`: routing, Lenis and GSAP setup.
- `cinematic/src/Stain.tsx`: the WebGL dye effect. Without WebGL, or with reduced motion, the plain photograph shows.
- `editorial/src/bands.tsx`: turns the published schedules into the band drawings.
- `connective/src/Strands.tsx`: the WebGL curtain of fibers, with the same still fallback.
- `shared/reactbits/`, `editorial/src/reactbits/`: components from React Bits (MIT with Commons Clause, see `shared/REACT-BITS-LICENSE.md`).

## Confirm before launch

1. **Pod dates.** The student form says the next pod cycle starts in August 2026, which has passed. The sites say to check the form.
2. **Tax status.** The official FAQ says 501(c)(3). That was not independently verified, so the sites say "nonprofit" only.
3. **Figures.** 150+ researchers, 40+ hubs and 32 states are self-reported on the official home page.
4. **Mentor list.** The student form offers Sarah, Fiza, Kateryna and Jiayi. The mentor page lists nine people and no Jiayi.
5. **Executive Council form.** The official page mentions a form but does not link it. The sites use email instead.
6. **Donations.** The official FAQ mentions a donations page that does not exist, so it is left out.
7. **Consent.** Mentors, team members and ambassadors are named as on the official site. Some may be minors. Ask them before launch.
8. **Preview notice.** The footers say "Design preview, not the official website". Remove it when a version is approved.

## Licences

Slide photographs: Bioscience Image Library by Fayette Reynolds and the National Cancer Institute, Unsplash License, listed with links on the Privacy and credits page. Fonts: SIL Open Font License. GSAP: standard no-charge licence. Lenis and React: MIT. Licence texts ship in `out/*/licenses/`.

## Independent review

A separate reviewer, who did not build the sites, opened Versions 1 and 2 in a real browser three times and scored them out of 10. The scale was strict: 9.5 means award-winning.

| Round | Version 1 | Version 2 | Main findings, all fixed afterwards unless noted |
|---|---|---|---|
| 1 | 7.9 | 8.3 | Overlapping text on phones, unfinished dye effect, visible photo edges in the lens, heavy images, quiet middle and ending in Version 2 |
| 2 | 8.3 | 8.6 | Transparent header after closing the phone menu, week scene resting between weeks, weeks hidden behind buttons |
| 3 | 8.6 | 8.6 | Colliding numbers on phones, banner strip, images loaded too early, reduced-motion layout |

Version 3 was reviewed separately, twice. It scored 7.9 and then 8.4, with Version 1 at 8.3 on the same scale. The first round found an arch cropped on phones, similar openings on the inner pages and colliding captions. The second found crowded tab labels, text-only stretches and vague headings. All were fixed. The last fixes were checked with screenshots and `npm test`, but were not scored again.

For Versions 1 and 2, the fixes after round 3 were checked with screenshots and `npm test`, but were not scored again. The reviewer's main remaining limit is content: no version shows real student work, because none was available to use.
