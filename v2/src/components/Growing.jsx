import { Plant } from './Flora.jsx';
import { grow, useScenes } from '../motion.js';
import { steps } from '../content.js';

const roots = ['M300 716C298 750 306 790 296 850', 'M299 730C270 748 246 752 214 792', 'M301 732C334 746 352 760 392 786', 'M299 765C278 786 268 800 262 838', 'M301 772C326 792 334 806 344 842'];
const headline = ['Plant a question.', 'A mentor steps in.', 'Let it grow.', 'Share what blooms.'];

/** How MARS works, as one plant that grows while you read. */
export default function Growing() {
  const ref = useScenes((gsap, el) => {
    const q = s => el.querySelectorAll(s), hero = q('#mars-bloom')[0], zero = { attr: { transform: 'scale(0)' } }, full = { attr: { transform: 'scale(1)' } };
    // One unit per step. Scrubbed, so the plant only grows as fast as you read.
    const tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: el.querySelector('.steps'), start: () => innerWidth < 860 ? 'top 62%' : 'top 42%', end: () => innerWidth < 860 ? 'bottom 100%' : 'bottom 88%', scrub: .5 } });
    tl.fromTo(q('.roots path'), { strokeDasharray: '1000 1200', strokeDashoffset: 1100 }, { strokeDashoffset: 0, duration: .7, stagger: .06 }, .1)
      .fromTo(q('.tag-1'), { opacity: 1 }, { opacity: 1, duration: .1 }, 0)
      .fromTo(q('.stake'), { yPercent: 104 }, { yPercent: 0, duration: .55, ease: 'power1.out' }, .85)
      .fromTo(q('.tag-2'), { opacity: 0 }, { opacity: 1, duration: .2 }, 1.15)
      .fromTo(hero.querySelector('.stem'), { strokeDasharray: '1000 1200', strokeDashoffset: 1100 }, { strokeDashoffset: 0, duration: 2.2 }, .35)
      .fromTo(q('.tie'), zero, { ...full, duration: .15, stagger: .45 }, 1.6)
      .fromTo(hero.querySelectorAll('.sprout:not(.bloom)'), zero, { ...full, duration: .4, stagger: .24, ease: 'power1.out' }, .78)
      .fromTo(q('.tag-3'), { opacity: 0 }, { opacity: 1, duration: .2 }, 2.3)
      .fromTo(hero.querySelector('.bloom'), zero, { ...full, duration: .75, ease: 'back.out(1.3)' }, 3)
      .fromTo(q('.tag-4'), { opacity: 0 }, { opacity: 1, duration: .2 }, 3.45);
    q('.friends .plant').forEach((p, i) => grow(tl, p, 3.3 + i * .1, .5));
    tl.to({}, { duration: .1 });
  });
  return <section className="growing t-cream" id="how" aria-labelledby="how-title" ref={ref}>
    <div className="bed" aria-hidden="true"><svg viewBox="0 0 600 850" preserveAspectRatio="xMidYMax meet">
      <rect x="-1200" y="690" width="3000" height="260" fill="#153d2e" />
      {[[70, 760], [130, 840], [470, 730], [520, 830], [410, 868], [60, 880], [560, 770], [180, 740]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={7 + i % 3 * 3} ry={5 + i % 2 * 2} fill="#2f7a4f" opacity=".55" />)}
      <g className="friends"><Plant x={120} base={692} h={210} lean={-12} kind="cosmos" size={.85} leaves={2} /><Plant x={470} base={692} h={185} lean={16} kind="daisy" size={.95} leaves={3} /><Plant x={195} base={692} h={120} lean={8} kind="poppy" tint="coral" size={.6} leaves={2} /><Plant x={545} base={692} h={150} lean={-6} kind="lavender" size={.7} leaves={2} /></g>
      <svg x="0" y="150" width="600" height="542" viewBox="0 150 600 542"><g className="stake"><path d="M342 700V206" stroke="#c98a3d" strokeWidth="11" strokeLinecap="round" /></g></svg>
      <g className="roots" fill="none" stroke="#e8dcc0" strokeWidth="4" strokeLinecap="round">{roots.map(d => <path key={d} d={d} pathLength="1000" />)}</g>
      <Plant id="mars-bloom" x={300} base={712} h={520} lean={6} kind="poppy" size={1.75} leaves={6} width={9} />
      <ellipse cx="300" cy="715" rx="17" ry="12" fill="#ffc94d" />
      {[[322, 520], [325, 350]].map(([x, y]) => <g key={y} transform={`translate(${x} ${y})`}><g className="tie"><path d="M-28 5C-14-9 14-9 26 3" fill="none" stroke="#ff6b4a" strokeWidth="6" strokeLinecap="round" /></g></g>)}
      <g className="tags"><text className="tag-1 on-soil" x="330" y="722">Your question</text><text className="tag-2" x="366" y="400">Your mentor</text><text className="tag-3" x="196" y="406" textAnchor="end">Your evidence</text><text className="tag-4" x="300" y="46" textAnchor="middle">Your research</text></g>
    </svg></div>
    <div className="growing-text">
      <h2 id="how-title" className="sr">How it works</h2>
      <ol className="steps">{steps.map((s, i) => <li key={s.word}><h3>{headline[i]}</h3><p className="lead"><b>{s.title}</b> {s.desc}</p><p>{s.note}</p></li>)}</ol>
    </div>
  </section>;
}
