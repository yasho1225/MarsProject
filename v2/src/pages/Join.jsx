import { faqs, links } from '../content.js';

const ways = [
  ['Be a student', 'You’re in high school and curious about something. Apply for mentorship.', links.student, 'Apply as a student'],
  ['Be a mentor', 'You have research experience. Support students as they learn how it works.', links.mentor, 'Become a mentor'],
  ['Start a chapter', 'Bring the MARS mission to your school or community.', links.chapter, 'Start a chapter']
];
export default function Join() {
  return <>
    <section className="join t-sun"><div className="wrap">
      <h1>There’s room in the garden.</h1>
      <ul>{ways.map(([who, text, href, go]) => <li key={go}><h2>{who}</h2><p className="lead">{text}</p><a className="btn" href={href}>{go}</a></li>)}</ul>
      <p className="small">These links open the official Project MARS website, where you’ll find eligibility and current openings. Students and mentors use the same page there. Under 18? Review the application and privacy details with a parent or guardian before you share personal information.</p>
    </div></section>
    <section className="faq t-cream" id="questions" aria-labelledby="faq-title"><div className="wrap">
      <div><h2 id="faq-title">Questions, answered.</h2><p>Have another? <a href={links.email}>Email Project MARS</a> or read the <a href={links.faq}>official FAQs</a>.</p></div>
      <div>{faqs.map(([q, a]) => <details key={q} name="faq"><summary>{q}</summary><p>{a}{q.startsWith('What about safety') && <> See the <a href={links.researchRules}>Society for Science rules</a>.</>}</p></details>)}</div>
    </div></section>
  </>;
}
