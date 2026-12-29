# Independent reviews

Each review was done by a reviewer that had not built the site, looking at the rendered pages in Chromium with the Playwright CLI. Scores are theirs. The target in the brief was 9.5, and neither site reached it.

## Current sites, 29 December 2026

Daybreak got a different layout for each inner page, and Look closer was cut to three colors. A new reviewer then did three rounds, with fixes in between.

| | Daybreak 1 | 2 | 3 | Look closer 1 | 2 | 3 |
|---|---|---|---|---|---|---|
| **Overall** | 8.0 | 8.4 | **8.5** | 7.6 | 7.6 | **8.2** |
| First-screen clarity | 8.5 | 8.5 | 8.5 | 9 | 8 | 9 |
| Motion | 8.5 | 8.5 | 8.5 | 7.5 | 8 | 8 |
| Visual quality | 8.5 | 8.5 | 8.5 | 7.5 | 7.5 | 8 |
| Typography | 8 | 8 | 8 | 8 | 7.5 | 8 |
| Layout | 8 | 8.5 | 8.5 | 7.5 | 7 | 8 |
| Color | 8 | 8.5 | 8.5 | 8 | 8.5 | 8.5 |
| Copy | 8.5 | 8.5 | 8.5 | 8.5 | 8.5 | 8.5 |
| Mobile | 7 | 8 | 8 | 8 | 8 | 8 |
| Usability | 7 | 8.5 | 8.5 | 8.5 | 8.5 | 8.5 |
| Accessibility | 8 | 8.5 | 8.5 | 8.5 | 8 | 8.5 |

Its verdict: the Daybreak pages can be told apart at a glance and are still one site, and Look closer is restrained without being dull. Seven small points from round 3 were worked on afterwards and not scored again. One is left: at 1024 px wide, one mentor filter in Daybreak stands on a second line.

### Later the same day: "How a project works" in Look closer

The six stacking layers were replaced by one landscape with all six steps below it. Another reviewer looked at this section only: 7.5, with the client's complaint solved. Its six points were then worked on (step numbers, gaps in the line, a shorter photo on low windows, a calm version for reduced motion, credit on one line, line breaks), and the same reviewer scored it again: **8.5**. Three small faults from that round (the line drew too late, small numbers on large screens, the last bar 10 px short) were fixed afterwards. Step text is still five short lines at 1280 px. The scores above are for the version with the stacking layers.

## The versions before, 28 December 2026

Another reviewer, two rounds, so these scores are not on the same scale as the ones above. The same reviewer did the second round after the fixes.

| | Look closer, round 1 | round 2 | Daybreak, round 1 | round 2 |
|---|---|---|---|---|
| **Overall** | 7.4 | **8.7** | 8.6 | **9.0** |
| First-screen clarity | 5.5 to 9.2 | 9.0 | 9.0 | 9.1 |
| Motion serves the message | 8.3 | 8.9 | 8.6 | 9.0 |
| Visual quality | 8.5 | 8.6 | 8.9 | 9.0 |
| Typography | 8.6 | 8.8 | 8.5 | 8.8 |
| Layout | 7.8 | 8.4 | 8.2 | 8.7 |
| Copy | 8.7 | 9.0 | 9.0 | 9.1 |
| Mobile | 8.2 | 8.5 | 8.2 | 8.9 |
| Usability | 7.9 | 8.5 | 8.4 | 8.9 |
| Accessibility | 8.4 | 8.5 | 8.4 | 8.7 |

Fixed after round 1: the mountain covered the headline on short windows, the layers left the screen one over the other, the phone menu of Daybreak did not cover the page, and there was a stretch without text after its first screen.

Fixed after round 2, not scored again: the menu over the first screen on short windows, 320 px phones, text on the bright edge of the planet, small text in the programs and mentors sections, photo credits that were hard to read, and "Read less" on the mentor biographies.

What the reviewer says is between these sites and 9.5: the second half of each home page is clean but conventional.

## Earlier versions

The first Look closer (a zoom from orbit to pebbles) ended at 8.0. The dropped site, Marked up, ended at 7.9.

## Checked by script

`npm test` opens every page of both sites at 360, 390, 768, 1280, 1440 and 1920 px. It looks for script errors, sideways scrolling, dead internal links and axe-core findings for WCAG 2.2 A and AA. Both sites pass. Axe finds only part of all accessibility problems.

## Not tested

Real phones, Safari, Firefox and screen readers. Smoothness was judged on a machine without a graphics card. Google Forms were opened, and no form was submitted.
