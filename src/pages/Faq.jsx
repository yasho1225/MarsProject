import { faqs, links } from '../content.js';
import { Closing } from '../components/Layout.jsx';
import { Mark } from '../components/Pen.jsx';

export default function Faq() {
  return <>
    <section className="faq t-paper"><div className="wrap">
      <div data-in><h1><Mark at={.4}>Good</Mark> questions.</h1><p className="lead">Have another? <a href={links.email}>Email Project MARS</a> or read the <a href={links.faq}>official FAQs</a>.</p></div>
      <dl>{faqs.map(([q, a]) => <div key={q}><dt>{q}</dt><dd>{a}{q.startsWith('What about safety') && <> See the <a href={links.researchRules}>Society for Science rules</a>.</>}</dd></div>)}</dl>
    </div></section>
    <Closing tone="t-legal">Now ask <Mark at={.3}>yours.</Mark></Closing>
  </>;
}
