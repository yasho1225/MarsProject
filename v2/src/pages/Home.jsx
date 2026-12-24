import { links, topics } from '../content.js';
import { Apply } from '../components/Layout.jsx';
import Close from '../components/Close.jsx';
import { Meadow } from '../components/Flora.jsx';
import Growing from '../components/Growing.jsx';
import ProgramPicker from '../components/ProgramPicker.jsx';
import { useEffect, useLayoutEffect, useState } from 'react';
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

function Hero({ onPlant }) {
  const ref = useScenes((gsap, el) => {
    const tl = gsap.timeline();
    // The meadow comes up from the middle outwards, once.
    [...el.querySelectorAll('.plant')].forEach((p, i, all) => grow(tl, p, .035 * Math.abs(i - all.length / 2), 1.25));
    tl.time(.45); // Already on its way up when the page appears.
    gsap.set(el.querySelectorAll('.plant'), { visibility: 'visible' });
  });
  useLayout(() => {
    const run = () => ref.current && settle(ref.current), watch = new ResizeObserver(run);
    run(); watch.observe(ref.current); document.fonts?.ready.then(run);
    return () => watch.disconnect();
  }, []);
  return <section className="hero t-haze" ref={ref}>
    <div className="hero-text wrap">
      <h1>Grow a question into real research.</h1>
      <p className="lead">Free <span className="nowrap">one-on-one</span> research mentorship, online, <span className="nowrap">for grades 9 to 12.</span> <span className="nowrap">No experience needed.</span></p>
      <div className="actions"><Apply /><a className="more" href="#how">See how it works</a></div>
    </div>
    <Meadow onPlant={onPlant} />
  </section>;
}

// Petals from the finished flower, dropping from its outer edge into the next section, always behind the words: x and y in percent, turn, size.
const petals = [[74, 10, 200, 1], [83, 26, -140, .8], [91, 9, 260, 1.15], [96, 33, -210, .7], [79, 36, 170, .9], [88, 38, 230, .65]];

function Mission() {
  // The three figures rise into place once. The numbers themselves never change.
  const ref = useScenes((gsap, el) => { gsap.from(el.querySelectorAll('dl > div'), { y: 26, opacity: 0, duration: .7, stagger: .1, ease: 'power3.out', scrollTrigger: { trigger: el.querySelector('dl'), start: 'top 88%', once: true } });
    el.querySelectorAll('.petal').forEach((p, i) => gsap.fromTo(p, { x: () => innerWidth * (.9 + i % 3 * .025 - petals[i][0] / 100), y: () => -innerHeight * (.3 + i % 4 * .09), rotate: petals[i][2] - 200 }, { x: 0, y: 0, rotate: petals[i][2], ease: 'none', scrollTrigger: { trigger: el, start: 'top 75%', end: () => `top ${14 - i % 3 * 8}%`, scrub: .6, invalidateOnRefresh: true } })); });
  return <section className="mission t-forest" ref={ref}>
    {petals.map(([x, y, turn, size], i) => <svg key={x} className="petal" viewBox="-56 -72 112 80" aria-hidden="true" style={{ left: `${x}%`, top: `${y}%`, '--size': size, transform: `rotate(${turn}deg)` }}><path fill={i % 2 ? '#e36f57' : '#f48067'} d="M0 4C-52-8-54-66-14-68C-4-72 6-70 14-68C54-66 52-8 0 4Z" /></svg>)}
    <div className="wrap">
    <ScrollReveal baseOpacity={.35} baseRotation={0} enableBlur={false} wordAnimationEnd="top 66%">Student-led, and working to remove the barriers to scientific research.</ScrollReveal>
    <div className="mission-facts"><dl>{[['150+', 'researchers'], ['32', 'states reached'], ['40+', 'recruitment hubs']].map(([n, what]) => <div key={what}><dt>{what}</dt><dd>{n}</dd></div>)}</dl>
    <p>MARS stands for Medical Association of Research and Science. High school students in Cumming, Georgia started it so that more students can investigate questions, evaluate evidence and communicate findings. It is a <span className="nowrap">501(c)(3)</span> nonprofit. Figures reported by <a href={links.official}>Project MARS</a>.</p></div>
  </div></section>;
}

export default function Home() {
  const [planted, plant] = useState(0);
  return <><Hero onPlant={plant} /><Growing question={topics[planted].question} /><Mission /><ProgramPicker title="Choose a program." /><Close title="What will you grow?" question={topics[planted].question}><a className="more" href="join.html">Mentor or start a chapter</a></Close></>;
}
