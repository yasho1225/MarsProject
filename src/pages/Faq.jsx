import { faqs, links } from '../content.js';
import { Closing } from '../components/Layout.jsx';

export default function Faq() {
  return <>
    <section className="top faq t-white"><div className="wrap">
      <div className="faq-side"><h1>Questions, answered.</h1><p>Still not sure? <a href={links.email}>Email Project MARS</a> or read the <a href={links.faq}>official FAQs</a>.</p></div>
      <div className="faq-list">{faqs.map(([q, a], i) => <details key={q} open={i === 0}><summary>{q}</summary><p>{a}{q.startsWith('What about safety') && <> See the <a href={links.researchRules}>Society for Science rules</a>.</>}</p></details>)}</div>
    </div></section>
    <Closing tone="t-terra" title="Ready when you are." />
  </>;
}
