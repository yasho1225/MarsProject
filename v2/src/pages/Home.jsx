import { links } from '../content.js';
import { Apply } from '../components/Layout.jsx';
import { Meadow } from '../components/Flora.jsx';
import Growing from '../components/Growing.jsx';
import ProgramPicker from '../components/ProgramPicker.jsx';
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

const Close = () => <section className="close t-sun"><div className="wrap">
  <h2>What will you grow?</h2>
  <div><div className="actions"><Apply /><a className="more" href="join.html">Mentor or start a chapter</a></div><p className="small">You’ll apply on the official Project MARS website. If you’re under 18, look through the form with a parent or guardian first.</p></div>
</div></section>;

export default function Home() { return <><Hero /><Growing /><Mission /><ProgramPicker title="Choose a program." /><Close /></>; }
