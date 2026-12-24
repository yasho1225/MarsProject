import { Out } from './parts.jsx';
import { links } from './content.js';
export default function Notes() {
  return (
    <main className="notes">
      <p><a href="index.html">Back to Project MARS</a></p>
      <h1>About this preview</h1>
      <h2>What this is</h2>
      <p>An independent design concept by BotWeb. It is not the official Project MARS website and is not endorsed by Project MARS. The official site is <Out href={links.official}>projectmars.squarespace.com</Out>.</p>
      <h2>Where the facts come from</h2>
      <p>Programs, eligibility, mentors and figures come from the <Out href={links.services}>services</Out>, <Out href={links.mentors}>mentors</Out> and <Out href={links.faq}>FAQ</Out> pages of the official site and from its application forms, read on 23 December 2026. The counts of 150+ researchers, 40+ recruitment hubs and 32 states are published by Project MARS and were not independently verified.</p>
      <p>Mentor descriptions are plain-language summaries of their published profiles, not quotations. The questions sticking out of the folders at the top are our wording of topics those mentors have worked on. The answers on the sample form are made up.</p>
      <p>Student researchers should also read the <Out href={links.rules}>international science fair rules</Out> before starting an experiment.</p>
      <h2>Privacy</h2>
      <p>This site has no accounts, analytics, cookies or forms. Application links open Google Forms run by Project MARS, which collect the details you enter there.</p>
      <h2>Accessibility</h2>
      <p>The site works with a keyboard and a screen reader. If your device is set to reduce motion, the folders still close up into the row of tabs as you scroll, and the other animations are off.</p>
      <h2>Credits</h2>
      <p>Typefaces: <a href="fonts/funnel-display-OFL.txt">Funnel Display</a> and <a href="fonts/funnel-sans-OFL.txt">Funnel Sans</a>, and <a href="fonts/nanum-pen-OFL.txt">Nanum Pen Script</a> for the handwriting, SIL Open Font License. Built with <a href="licenses/react.txt">React</a>, <a href="licenses/lenis.txt">Lenis</a>, <Out href="https://gsap.com/community/standard-license/">GSAP</Out>, <a href="licenses/motion.txt">Motion</a>, and SplitText and Stack from <a href="licenses/react-bits.txt">React Bits</a>. There are no stock images.</p>
    </main>
  );
}
