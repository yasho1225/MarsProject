import { faqs, links } from '../content.js';

const ways = [
  ['Be a student', 'You’re in grades 9 to 12 and curious about something. Apply for mentorship.', links.student, 'Apply as a student'],
  ['Be a mentor', 'You have research experience. Support students as they learn how it works, about 2 hours a month.', links.mentor, 'Become a mentor'],
  ['Start a chapter', 'Bring the MARS mission to your school or community.', links.chapter, 'Start a chapter']
];
const keep = q => q.split(/(one-on-one)/i).map((s, i) => i % 2 ? <span key={i} className="nowrap">{s}</span> : s);
export default function Join() {
  return <>
    <section className="join t-sun"><div className="wrap">
      <h1>There’s room in the garden.</h1>
      <p className="join-note">These links open the official Project MARS website. Students and mentors use the same page there.</p>
      <ul>{ways.map(([who, text, href, go]) => <li key={go}><h2>{who}</h2><p className="lead">{text}</p><a className="btn" href={href}>{go}</a></li>)}</ul>
      <p className="small">Under 18? Review the application and privacy details with a parent or guardian before you share personal information.</p>
    </div></section>
    <section className="faq t-cream" id="questions" aria-labelledby="faq-title"><div className="wrap">
      <div><h2 id="faq-title">Questions, answered.</h2><p>Have another?</p><p className="ask"><a href={links.email}>Email Project MARS</a><a href={links.faq}>Read the official FAQs</a></p></div>
      <div>{faqs.map(([q, a]) => <details key={q} name="faq"><summary><span>{keep(q)}</span></summary><p>{keep(a)}{q.startsWith('What about safety') && <> See the <a href={links.researchRules}>Society for Science rules</a>.</>}</p></details>)}</div>
    </div></section>
  </>;
}
