import { links } from '../content.js';
export default function Notes() {
  return <div className="notes t-cream"><div className="wrap">
    <header><h1>Privacy, accessibility and credits.</h1><p>Information about this independent website preview. Last updated December 23, 2026.</p></header>
    <section aria-labelledby="status"><h2 id="status">About this preview</h2><div><p>This is an independent design concept by BotWeb, not the official website of the Medical Association of Research and Science. Organizational endorsement of this design concept has not been verified. The organization’s current <a href={links.official}>official website</a>, <a href={links.services}>program details</a> and <a href={links.faq}>FAQs</a> are the sources for the program information. Impact figures are the organization’s own reported figures and were not independently verified; eligibility, availability and participation conditions should be confirmed with MARS.</p></div></section>
    <section aria-labelledby="privacy"><h2 id="privacy">Privacy and student information</h2><div><p>This preview is for high school students aged 13 and older (or older where the age of digital consent is higher), their families and adult reviewers. It has no accounts, forms, payments, donations or analytics. The company hosting this preview may log basic technical data, such as your IP address.</p><p>Application links take you to the organization’s separate website, where application forms may be hosted by Google. Those services handle their own information, including school, contact and availability details. Their privacy practices are not controlled or verified by this preview. If you are under 18, review the application and consent requirements with a parent or guardian before sharing personal data. Ask MARS about data use, retention, access and any guardian permission or safeguarding requirements before applying.</p></div></section>
    <section aria-labelledby="safety"><h2 id="safety">Research and participation</h2><div><p>The information and sample questions are for education, not medical advice, professional credentials or authorization to conduct research. No publication, award, admission or mentor placement is guaranteed. Before beginning research involving human participants, animals, sensitive data or hazardous materials, obtain applicable approvals, consent and supervision from the relevant school, institution or fair. See the <a href={links.researchRules}>Society for Science rules for projects</a>.</p></div></section>
    <section aria-labelledby="accessibility"><h2 id="accessibility">Accessibility</h2><div><p>The preview is designed with readable contrast, keyboard navigation, responsive layouts and reduced-motion support. This is not a formal WCAG conformance certification. If you encounter a barrier or need an alternative format, use the contact information on the official MARS website for program information. For a problem with this preview, tell the person at BotWeb who shared it with you.</p></div></section>
    <section aria-labelledby="credits"><h2 id="credits">Credits</h2><div>
      <p>The plants, notebook, science fair board and paper are original drawings made in code for this design. They show a sample question, not student work or results. They are decorative and are not accurate botanical records.</p>
      <ul>
        <li><a href="licenses/react.txt">React, MIT license</a></li>
        <li><a href="licenses/lenis.txt">Lenis, MIT license</a></li>
        <li><a href="licenses/motion.txt">Motion, MIT license</a></li>
        <li><a href="https://gsap.com/community/standard-license/">GSAP and ScrollTrigger, GSAP standard license</a></li>
        <li><a href="licenses/react-bits.txt">ScrollReveal by David Haz, React Bits, MIT with Commons Clause</a></li>
        <li><a href="fonts/young-serif-OFL.txt">Young Serif, SIL Open Font License 1.1</a></li>
        <li><a href="fonts/figtree-OFL.txt">Figtree, SIL Open Font License 1.1</a></li>
      </ul></div></section>
  </div></div>;
}
