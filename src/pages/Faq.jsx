import { faqs, links } from '../content.js';
import { gsap, useScene } from '../lib/motion.js';
import VariableProximity from '../components/react-bits/VariableProximity.jsx';

const groups = [['Before you apply', [0, 1, 5]], ['Working with a mentor', [2, 3]], ['Publishing and safety', [4, 6]], ['Beyond research', [7]]];

export default function Faq() {
  const ref = useScene(root => {
    // Rules draw as each answer arrives, marking the reader's place. Text never moves.
    root.querySelectorAll('.qa').forEach(el => gsap.fromTo(el, { '--rule': 0 }, { '--rule': 1, ease: 'none', scrollTrigger: { trigger: el, start: 'top 90%', end: 'top 55%', scrub: 0.4 } }));
  });
  return <div className="t-patina" data-bar="patina" ref={ref}>
    <header className="faq-hero">
      <h1><VariableProximity label="Questions, answered." fromFontVariationSettings="'wght' 560, 'wdth' 72" toFontVariationSettings="'wght' 820, 'wdth' 108" radius={210} falloff="gaussian" /></h1>
      <p>What to know before applying.</p>
    </header>
    {groups.map(([name, ids]) => <section className="faq-group" key={name} aria-labelledby={`g${ids[0]}`}>
      <h2 id={`g${ids[0]}`}>{name}</h2>
      <div>{ids.map(i => <article className="qa" key={i}><h3 className="question">{faqs[i][0]}</h3><p>{faqs[i][1]}{i === 6 && <> See the <a href={links.researchRules}>Society for Science rules for projects</a>.</>}{i === 7 && <> <a href="involved.html">See ways to get involved</a>.</>}</p></article>)}</div>
    </section>)}
    <section className="faq-end" aria-labelledby="faq-contact"><h2 id="faq-contact" className="question">Something else?</h2><p><a className="btn" href={links.email}>Contact Project MARS</a><a className="link" href={links.faq}>Read the official FAQs</a></p></section>
  </div>;
}
