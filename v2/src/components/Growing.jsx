import { Plant } from './Flora.jsx';
import { grow, useScenes } from '../motion.js';
import { steps } from '../content.js';

const headline = ['Plant a question.', 'A mentor steps in.', 'Let it grow.', 'Share what blooms.'];
// The same plant at four ages. Only the last two carry a flower.
const ages = [
  { h: 46, leaves: 2, size: 0, width: 5, leafScale: .5 },
  { h: 170, lean: 4, leaves: 4, size: 0, leafScale: .75 },
  { h: 260, lean: 5, leaves: 5, size: .5, width: 6 },
  { h: 290, lean: 5, leaves: 5, size: 1.15, width: 6 }
];
const roots = ['M150 392C148 410 154 424 149 446', 'M150 394C132 404 120 408 104 428', 'M150 394C168 404 180 408 198 426'];

/** How MARS works: four stages of one plant, side by side. */
export default function Growing() {
  const ref = useScenes((gsap, el) => el.querySelectorAll('.steps li').forEach((li, i) => {
    const tl = gsap.timeline({ scrollTrigger: { trigger: li, start: 'top 75%', once: true } });
    grow(tl, li.querySelector('.plant'), innerWidth < 1000 ? 0 : i * .25, 1.1);
  }));
  return <section className="growing t-cream" id="how" aria-labelledby="how-title" ref={ref}>
    <h2 id="how-title" className="wrap">From a question to your own research.</h2>
    <ol className="steps">{steps.map((s, i) => <li key={s.title}>
      <div className="stage" aria-hidden="true"><svg viewBox="0 0 300 460" preserveAspectRatio="xMidYMax meet">
        <rect x="-900" y="380" width="2100" height="90" fill="#153d2e" />
        <g fill="none" stroke="#b9cbb4" strokeWidth="3" strokeLinecap="round">{roots.slice(0, i ? 3 : 1).map(d => <path key={d} d={d} />)}</g>
        {i > 0 && <path d={`M168 384V${[0, 190, 150, 150][i]}`} stroke="#a89878" strokeWidth="7" strokeLinecap="round" />}
        <Plant x={150} base={388} kind="poppy" {...ages[i]} />
        {i > 0 && <path d="M144 292C152 286 164 286 173 291" fill="none" stroke="#6278bb" strokeWidth="4" strokeLinecap="round" />}
        <ellipse cx="150" cy="390" rx="11" ry="8" fill="#e8cf86" />
      </svg></div>
      <div className="step-text"><h3>{headline[i]}</h3><p><b>{s.title}</b> {s.desc}</p><p>{s.note}</p></div>
    </li>)}</ol>
  </section>;
}
