import { Plant } from './Flora.jsx';
import { grow, useScenes } from '../motion.js';
import { steps } from '../content.js';

// The same plant at four ages, one per step.
const ages = [
  { h: 52, leaves: 0, tip: 1, size: 0 },
  { h: 124, leaves: 2, tip: .9, size: 0 },
  { h: 176, leaves: 4, size: .42 },
  { h: 196, leaves: 4, size: 1.12 }
];

/** How MARS works: one plant, four steps, one line of text each. */
export default function Growing() {
  const ref = useScenes((gsap, el) => el.querySelectorAll('.steps li').forEach((li, i) => {
    const tl = gsap.timeline({ scrollTrigger: { trigger: li, start: 'top 75%', once: true } });
    grow(tl, li.querySelector('.plant'), innerWidth < 900 ? 0 : i * .3, 1.1);
  }));
  return <section className="growing t-cream" id="how" aria-labelledby="how-title" ref={ref}><div className="wrap">
    <h2 id="how-title">From a question to your own research.</h2>
    <ol className="steps">{steps.map((s, i) => <li key={s.title}>
      <div className="stage" aria-hidden="true"><svg viewBox="0 0 220 280" preserveAspectRatio="xMidYMax meet"><Plant x={110} base={282} kind="poppy" width={7} leafScale={1.35} {...ages[i]} /></svg></div>
      <div className="step-text"><h3>{s.title}</h3><p>{s.short}</p></div>
    </li>)}</ol>
  </div></section>;
}
