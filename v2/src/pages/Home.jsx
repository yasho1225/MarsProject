import { links } from '../content.js';
import { Apply } from '../components/Layout.jsx';
import Growing from '../components/Growing.jsx';
import ProgramPicker from '../components/ProgramPicker.jsx';
import CountUp from '../components/bits/CountUp.jsx';
import ScrollReveal from '../components/bits/ScrollReveal.jsx';
import { useScenes } from '../motion.js';

// A daisy seen from above. The coral centre is 100 units across its radius and holds the words.
const ring = (n, turn, draw) => Array.from({ length: n }, (_, i) => <g key={i} transform={`rotate(${((i + turn) * 360 / n).toFixed(1)})`}>{draw(i)}</g>);
const Daisy = () => <svg className="daisy" viewBox="-200 -200 400 400" aria-hidden="true">
  <g className="petals">
    {ring(18, .5, () => <path className="petal" d="M0-60C-22-84-23-146-7-163Q0-168 7-163C23-146 22-84 0-60Z" fill="#d2e4e8" />)}
    {ring(18, 0, () => <g className="petal"><path d="M0-60C-25-84-25-134-8-150Q-3-154 0-148Q4-154 9-149C25-134 25-84 0-60Z" fill="#fff" /><path d="M-4-104Q-6-124-3-138M5-104Q7-120 5-130" fill="none" stroke="#d2e4e8" strokeWidth="1" strokeLinecap="round" /></g>)}
  </g>
  <circle r="100" fill="#f48067" />
  {ring(110, 0, i => <circle cy={[-96.5, -92.5, -94.5][i % 3]} r="1" fill="#e36f57" />)}
</svg>;

function Hero() {
  const ref = useScenes((gsap, el) => {
    // The petals open once, right round the flower; after that the flower only turns with the scroll.
    gsap.set(el.querySelector('.petals'), { visibility: 'visible' });
    gsap.fromTo(el.querySelectorAll('.petal'), { scale: .55, svgOrigin: '0 0' }, { scale: 1, duration: 1.1, ease: 'back.out(1.3)', stagger: { each: .022, from: 'start' } });
    gsap.to(el.querySelector('.daisy'), { rotation: 50, ease: 'none', scrollTrigger: { trigger: el, start: 'top top+=80', end: 'bottom top', scrub: .5 } });
  });
  return <section className="hero t-haze" ref={ref}>
    <Daisy />
    <div className="hero-text t-coral">
      <h1>Do real research in high school.</h1>
      <p className="lead">Project MARS offers free <span className="nowrap">one-on-one</span> mentorship, online. No prior research experience required.</p>
      <div className="actions"><Apply /><a className="more" href="#how">See how it works</a></div>
    </div>
  </section>;
}

const Mission = () => <section className="mission t-forest"><div className="wrap">
  <ScrollReveal baseOpacity={.28} baseRotation={0} enableBlur={false} wordAnimationEnd="center 55%">Project MARS is a student-led initiative working to remove barriers to scientific research, so more high school students can investigate questions, evaluate evidence and communicate findings.</ScrollReveal>
  <dl>{[[150, '+', 'researchers'], [32, '', 'states impacted'], [40, '+', 'recruitment hubs']].map(([n, plus, what]) => <div key={what}><dt>{what}</dt><dd><CountUp to={n} suffix={plus} duration={1.4} /></dd></div>)}</dl>
  <p className="small">MARS stands for Medical Association of Research and Science. Figures reported by <a href={links.official}>Project MARS</a>; not independently verified.</p>
</div></section>;

const Close = () => <section className="close t-sun"><div className="wrap">
  <h2>What will you grow?</h2>
  <div><div className="actions"><Apply /><a className="more" href="join.html">Mentor or start a chapter</a></div><p className="small">You’ll apply on the official Project MARS website. If you’re under 18, look through the form with a parent or guardian first.</p></div>
</div></section>;

export default function Home() { return <><Hero /><Growing /><Mission /><ProgramPicker title="Choose a program." /><Close /></>; }
