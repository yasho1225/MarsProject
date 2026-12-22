import { links, topics } from '../content.js';
import { gsap, useScene } from '../lib/motion.js';
import { Credit } from '../components/Plate.jsx';
import Magnet from '../components/react-bits/Magnet.jsx';

/* One group sends out others: a shape, not a map of real chapters. */
function Branches() {
  const ring = (n, r, off) => Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2 + off; return [300 + Math.cos(a) * r * 1.35, 190 + Math.sin(a) * r]; });
  const near = ring(6, 92, 0.3), far = ring(18, 172, 0.1), f = n => n.toFixed(1);
  return <figure><svg viewBox="40 0 520 380" role="img" aria-label="Illustration: one group connects to six more, and each of those to three others">
    {near.map(([x, y], i) => <path key={i} className="b-line" d={`M300 190L${f(x)} ${f(y)}`} />)}
    {far.map(([x, y], i) => { const [a, b] = near[Math.floor(i / 3)]; return <path key={i} className="b-line" d={`M${f(a)} ${f(b)}L${f(x)} ${f(y)}`} />; })}
    {far.map(([x, y], i) => <circle key={i} className="b-far" cx={f(x)} cy={f(y)} r="8" />)}{near.map(([x, y], i) => <circle key={i} className="b-near" cx={f(x)} cy={f(y)} r="15" />)}
    <circle className="b-core" cx="300" cy="190" r="30" />
  </svg><figcaption className="small">Illustrative diagram, not a map of chapters.</figcaption></figure>;
}

export default function Involved() {
  const ref = useScene(root => {
    const q = gsap.utils.selector(root);
    // Start on a few cells, pull back to the whole population.
    gsap.timeline({ scrollTrigger: { trigger: q('.way-chapter figure'), start: 'top 85%', end: 'top 30%', scrub: 0.5 } }).fromTo(q('.b-near'), { scale: 0, transformOrigin: 'center' }, { scale: 1, stagger: 0.08 }).fromTo(q('.b-far'), { scale: 0, transformOrigin: 'center' }, { scale: 1, stagger: 0.04 }, 0.4);
    gsap.fromTo(q('.crowd img'), { scale: 3.4 }, { scale: 1.02, duration: 2.2, ease: 'expo.out' });
  });
  return <div ref={ref}>
    <section className="join t-oxide" data-bar="oxide" aria-labelledby="join-title">
      <figure className="crowd-figure"><div className="crowd"><img src="img/nuclei.webp" width="1024" height="1024" alt="Hundreds of glowing orange cell nuclei scattered across a dark field" fetchPriority="high" /><span className="scrim" /></div><Credit id="nuclei" /></figure>
      <h1 id="join-title">Make your next discovery.</h1>
      <div className="join-apply">
        <p>Find current opportunities on the official MARS site. Applications are managed separately by the organization.</p>
        <Magnet padding={70} strength={5} maxOffset={14}><a className="btn btn-big" href={links.student}>Apply on official site</a></Magnet>
        <p className="small">Under 18? Review application and privacy requirements with a parent or guardian before sharing personal information.</p>
      </div>
    </section>
    <section className="after t-mineral" data-bar="mineral" aria-labelledby="after-title">
      <h2 id="after-title">What happens when you apply</h2>
      <ol>
        <li><h3>You apply on the official site</h3><p>Choose the topics and mentorship format that work for you. The form lets you express a mentor preference.</p></li>
        <li><h3>Project MARS decides placement</h3><p>Availability and mentor placement are determined by the organization.</p></li>
        <li><h3>Accepted students get to work</h3><p>You may receive guidance in individual sessions or research pods, subject to availability.</p></li>
      </ol>
    </section>
    <div className="ways">
      <section className="way way-mentor t-amber" data-bar="amber" aria-labelledby="mentor-title"><h2 id="mentor-title">Become a mentor</h2><div><p>Share your research experience and support students.</p><a className="btn" href={links.mentor}>Mentor application information</a><p className="small">Mentor and student information share one page on the official site.</p></div>
        <figure><img src="img/cajal-ink.webp" width="842" height="1310" alt="Two neurons side by side, their branches reaching into the same space, drawn in ink" loading="lazy" /><figcaption className="credit">{topics[0].title}, paper removed. <a href={topics[0].source}>{topics[0].credit}</a></figcaption></figure></section>
      <section className="way way-chapter t-verdigris" aria-labelledby="chapter-title"><h2 id="chapter-title">Start a chapter</h2><div><p>Bring the MARS mission to your school or community.</p><a className="btn" href={links.chapter}>Chapter application information</a></div>
        <Branches /></section>
    </div>
  </div>;
}
