import { faqs, links, steps } from '../content.js';
import { useScenes } from '../motion.js';

const ways = [
  ['I’m a high school student', 'Apply for mentorship. No research experience needed.', links.student, 'Apply as a student'],
  ['I have research experience', 'Mentor students as they learn how research works.', links.mentor, 'Become a mentor'],
  ['I want MARS at my school', 'Start a chapter at your school or in your community.', links.chapter, 'Start a chapter']
];
/** A line that draws itself past each step, from tangle to straight. */
function Path() {
  const ref = useScenes((gsap, el) => {
    gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: el.querySelector('ol'), start: 'top 70%', end: 'bottom 65%', scrub: .4 } })
      .fromTo('.path-line path', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: .38 })
      .from('.path-line i', { scaleY: 0, duration: .62 });
    gsap.utils.toArray('.path li').forEach(li => gsap.from(li, { opacity: .3, ease: 'none', scrollTrigger: { trigger: li, start: 'top 75%', end: 'top 55%', scrub: true } }));
  });
  return <section className="path t-paper" ref={ref} aria-labelledby="path-title"><div className="wrap">
    <h2 id="path-title">What happens when you join</h2>
    <div className="path-body">
      <div className="path-line" aria-hidden="true"><svg viewBox="0 0 200 300"><path pathLength="1" d="M20 20C90-10 190 20 180 85S60 160 30 105 90 20 135 70 150 200 80 205 10 130 60 115 100 210 100 300" /></svg><i /></div>
      <ol>{steps.map(s => <li key={s.word}><p className="path-word">{s.word}</p><h3>{s.title}</h3><p>{s.desc}</p><p>{s.note}</p></li>)}</ol>
    </div>
  </div></section>;
}
export default function Join() {
  return <>
    <section className="join t-coral"><div className="wrap">
      <h1>Come do research.</h1>
      <ul>{ways.map(([who, text, href, go]) => <li key={go}><h2>{who}</h2><p>{text}</p><a className="btn" href={href}>{go}</a></li>)}</ul>
      <p className="small">These links open the official Project MARS website, where you’ll find eligibility and current openings. Students and mentors use the same page there. Under 18? Review the application and privacy details with a parent or guardian before you share personal information.</p>
    </div></section>
    <Path />
    <section className="faq t-sky" id="questions" aria-labelledby="faq-title"><div className="wrap">
      <div><h2 id="faq-title">Good questions</h2><p>Have another? <a href={links.email}>Email Project MARS</a> or read the <a href={links.faq}>official FAQs</a>.</p></div>
      <div>{faqs.map(([q, a]) => <details key={q} name="faq"><summary>{q}</summary><p>{a}{q.startsWith('What about safety') && <> See the <a href={links.researchRules}>Society for Science rules</a>.</>}</p></details>)}</div>
    </div></section>
  </>;
}
