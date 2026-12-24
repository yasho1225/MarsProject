import { faqs, links } from '../content.js';
import { Plant } from '../components/Flora.jsx';
import { grow, useScenes } from '../motion.js';

// A full bed with one gap in it, where something new is coming up.
const bed = [[70, 300, -16, 'allium', 1.05], [180, 215, 10, 'daisy', .95], [290, 330, 12, 'poppy', 1.2], [540, 250, -10, 'cosmos', 1.05, 'cornflower'], [650, 320, 14, 'tulip', 1.15]];

const ways = [
  ['Be a student', 'You’re in grades 9 to 12 and curious about something. Apply for mentorship.', links.student, 'Apply as a student'],
  ['Be a mentor', 'You have research experience. Support students as they learn how it works, about 2 hours a month.', links.mentor, 'Become a mentor'],
  ['Start a chapter', 'Bring the MARS mission to your school or community.', links.chapter, 'Start a chapter']
];
const keep = q => q.split(/(one-on-one)/i).map((s, i) => i % 2 ? <span key={i} className="nowrap">{s}</span> : s);
export default function Join() {
  const ref = useScenes((gsap, el) => { const tl = gsap.timeline(); el.querySelectorAll('.bed .plant').forEach((p, i) => grow(tl, p, i === 5 ? .9 : i * .06, 1.15)); });
  return <>
    <section className="join t-sun" ref={ref}><div className="wrap">
      <div className="join-top"><div><h1>There’s room in the garden.</h1>
      <p className="join-note">These links open the official Project MARS website.</p></div>
        <svg className="bed" viewBox="0 0 730 430" preserveAspectRatio="xMaxYMax meet" aria-hidden="true">{bed.map(([x, h, lean, kind, size, tint], i) => <Plant key={x} x={x} base={432} h={h} lean={lean} kind={kind} tint={tint} size={size} leaves={4} width={6} green={i % 2 ? '#437742' : '#345532'} />)}<Plant x={415} base={432} h={64} size={0} leaves={2} leafScale={1.5} width={6} /></svg></div>
      <ul>{ways.map(([who, text, href, go]) => <li key={go}><h2>{who}</h2><p className="lead">{text}</p><a className="btn" href={href}>{go}<span className="sr">, on the official Project MARS website</span></a></li>)}</ul>
      <p className="small">Under 18? Review the application and privacy details with a parent or guardian before you share personal information.</p>
    </div></section>
    <section className="faq t-cream" id="questions" aria-labelledby="faq-title"><div className="wrap">
      <div><h2 id="faq-title">Questions, answered.</h2><p>Have another?</p><p className="ask"><a href={links.email}>Email Project MARS</a><a href={links.faq}>Read the official FAQs</a></p></div>
      <div>{faqs.map(([q, a]) => <details key={q} name="faq"><summary><span>{keep(q)}</span></summary><p>{keep(a)}{q.startsWith('What about safety') && <> See the <a href={links.researchRules}>Society for Science rules</a>.</>}</p></details>)}</div>
    </div></section>
  </>;
}
