import { links } from '../content';
import { Top } from '../parts';

export function Privacy() {
  return (
    <>
      <Top lines={['Privacy', 'and credits']} />
      <section className="faq" data-ground="white">
        <h2>The details</h2>
        <div>
          <article><h3>What this site collects</h3><div><p>Nothing. It has no cookies, analytics, accounts or forms of its own.</p></div></article>
          <article><h3>When you apply</h3><div><p>Applications are Google Forms run by Project MARS. What you type goes to them and to Google. If you’re under 18, ask a parent or guardian to read the form with you. Don’t include health details or other private information.</p></div></article>
          <article><h3>To see or delete your information</h3><div><p>Email <a href={links.email}>med.assoc.research.science@gmail.com</a>.</p></div></article>
          <article><h3>Names on this site</h3><div><p>Mentors are listed by first name, and the team by first name and initial. There are no photos of students.</p></div></article>
          <article><h3>Accessibility</h3><div><p>The site works with a keyboard and a screen reader, and it follows your device’s reduced-motion setting. If something doesn’t work for you, please email.</p></div></article>
          <article><h3>Type and code</h3><div><p>Set in Libre Caslon Condensed and Schibsted Grotesk, both under the SIL Open Font License. Built with React, GSAP, Lenis and React Bits.</p></div></article>
        </div>
      </section>
    </>
  );
}
