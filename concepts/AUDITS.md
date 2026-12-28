# Independent reviews

Each round was done by a reviewer that had not built the site, looking at the rendered pages in Chromium with Playwright. New reviewers did rounds one, two and three. The round three reviewers also did the recheck. Scores are theirs. The target in the brief was 9.5, and neither site reached it.

Weights: aesthetic 20, originality 15, motion 15, typography, mission clarity, science, mobile and accessibility, technical 10 each.

| | Round 1 | Round 2 | Round 3 | Recheck |
|---|---|---|---|---|
| Look closer | 7.6 | 7.8 | 7.9, later corrected to 8.0 | 8.0 |
| Marked up | 7.8 | 7.8 | 7.8 | 7.9 |

## Recheck by category

| | Look closer | Marked up |
|---|---|---|
| Aesthetic | 8.2 | 8 |
| Originality | 8.5 | 8 |
| Motion | 8.0 | 7.5 |
| Typography | 7.0 | 8 |
| Mission clarity | 9.0 | 9 |
| Science | 9.0 | 8 |
| Mobile and accessibility | 6.5 | 7 |
| Technical | 7.0 | 8 |

## Fixed after the recheck, not scored again

- Look closer: the first zoom text was squeezed on phones, the first screen in landscape on phones had no mission line, the scale bar was wrong while two scales were on screen, the measured size reset after coming back, and the Read and Plan texts now change with their pictures.
- Marked up: a heading was cut by the paper on phones, weeks lit up too early on phones, the worm crawled out of its plate, one nerve cell caption was wrong at setting 6, the drawn papers now carry readable text, and they stay side by side on tablets.

The reviewers expected these fixes to bring about 8.3 and 8.2. That is their estimate, not a score.

## What they said would lift each site further

- Look closer: one real student project, shown from question to result, with permission. Pictures on the Mentors and Join pages.
- Marked up: the pen doing more on the inner pages, and one mentor page at the scale of the dark nerve cell band.

## Checked by script

`npm test` opens every page of both sites at 360, 390, 768, 1280, 1440 and 1920 px. It looks for script errors, sideways scrolling, dead internal links and axe-core findings for WCAG 2.2 A and AA. Both sites pass. Axe finds only part of all accessibility problems.

## Not tested

Real phones, Safari, Firefox and screen readers. Smoothness was judged on a machine without a graphics card. Google Forms were opened, and no form was submitted.
