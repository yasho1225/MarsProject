import { links } from '../content.js';
import { Apply } from '../components/Layout.jsx';
import { Meadow } from '../components/Flora.jsx';
import Growing from '../components/Growing.jsx';
import ProgramPicker from '../components/ProgramPicker.jsx';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import CountUp from '../components/bits/CountUp.jsx';
import ScrollReveal from '../components/bits/ScrollReveal.jsx';
import { MOVE, grow, useScenes } from '../motion.js';

const useLayout = typeof window === 'undefined' ? useEffect : useLayoutEffect;

/** Lowers any flower that would touch the words above it, at whatever size the window is. */
function settle(hero) {
  const m = hero.querySelector('.meadow').getScreenCTM(), words = [];
  if (!m) return;
  hero.querySelectorAll('h1, .lead, .actions > a').forEach(el => { const r = document.createRange(); r.selectNodeContents(el); words.push(...(el.className === 'btn' ? [el.getBoundingClientRect()] : r.getClientRects())); });
  hero.querySelectorAll('.plant').forEach((p, i) => {
    const { x, top, wide } = p.dataset, left = (x - wide) * m.a + m.e, right = (+x + +wide) * m.a + m.e;
    const low = Math.max(-1e4, ...words.filter(r => r.right + 12 > left && r.left - 12 < right).map(r => r.bottom));
    const drop = Math.max(0, (low + 14 + i * 29 % 26 - m.f) / m.d - top);
    p.setAttribute('transform', `translate(0 ${drop.toFixed(1)})`);
  });
}

/** A reported figure. The real number is always on the page; it counts up once when it comes into view. */
function Figure({ n, suffix }) {
  const ref = useRef(null), [counting, setCounting] = useState(false);
  useEffect(() => {
    if (!matchMedia(MOVE).matches) return;
    const seen = new IntersectionObserver(([e]) => { if (e.isIntersecting) { seen.disconnect(); setCounting(true); } }, { rootMargin: '0px 0px -8% 0px' });
    seen.observe(ref.current);
    return () => seen.disconnect();
  }, []);
  return <dd ref={ref}>{counting ? <CountUp to={n} suffix={suffix} duration={1.4} trigger="load" onEnd={() => setCounting(false)} /> : `${n}${suffix}`}</dd>;
}

function Hero() {
  const ref = useScenes((gsap, el) => {
    const tl = gsap.timeline();
    // The meadow comes up from the middle outwards, once.
    [...el.querySelectorAll('.plant')].forEach((p, i, all) => grow(tl, p, .1 + Math.abs(i - all.length / 2) * .07, 1.25));
    gsap.set(el.querySelector('.meadow'), { visibility: 'visible' });
  });
  useLayout(() => {
    const run = () => ref.current && settle(ref.current), watch = new ResizeObserver(run);
    run(); watch.observe(ref.current); document.fonts?.ready.then(run);
    return () => watch.disconnect();
  }, []);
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
  <dl>{[[150, '+', 'researchers'], [32, '', 'states impacted'], [40, '+', 'recruitment hubs']].map(([n, plus, what]) => <div key={what}><dt>{what}</dt><Figure n={n} suffix={plus} /></div>)}</dl>
  <p className="small">MARS stands for Medical Association of Research and Science. Figures reported by <a href={links.official}>Project MARS</a>; not independently verified.</p>
</div></section>;

const Close = () => <section className="close t-sun"><div className="wrap">
  <h2>What will you grow?</h2>
  <div><div className="actions"><Apply /><a className="more" href="join.html">Mentor or start a chapter</a></div><p className="small">You’ll apply on the official Project MARS website. If you’re under 18, look through the form with a parent or guardian first.</p><p className="small">Design concept by BotWeb.</p></div>
</div></section>;

export default function Home() { return <><Hero /><Growing /><Mission /><ProgramPicker title="Choose a program." /><Close /></>; }
