import { Fragment } from 'react';
import { Apply } from './Layout.jsx';
import { Petals, Turf } from './Flora.jsx';
import { useScenes } from '../motion.js';
import { steps, tracks } from '../content.js';

/* The home page below the hero is one plant, read from the top down: the flower is what you finish with,
   the seed end is where you start, and the programs hang from the root, each deeper than the last. */

const [question, method, evidence, findings] = steps;
const keep = text => text.split('one-on-one').map((t, i) => <Fragment key={i}>{i > 0 && <span className="nowrap">one-on-one</span>}{t}</Fragment>);
const Step = ({ n, step, Name = 'h3' }) => <><p className="nth">Step {n}</p><Name>{step.word}</Name><p>{keep(step.short)}</p></>;

const Leaf = () => <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0 74C-3 26 22 3 56 1C74 0 88 0 100 3C102 46 98 99 46 100C18 101 2 92 0 74Z" fill="#345532" /><path d="M0 74C-3 26 22 3 56 1C74 0 88 0 100 3C100 44 94 95 46 96C18 97 2 88 0 74Z" fill="#437742" /></svg>;
const Bulb = ({ fill, skin }) => <svg viewBox="0 0 100 112" preserveAspectRatio="none" aria-hidden="true"><path d="M38 99C36 105 30 106 27 111M50 100C50 106 48 108 49 112M61 99C64 105 69 105 72 110" fill="none" stroke="#7fa37e" strokeWidth="3" strokeLinecap="round" vectorEffect="non-scaling-stroke" /><path d="M50 0C52 13 98 22 99 60C100 87 76 101 50 101C24 101 0 87 1 60C2 22 48 13 50 0Z" fill={skin} /><path d="M50 0C51 13 90 23 91 60C92 86 72 101 47 101C22 101 0 87 1 60C2 22 48 13 50 0Z" fill={fill} /></svg>;
const skins = { intro: ['#a5c8d1', '#8fb6c0'], fair: ['#f1f7f8', '#d2e4e8'], journal: ['#f48067', '#e36f57'] };

export default function Descent({ planted }) {
  const above = useScenes((gsap, el) => {
    const scrub = (trigger, start, end) => ({ trigger, start, end, scrub: .4 }), $ = s => el.querySelector(s);
    gsap.fromTo(el.querySelectorAll('.petal'), { scale: .5, rotation: -38, svgOrigin: '0 0' }, { scale: 1, rotation: 0, svgOrigin: '0 0', ease: 'power1.out', stagger: .05, scrollTrigger: scrub($('.bloom-big'), 'top 95%', 'center 58%') });
    gsap.fromTo($('.stalk'), { '--drawn': 0 }, { '--drawn': 1, ease: 'none', scrollTrigger: scrub($('.stalk'), 'top 92%', 'bottom 92%') });
    el.querySelectorAll('.leaf').forEach(leaf => gsap.fromTo(leaf, { scale: .35, rotation: leaf.classList.contains('left') ? -24 : 24 }, { scale: 1, rotation: 0, ease: 'power1.out', scrollTrigger: scrub(leaf, 'top 96%', 'top 55%') }));
  });
  const below = useScenes((gsap, el) => {
    gsap.fromTo(el.querySelector('.root-line'), { '--drawn': 0 }, { '--drawn': 1, ease: 'none', scrollTrigger: { trigger: el.querySelector('.root-line'), start: 'top 92%', end: 'bottom 92%', scrub: .3 } });
    el.querySelectorAll('.bulb').forEach(b => gsap.fromTo(b, { scale: .72 }, { scale: 1, ease: 'power1.out', scrollTrigger: { trigger: b, start: 'top 96%', end: 'top 60%', scrub: .4 } }));
  });
  return <>
    <section className="trace t-cream" id="how" aria-labelledby="how-title" ref={above}>
      <div className="trace-head"><h2 id="how-title">Every finding starts as a question.</h2><p className="lead">This is where you end up. Follow the stem down to where you begin.</p></div>
      <div className="plant-big">
        <svg className="stalk" viewBox="0 0 100 1000" preserveAspectRatio="none" aria-hidden="true"><path d="M50 0C44 180 56 330 50 500C45 660 55 820 50 1000" /></svg>
        <ol reversed start={4}>
          <li className="bloom-big"><Petals /><div><Step n={4} step={findings} /></div></li>
          <li className="leaf right"><Leaf /><div><Step n={3} step={evidence} /></div></li>
          <li className="leaf left"><Leaf /><div><Step n={2} step={method} /></div></li>
        </ol>
        <p className="sign" key={planted}><span>{planted}</span></p>
      </div>
      <Turf />
    </section>
    <section className="under t-forest" id="start" aria-label="Where you begin" ref={below}>
      <div className="root-line" aria-hidden="true">
      <svg className="root wide" viewBox="0 0 100 1000" preserveAspectRatio="none" aria-hidden="true"><path d="M50 0C52 60 47 110 48 200C49 320 53 400 50 520C47 640 52 800 50 1000" /></svg>
      <svg className="root thin" viewBox="0 0 100 1000" preserveAspectRatio="none" aria-hidden="true"><path d="M50 0C50 34 7 18 7 62C5 200 9 330 7 480C5 640 9 800 7 1000" /></svg>
      </div>
      <div className="begin"><Step n={1} step={question} Name="h2" />
        <div className="actions"><Apply /></div>
        <p className="small">You’ll apply on the official Project MARS website. If you’re under 18, look through the form with a parent or guardian first.</p>
      </div>
      <h2 className="deep" id="programs-title">How deep do you want to go?</h2>
      <ul className="bulbs" aria-labelledby="programs-title">{tracks.map(t => { const [fill, skin] = skins[t.id]; return <li key={t.id} className={t.id}><svg className="branch" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0C0 62 100 14 100 100" /></svg><div className="bulb"><Bulb fill={fill} skin={skin} /><div><h3>{t.name}</h3><p className="nth">{t.weeks}{t.time && `, ${t.time.toLowerCase()}`}</p><p>{t.desc}</p><a className="more" href={`programs.html#${t.id}`}>What you’ll learn<span className="sr"> in {t.name}</span></a></div></div></li>; })}</ul>
    </section>
  </>;
}
