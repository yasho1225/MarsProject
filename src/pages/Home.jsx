import { useEffect, useRef } from 'react';
import { links, tracks } from '../content.js';
import { Apply } from '../components/Layout.jsx';
import { MOVE, useScenes } from '../motion.js';
import { drawJourney, run, smooth } from '../strands.js';

const ink = { line: '#f6f4ee', pale: '#92a8ff', mentor: '#ff7455' };
const steps = [
  ['You start with a question.', 'Something you’ve always wondered about. It can be messy. You don’t need any research experience.'],
  ['A mentor joins you.', 'If you’re accepted, you work one-on-one or in a small research pod, online. One-on-one sessions are free.'],
  ['Together, you test it.', 'You learn to plan a study, read the evidence and work out what holds up.'],
  ['The research is yours.', 'Share it as a paper, a virtual presentation or a science fair project.']
];
// Where the camera sits on the drawing: [scroll progress, position along it, zoom].
const stops = [[0, .5, 0], [.13, .18, 1], [.28, .2, 1], [.37, .45, 1], [.51, .48, 1], [.6, .67, 1], [.74, .7, 1], [.83, .86, 1], [1, .88, 1]];
const camera = (p, W, H) => {
  let i = 1; while (i < stops.length - 1 && p > stops[i][0]) i++;
  const [a, b] = [stops[i - 1], stops[i]], k = smooth(a[0], b[0], p), x = a[1] + (b[1] - a[1]) * k, z = a[2] + (b[2] - a[2]) * k, small = W < 800;
  const mix = (m, n) => m + (n - m) * z;
  return { x, zx: mix(W * 1.01, W * (small ? 3.4 : 2.1)), zy: mix(H * (small ? .52 : .62), H * 1.15), oy: H * mix(small ? .79 : .77, .66), w: mix(small ? 1.1 : 1.6, small ? 1.8 : 2.8) };
};
const TOUR = `${MOVE} and (min-height: 600px)`;

/** The mission as one drawing. The hero shows all of it; scrolling travels along it. */
function Journey() {
  const progress = useRef(0), canvas = useRef(null);
  const box = useScenes((gsap, el) => {
    const steps = gsap.utils.toArray('.step'), tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: el, start: 'top top', end: 'bottom bottom', scrub: .4 } });
    tl.fromTo(progress, { current: 0 }, { current: 1, duration: 1 }, 0).to('.hero', { autoAlpha: 0, y: -70, duration: .07 }, .015);
    steps.forEach((s, i) => {
      tl.fromTo(s, { autoAlpha: 0, y: 50 }, { autoAlpha: 1, y: 0, duration: .04 }, .1 + i * .23);
      if (i < 3) tl.to(s, { autoAlpha: 0, y: -50, duration: .04 }, .285 + i * .23);
    });
    return () => { progress.current = 0; };
  }, TOUR);
  useEffect(() => run(canvas.current, (c, W, H, t) => drawJourney(c, W, H, camera(progress.current, W, H), t, ink), !matchMedia(MOVE).matches), []);
  return <section className="journey t-blue" ref={box}>
    <span className="journey-how" id="how" />
    <div className="stage">
      <canvas ref={canvas} aria-hidden="true" />
      <div className="hero wrap">
        <h1>Real research.<br />Before college.</h1>
        <div className="hero-text">
          <p className="lead">Project MARS gives high school students a free <span className="nowrap">one-on-one</span> mentor, online, to help turn a question into real research.</p>
          <div className="actions"><Apply /><a className="more" href="#how">See how it works</a></div>
        </div>
        <p className="legend" aria-hidden="true"><span>Your question</span><span>Your mentor</span><span>Your research</span></p>
      </div>
      <ol className="steps wrap">{steps.map(([title, text]) => <li className="step" key={title}><h2>{title}</h2><p className="lead">{text}</p></li>)}</ol>
    </div>
  </section>;
}

const facts = [['Research experience?', 'None needed.', 'No prior research experience required.'], ['Cost?', 'Free.', 'One-on-one sessions are free. Confirm any other costs with MARS.'], ['Where?', 'Online.', 'All three programs are virtual.']];
function Facts() {
  const ref = useScenes((gsap) => gsap.utils.toArray('.fact').forEach((row, i) => gsap.from(row.querySelector('dd b'), { xPercent: i % 2 ? 38 : 60, ease: 'none', scrollTrigger: { trigger: row, start: 'top 95%', end: 'top 45%', scrub: .4 } })));
  return <section className="facts t-sky" ref={ref} aria-label="What you need to join"><dl className="wrap">{facts.map(([q, a, more]) => <div className="fact" key={q}><dt>{q}</dt><dd><b>{a}</b><span>{more}</span></dd></div>)}</dl></section>;
}

const name = [['M', 'edical'], ['A', 'ssociation of'], ['R', 'esearch and'], ['S', 'cience']];
/** Four letters that open into the full name. */
function Name() {
  const ref = useScenes((gsap, el) => { gsap.from(gsap.utils.toArray('.name i'), { clipPath: 'inset(-10% 100% -20% 0%)', stagger: .25, ease: 'none', scrollTrigger: { trigger: el.querySelector('.name'), start: 'top 70%', end: 'top 15%', scrub: .4 } }); });
  return <section className="who t-paper" ref={ref}><div className="wrap">
    <h2 className="name" aria-label="Medical Association of Research and Science">{name.map(([a, rest]) => <span key={a} aria-hidden="true"><b>{a}</b><i>{rest}</i></span>)}</h2>
    <div className="who-text">
      <p className="lead">MARS is a student-led initiative working to remove barriers to scientific research. Its goal is to help high school students investigate questions, evaluate evidence and communicate findings.</p>
      <p className="numbers"><b>150+</b> researchers<br /><b>32</b> states impacted<br /><b>40+</b> recruitment hubs</p>
      <p className="small">Figures reported by <a href={links.official}>Project MARS</a>; not independently verified.</p>
    </div>
  </div></section>;
}

const why = { intro: 'I’m new to this', fair: 'I want to run an experiment', journal: 'I want to write a paper' };
const Next = () => <section className="next t-coral" aria-labelledby="next-title"><div className="wrap">
  <h2 id="next-title">Where would you start?</h2>
  <ul>{tracks.map(t => <li key={t.id}><a href={`programs.html#${t.id}`}><span>{why[t.id]}</span><b>{t.name}</b></a></li>)}</ul>
  <div className="actions"><Apply /><a className="more" href="join.html">Mentor or start a chapter</a></div>
</div></section>;

export default function Home() { return <><Journey /><Facts /><Name /><Next /></>; }
