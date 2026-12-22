import { faqs, links } from '../content.js';
import { Closing } from '../components/Layout.jsx';
import { tidy } from '../components/tidy.jsx';

const groups = [['Before you apply', [0, 5, 1]], ['Working with a mentor', [3, 2]], ['Publishing and safety', [4, 6]], ['Beyond research', [7]]];

export default function Faq() {
  return <>
    <section className="top top-peach"><div className="wrap"><h1>Questions, answered.</h1><p className="lead">What students and parents usually want to know first.</p></div></section>
    {groups.map(([name, ids]) => <section key={name} className="wrap two faq" aria-labelledby={`g${ids[0]}`}>
      <h2 id={`g${ids[0]}`}>{name}</h2>
      <dl className="qa">{ids.map(i => <div key={i}><dt>{tidy(faqs[i][0])}</dt><dd>{tidy(faqs[i][1])}{i === 6 && <> See the <a href={links.researchRules}>Society for Science rules for projects</a>.</>}{i === 7 && <> <a href="involved.html">See ways to get involved</a>.</>}</dd></div>)}</dl>
    </section>)}
    <Closing title="Still have a question?"><><a href={links.email}>Email Project MARS</a> or read the <a href={links.faq}>official FAQs</a>. When you’re ready, apply on the official site.</></Closing>
  </>;
}
