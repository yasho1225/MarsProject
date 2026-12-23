import { links, tracks } from '../content.js';
import { Apply } from '../components/Layout.jsx';
import { Meadow, Specimen } from '../components/Flora.jsx';
import Growing from '../components/Growing.jsx';
import CountUp from '../components/bits/CountUp.jsx';
import ScrollReveal from '../components/bits/ScrollReveal.jsx';
import { grow, useScenes } from '../motion.js';

function Hero() {
  const ref = useScenes((gsap, el) => {
    const tl = gsap.timeline();
    // The meadow comes up from the middle outwards, once.
    [...el.querySelectorAll('.plant')].forEach((p, i, all) => grow(tl, p, .1 + Math.abs(i - all.length / 2) * .07, 1.25));
    gsap.set(el.querySelector('.meadow'), { visibility: 'visible' });
  });
  return <section className="hero t-haze" ref={ref}>
    <div className="hero-text wrap">
      <h1>Grow a question into real research.</h1>
      <p className="lead">Project MARS offers high school students free <span className="nowrap">one-on-one</span> research mentorship, online. Bring your curiosity. No prior research experience required.</p>
      <div className="actions"><Apply /><a className="more" href="#how">See how it works</a></div>
    </div>
    <Meadow />
  </section>;
}

const Mission = () => <section className="mission t-forest"><div className="wrap">
  <ScrollReveal baseOpacity={.28} baseRotation={0} enableBlur={false} wordAnimationEnd="center 55%">Project MARS is a student-led initiative working to remove barriers to scientific research, so more high school students can investigate questions, evaluate evidence and communicate findings.</ScrollReveal>
  <dl>{[[150, '+', 'researchers'], [32, '', 'states impacted'], [40, '+', 'recruitment hubs']].map(([n, plus, what]) => <div key={what}><dt>{what}</dt><dd><CountUp to={n} suffix={plus} duration={1.4} /></dd></div>)}</dl>
  <p className="small">MARS stands for Medical Association of Research and Science. Figures reported by <a href={links.official}>Project MARS</a>; not independently verified.</p>
</div></section>;

export const packets = {
  intro: { kind: 'daisy', tone: 'p-sky', for: 'You’re new to research', yields: 'A research question and a method' },
  fair: { kind: 'poppy', tone: 'p-mid', for: 'You want to run an experiment', yields: 'A project for a science fair' },
  journal: { kind: 'allium', tone: 'p-pink', for: 'You want to write a paper', yields: 'A paper to submit for review' }
};
const Packets = () => <section className="packets t-cream" aria-labelledby="packets-title"><div className="wrap">
  <h2 id="packets-title">Pick your seeds.</h2>
  <p className="lead">Three virtual programs, from getting started to presenting your findings.</p>
  <ul>{tracks.map(t => { const p = packets[t.id]; return <li key={t.id}><a className={`packet ${p.tone}`} href={`programs.html#${t.id}`}>
    <span className="packet-art"><Specimen kind={p.kind} h={400} size={2} leaves={4} /></span>
    <span className="packet-label"><b>{t.name}</b><span>{p.for}.</span></span>
  </a></li>; })}</ul>
</div></section>;

const Close = () => <section className="close t-sun"><div className="wrap">
  <h2>What will you grow?</h2>
  <div><div className="actions"><Apply /><a className="more" href="join.html">Mentor or start a chapter</a></div><p className="small">You’ll apply on the official Project MARS website. If you’re under 18, look through the form with a parent or guardian first.</p></div>
</div></section>;

export default function Home() { return <><Hero /><Growing /><Mission /><Packets /><Close /></>; }
