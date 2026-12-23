import { faqs, links } from '../content.js';
const ways = [
  ['Be a student', 'You’re in high school and curious about something.', links.student, 'Apply as a student'],
  ['Be a mentor', 'You have research experience and want to pass it on.', links.mentor, 'Become a mentor'],
  ['Start a chapter', 'Bring Project MARS to your school or community.', links.chapter, 'Start a chapter']
];
export default function Join() {
  return <>
    <section className="join">
      <h1>Take part.</h1>
      <ul>{ways.map(([who, text, href, go]) => <li key={who}><h2>{who}</h2><p>{text}</p><a className="btn" href={href}>{go}</a></li>)}</ul>
      <p className="note">These links open the official Project MARS website, where you’ll find eligibility and current openings. Under 18? Review the application and privacy details with a parent or guardian before you share personal information.</p>
    </section>
    <section className="faq grey" id="faq" aria-labelledby="faq-title">
      <div><h2 id="faq-title">Good to know.</h2><p>Have another question? <a href={links.email}>Email Project MARS</a> or read the <a href={links.faq}>official FAQs</a>.</p></div>
      <div>{faqs.map(([q, a]) => <details key={q} name="faq"><summary>{q}</summary><p>{a}{q.startsWith('What about safety') && <> See the <a href={links.researchRules}>Society for Science rules</a>.</>}</p></details>)}</div>
    </section>
  </>;
}
