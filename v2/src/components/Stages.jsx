import { Fragment } from 'react';
import { Plant, Turf } from './Flora.jsx';
import { grow, useScenes } from '../motion.js';
import { steps } from '../content.js';

// One plant at four ages, left to right: just up, in leaf, in bud, in flower.
const ages = [
  { h: 74, size: 0, leaves: 2, leafScale: 1.15, width: 6 },
  { h: 170, lean: 10, kind: 'shoot', size: 1, leaves: 4, leafScale: 1.5, width: 8 },
  { h: 262, lean: -8, kind: 'bud', size: .95, leaves: 5, leafScale: 1.4, width: 8 },
  { h: 322, lean: 10, kind: 'poppy', size: 1.95, leaves: 5, leafScale: 1.4, width: 9 }
];
const roots = ['M100 418C98 436 103 448 99 466M100 428C90 438 84 440 78 452M100 432C110 440 114 444 122 450', 'M100 418C96 444 106 462 98 492M100 430C84 442 76 444 66 462M99 446C114 456 120 460 130 476', 'M100 418C104 450 92 474 102 508M100 430C82 444 70 448 56 470M101 448C118 460 128 462 142 484', 'M100 418C96 452 108 482 98 522M100 430C78 446 64 450 46 476M100 446C122 460 134 464 154 490M99 474C86 486 80 490 72 506'];

/** How it works: the plant grows from the visitor's question, and each step is written in the soil under its stage. */
export default function Stages({ question }) {
  const sky = useScenes((gsap, el) => {
    const tl = gsap.timeline({ scrollTrigger: { trigger: el.querySelector('.beds'), start: 'top 88%', end: 'bottom 100%', scrub: .5 } });
    el.querySelectorAll('.bed-stage').forEach((bed, i) => {
      grow(tl, bed.querySelector('.plant'), i * .55, 1);
      tl.fromTo(bed.querySelector('.roots'), { strokeDashoffset: 1000 }, { strokeDashoffset: 0, duration: 1, ease: 'none' }, i * .55);
    });
  });
  // On a phone the steps hang from one root, which reaches down as you read.
  const soil = useScenes((gsap, el) => { gsap.fromTo(el, { '--root': 0 }, { '--root': 1, ease: 'none', scrollTrigger: { trigger: el.querySelector('.steps'), start: 'top 78%', end: 'bottom 72%', scrub: .3 } }); });
  return <>
    <section className="how t-cream" id="how" aria-labelledby="how-title" ref={sky}>
      <h2 id="how-title">From a question to your own research.</h2>
      <div className="beds" aria-hidden="true">
        <p className="sign" key={question}><span>{question}</span></p>
        {ages.map((age, i) => <div className="bed-stage" key={i}><svg viewBox="0 0 200 420" preserveAspectRatio="xMidYMax meet"><path className="roots" d={roots[i]} pathLength="1000" /><Plant x={100} base={422} {...age} /></svg></div>)}
      </div>
      <Turf />
    </section>
    <section className="soil t-forest" aria-label="The four steps" ref={soil}>
      <svg className="taproot" viewBox="0 0 20 1000" preserveAspectRatio="none" aria-hidden="true"><path d="M10 0C4 60 15 110 10 170C5 240 14 290 10 350C6 420 15 470 10 540C5 610 14 660 10 730C6 800 14 850 11 910C9 950 10 980 12 1000" vectorEffect="non-scaling-stroke" /></svg>
      <ol className="steps">{steps.map(s => <li key={s.word}><h3>{s.word}</h3><p>{s.short.split('one-on-one').map((t, i) => <Fragment key={i}>{i > 0 && <span className="nowrap">one-on-one</span>}{t}</Fragment>)}</p></li>)}</ol>
    </section>
  </>;
}
