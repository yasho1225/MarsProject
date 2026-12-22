import { useState } from 'react';
import { links, steps } from '../content.js';
import { gsap, ScrollTrigger, useScene } from '../lib/motion.js';
import { Credit } from '../components/Plate.jsx';

const rnd = i => { const x = Math.sin(i * 78.233 + 12.9) * 43758.5453; return x - Math.floor(x); };
const N = 34, curve = u => 420 - 330 * (u ** 1.5);
const dots = Array.from({ length: N }, (_, i) => {
  const u = (i + 0.5) / N;
  return { loose: [40 + rnd(i) * 520, 30 + rnd(i + 50) * 440], sorted: [60 + u * 500, 462], placed: [60 + u * 500, curve(u) + (rnd(i + 99) - 0.5) * 90] };
});
const path = 'M' + Array.from({ length: 25 }, (_, i) => `${60 + (i / 24) * 500} ${curve(i / 24).toFixed(1)}`).join('L');

/* The same 34 marks pass through every stage: scattered, organised, measured, understood. */
function Journey() {
  const [step, setStep] = useState(3);
  const ref = useScene(root => {
    const q = gsap.utils.selector(root), circles = q('.j-dot');
    setStep(0);
    // One renderer owns every mark. Each stage only moves its own progress value, so the picture is right after any jump, in either direction.
    const stage = { sorted: 0, placed: 0 }, ease = gsap.parseEase('power1.inOut');
    const part = (p, i, spread) => ease(gsap.utils.clamp(0, 1, p * (1 + spread) - spread * i / (N - 1)));
    const draw = () => circles.forEach((c, i) => {
      const d = dots[i], s = part(stage.sorted, i, 0.4), p = part(stage.placed, i, 0.6);
      for (const [axis, k] of [['cx', 0], ['cy', 1]]) { const v = d.loose[k] + (d.sorted[k] - d.loose[k]) * s; c.setAttribute(axis, v + (d.placed[k] - v) * p); }
    });
    draw(); gsap.set(q('.j-axis,.j-curve'), { strokeDashoffset: 1 }); gsap.set(q('.j-grid,.j-band'), { opacity: 0 });
    const items = q('.journey-step');
    const scrub = el => ({ scrollTrigger: { trigger: el, start: 'top 85%', end: 'top 35%', scrub: 0.6 }, defaults: { ease: 'none' } });
    gsap.timeline(scrub(items[1])).to(q('.j-axis'), { strokeDashoffset: 0, duration: 0.6 }).to(q('.j-grid'), { opacity: 1, duration: 0.4 }, 0.3).to(stage, { sorted: 1, duration: 1, onUpdate: draw }, 0);
    gsap.timeline(scrub(items[2])).to(stage, { placed: 1, duration: 1, onUpdate: draw });
    gsap.timeline(scrub(items[3])).to(q('.j-curve'), { strokeDashoffset: 0, duration: 1 }).to(q('.j-band'), { opacity: 0.15, duration: 0.5 }, 0.6);
    items.forEach((el, i) => ScrollTrigger.create({ trigger: el, start: 'top 60%', end: 'bottom 60%', onToggle: s => s.isActive && setStep(i) }));
  });
  return <section className="journey t-plum" data-bar="plum" ref={ref} aria-labelledby="journey-title">
    <div className="journey-side">
      <h2 id="journey-title">Your research journey</h2>
      <p>From your first question to sharing your findings.</p>
      <figure>
        <svg viewBox="0 0 600 500" role="img" aria-label="Illustration: scattered marks are organised on a grid, measured, and finally described by a curve">
          <g className="j-grid">{[1, 2, 3, 4].map(i => <path key={i} d={`M40 ${480 - i * 95}H580`} />)}</g>
          <path className="j-axis" pathLength="1" d="M40 20V480H580" />
          <path className="j-band" d={path} /><path className="j-curve" pathLength="1" d={path} />
          {dots.map((d, i) => <circle key={i} className="j-dot" r="6.5" cx={d.placed[0].toFixed(1)} cy={d.placed[1].toFixed(1)} />)}
        </svg>
        <figcaption><strong aria-hidden="true">{steps[step].prompt}</strong><span className="small">Illustrative diagram, not research data.</span></figcaption>
      </figure>
    </div>
    <ol className="journey-steps">
      {steps.map((s, i) => <li key={s.word} className={`journey-step${i === step ? ' is-on' : ''}`}>
        <p className="journey-word">{s.word}</p>
        <h3>{s.title}</h3>
        <p>{s.desc}</p>
        <p className="journey-note"><span className="sr-only">{s.prompt} </span>{s.note}</p>
      </li>)}
    </ol>
  </section>;
}

export default function Mission() {
  const ref = useScene(root => {
    const q = gsap.utils.selector(root);
    // Moving in: the section magnifies as it is read, from ridge line to single cells.
    gsap.fromTo(q('.horizon img'), { scale: 1 }, { scale: 1.6, ease: 'none', scrollTrigger: { trigger: q('.horizon'), start: 'top 80%', end: 'bottom top', scrub: true } });
  });
  return <div ref={ref}>
    <section className="mission-hero t-sky" data-bar="sky" aria-labelledby="mission-title">
      <h1 id="mission-title">Opening <br />research to <br />more students.</h1>
      <p className="mission-text">The Medical Association of Research and Science (Project MARS) describes itself as a student-led initiative working to remove barriers to scientific research. Its goal is to help high school students investigate questions, evaluate evidence and communicate findings.</p>
      <figure className="horizon"><div><img src="img/skin.webp" srcSet="img/skin-s.webp 800w, img/skin.webp 1280w" sizes="100vw" width="1280" height="960" alt="A violet ridge above pink, fibrous ground, like a landscape under a pale sky: a stained section of human skin" fetchPriority="high" /></div><Credit id="skin" /></figure>
    </section>
    <Journey />
    <section className="mission-end t-eosin" data-bar="eosin" aria-label="Next step"><p className="question">Start with your question.</p><div className="end-actions"><a className="btn" href={links.student}>Apply on official site</a><a className="btn btn-line" href="involved.html">Other ways to get involved</a><a className="btn btn-line" href={links.profiles}>Meet the mentors</a></div></section>
  </div>;
}
