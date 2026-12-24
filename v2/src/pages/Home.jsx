import { links } from '../content.js';
import { Apply } from '../components/Layout.jsx';
import { Meadow } from '../components/Flora.jsx';
import Growing from '../components/Growing.jsx';
import ProgramPicker from '../components/ProgramPicker.jsx';
import { useEffect, useLayoutEffect } from 'react';
import ScrollReveal from '../components/bits/ScrollReveal.jsx';
import { grow, useScenes } from '../motion.js';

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
      <p className="lead">Project MARS offers students in grades 9 to 12 free <span className="nowrap">one-on-one</span> research mentorship, online. Bring your curiosity. No prior research experience required.</p>
      <div className="actions"><Apply /><a className="more" href="#how">See how it works</a></div>
    </div>
    <Meadow />
  </section>;
}

function Mission() {
  // The three figures rise into place once. The numbers themselves never change.
  const ref = useScenes((gsap, el) => { gsap.from(el.querySelectorAll('dl > div'), { y: 26, opacity: 0, duration: .7, stagger: .1, ease: 'power3.out', scrollTrigger: { trigger: el.querySelector('dl'), start: 'top 88%', once: true } }); });
  return <section className="mission t-forest" ref={ref}><div className="wrap">
    <ScrollReveal baseOpacity={.62} baseRotation={0} enableBlur={false} wordAnimationEnd="top 62%">Project MARS is a student-led initiative working to remove barriers to scientific research, so more high school students can investigate questions, evaluate evidence and communicate findings.</ScrollReveal>
    <dl>{[['150+', 'researchers'], ['32', 'states reached'], ['40+', 'recruitment hubs']].map(([n, what]) => <div key={what}><dt>{what}</dt><dd>{n}</dd></div>)}</dl>
    <p className="small">MARS stands for Medical Association of Research and Science. High school students in Cumming, Georgia started it, and it is a 501(c)(3) nonprofit. Figures reported by <a href={links.official}>Project MARS</a>.</p>
  </div></section>;
}

const Close = () => <section className="close t-sun"><div className="wrap">
  <h2>What will you grow?</h2>
  <div><div className="actions"><Apply /><a className="more" href="join.html">Mentor or start a chapter</a></div><p className="small">You’ll apply on the official Project MARS website. If you’re under 18, look through the form with a parent or guardian first.</p></div>
</div></section>;

export default function Home() { return <><Hero /><Growing /><Mission /><ProgramPicker title="Choose a program." /><Close /></>; }
