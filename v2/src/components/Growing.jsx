import { Plant } from './Flora.jsx';
import { grow, useScenes } from '../motion.js';
import { steps } from '../content.js';

const headline = ['Plant a question.', 'A mentor steps in.', 'Let it grow.', 'Share what blooms.'];
const G = 286; // ground line
// Four moments of one plant. `far` is the pale row behind it; the last plant is always the one the story follows.
const scenes = [
  { far: [[48, 150, -8, 'lavender', .6], [256, 128, 8, 'daisy', .5]], near: [{ x: 150, h: 78, leaves: 2, size: 0, width: 7, leafScale: 1.25 }] },
  { far: [[34, 176, -6, 'daisy', .55], [196, 96, 6, 'daisy', .45], [280, 120, 6, 'lavender', .55]], near: [{ x: 112, h: 142, lean: 4, leaves: 4, size: 0, width: 7, leafScale: 1.15 }] },
  { far: [[62, 170, -8, 'lavender', .7], [246, 190, 8, 'daisy', .55]], near: [{ x: 150, h: 196, lean: 5, leaves: 5, size: .85, width: 7.5, leafScale: 1.15 }] },
  { far: [[30, 200, -8, 'lavender', .75], [272, 205, 6, 'lavender', .75]], near: [{ x: 62, h: 108, lean: -10, kind: 'daisy', leaves: 2, size: .72 }, { x: 240, h: 122, lean: 12, kind: 'daisy', leaves: 2, size: .78 }, { x: 150, h: 178, lean: 4, leaves: 5, size: 1.35, width: 8, leafScale: 1.2 }] }
];
const roots = ['M0 0C-2 10 3 18-1 30', 'M0 2C-14 8-26 10-40 24', 'M0 2C14 8 26 10 40 24'];
/** The mentor's part: a watering can. */
const Can = () => <g className="can"><g transform="translate(222 88) rotate(-24)">
  <path d="M34-22C74-30 76 34 34 26" fill="none" stroke="#253122" strokeWidth="7" strokeLinecap="round" />
  <path d="M-30 16L-78-20" stroke="#d2e4e8" strokeWidth="13" strokeLinecap="round" /><path d="M-88-8L-70-34" stroke="#253122" strokeWidth="8" strokeLinecap="round" />
  <path d="M-32-30H34L40 36Q40 42 34 42H-34Q-40 42-40 36Z" fill="#f1f7f8" /><path d="M-35 4H37L39 20H-37Z" fill="#f48067" /><ellipse cx="1" cy="-30" rx="33" ry="7" fill="#253122" />
</g>{[[126, 122], [138, 134], [120, 146], [146, 112], [134, 156]].map(([x, y]) => <path key={x} d={`M${x} ${y}c-5 8-4 13 0 13s5-5 0-13Z`} fill="#f1f7f8" />)}</g>;

/** How MARS works: four stages of one plant, side by side, on one screen. */
export default function Growing() {
  const ref = useScenes((gsap, el) => el.querySelectorAll('.steps li').forEach((li, i) => {
    const at = innerWidth < 1000 ? 0 : i * .25, tl = gsap.timeline({ scrollTrigger: { trigger: li, start: 'top 75%', once: true } });
    [...li.querySelectorAll('.near > .plant')].reverse().forEach((p, k) => grow(tl, p, at + k * .12, 1.1));
  }));
  return <section className="growing t-cream" id="how" aria-labelledby="how-title" ref={ref}>
    <h2 id="how-title" className="wrap">From a question to your own research.</h2>
    <ol className="steps">{steps.map((s, i) => <li key={s.title}>
      <div className="stage" aria-hidden="true"><svg viewBox="0 0 300 326" preserveAspectRatio="xMidYMax meet">
        <g opacity=".45">{scenes[i].far.map(([x, h, lean, kind, size]) => <Plant key={x} x={x} base={G} h={h} lean={lean} kind={kind} size={size} leaves={2} />)}</g>
        <rect x="-900" y={G} width="2100" height="60" fill="#253122" />
        <g>{Array.from({ length: 96 }, (_, k) => { const x = k * 13 - 474, h = 13 + (k * 37 % 17), d = (k * 53 % 16) - 8; return <path key={k} d={`M${x - 4} ${G + 1}Q${x} ${G - h * .5} ${x + d} ${G - h}Q${x + 4} ${G - h * .5} ${x + 5} ${G + 1}Z`} fill={k % 3 ? '#437742' : '#7fa37e'} />; })}</g>
        <g transform={`translate(${scenes[i].near.at(-1).x} ${G + 5})`} fill="none" stroke="#d2e4e8" strokeWidth="3" strokeLinecap="round">{roots.slice(0, i ? 3 : 1).map(d => <path key={d} d={d} />)}<ellipse rx="11" ry="7" fill="#f48067" stroke="none" /></g>
        {i === 1 && <Can />}
        <g className="near">{scenes[i].near.map(p => <Plant key={p.x} base={G + 3} kind="poppy" {...p} />)}</g>
      </svg></div>
      <div className="step-text"><h3>{headline[i]}</h3><p><b>{s.title}</b> {s.desc}</p></div>
    </li>)}</ol>
  </section>;
}
