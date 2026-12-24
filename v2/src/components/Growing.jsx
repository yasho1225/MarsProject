import { Fragment, useEffect } from 'react';
import { blooms, colors, leaf } from './Flora.jsx';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useScenes } from '../motion.js';
import { steps } from '../content.js';

// One stem, drawn from the bottom edge of the panel up to the flower.
const S = [[300, 716], [236, 560], [388, 430], [306, 256]];
const at = t => [0, 1].map(k => +((1 - t) ** 3 * S[0][k] + 3 * (1 - t) ** 2 * t * S[1][k] + 3 * (1 - t) * t * t * S[2][k] + t ** 3 * S[3][k]).toFixed(1));
const leaves = [[.13, 1, 2.3], [.25, -1, 2.35], [.37, 1, 2.1], [.48, -1, 1.8], [.58, 1, 1.5]];
const clamp = v => Math.max(0, Math.min(1, v));
const soft = v => { const c = clamp(v); return c * c * (3 - 2 * c); };
const heights = [.36, .48, .74, 1, 1];

/** Draws the plant at p, from 0 (a young sprout) to 4 (full bloom). One whole number per step. */
function draw(el, p, near = 1) {
  const i = Math.min(3, Math.floor(p)), tall = heights[i] + (heights[i + 1] - heights[i]) * soft(p - i), [x, y] = at(tall);
  // Bézier time and drawn length differ, so the stem is cut to the exact curve instead of dashed.
  const mix = (a, b) => a.map((v, k) => v + (b[k] - v) * tall), a = mix(S[0], S[1]), m = mix(S[1], S[2]), b = mix(a, m);
  // On phones the young plant is drawn closer, and the view draws back as it grows.
  el.style.scale = 1 + (near - 1) * (1 - soft(p / 2.4));
  el.querySelector('.g-stem').setAttribute('d', `M${S[0]}C${a} ${b} ${x},${y}`);
  el.querySelectorAll('.g-leaf').forEach((n, k) => n.setAttribute('transform', `scale(${soft((tall - leaves[k][0]) * 5)})`));
  el.querySelector('.g-tip').setAttribute('transform', `translate(${x} ${y})`);
  el.querySelector('.g-young').setAttribute('transform', `scale(${soft(.75 + p) * (1 - soft((p - 2) * 1.6))})`);
  el.querySelector('.g-bud').setAttribute('transform', `scale(${soft((p - 2.15) * 1.3) * (1 - soft((p - 3.08) * 2.4))})`);
  el.querySelector('.g-bloom').setAttribute('transform', `scale(${2.95 * soft((p - 3.08) * 1.15)}) rotate(${-50 * (1 - clamp(p - 3))})`);
}

/** How MARS works: one flower grows from sprout to bloom while the four steps scroll past it. */
export default function Growing() {
  const ref = useScenes((gsap, el) => {
    const plant = el.querySelector('.plant-big'), now = { p: 0, near: 1 }, triggers = [];
    const update = () => gsap.to(now, { p: triggers.reduce((sum, t) => sum + t.progress, 0), duration: .45, ease: 'power2.out', overwrite: true, onUpdate: () => draw(plant, now.p, now.near) });
    draw(plant, 0);
    gsap.matchMedia().add({ wide: '(min-width: 900px), (min-width: 640px) and (max-height: 500px)', narrow: '(max-width: 899px) and (min-height: 501px), (max-width: 639px)' }, ({ conditions: { wide } }) => {
      triggers.length = 0; now.near = wide ? 1 : 1.75;
      el.querySelectorAll('.steps li').forEach(li => triggers.push(gsap.timeline({ scrollTrigger: { trigger: li, start: wide ? 'top 95%' : 'top bottom', end: wide ? 'center 58%' : 'center 76%', onUpdate: update, onRefresh: update } }).scrollTrigger));
      update();
      // The step being read is in full ink; the others wait in a lighter one.
      el.querySelector('.steps').classList.add('lit');
      el.querySelectorAll('.steps li').forEach((li, i, all) => ScrollTrigger.create({ trigger: li, start: i ? (wide ? 'top 62%' : 'top 70%') : 'top bottom+=9999', end: i < all.length - 1 ? (wide ? 'bottom 62%' : 'bottom 70%') : 'bottom top-=9999', toggleClass: 'is-now' }));
      // On phones a finished step fades out before it reaches the picture.
      const edge = () => el.querySelector('.plot').offsetHeight + parseFloat(getComputedStyle(el.querySelector('.plot')).top);
      if (!wide) [...el.querySelectorAll('.steps li')].slice(0, -1).forEach(li => gsap.to(li.children, { autoAlpha: 0, ease: 'none', scrollTrigger: { trigger: li.firstElementChild, start: () => `top ${edge() + 46}px`, end: () => `top ${edge() + 4}px`, scrub: true, invalidateOnRefresh: true } }));
      // While the panel is still coming into view, lift the plant so it is seen growing from the start.
      const view = el.querySelector('.plot-view');
      if (wide) gsap.fromTo(plant, { y: () => -.8 * view.offsetHeight }, { y: 0, ease: 'none', scrollTrigger: { trigger: el.querySelector('.plot'), start: 'top bottom', end: () => '+=' + view.offsetHeight, scrub: true, invalidateOnRefresh: true } });
    });
    return () => { el.querySelector('.steps').classList.remove('lit'); gsap.killTweensOf(now); draw(plant, 4); };
  });
  // With reduced motion the plant changes in still stages, one for each step.
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: no-preference)').matches) return;
    const el = ref.current, plant = el.querySelector('.plant-big'), rows = [...el.querySelectorAll('.steps li')];
    const show = () => { const i = rows.filter(li => li.getBoundingClientRect().top < innerHeight * .72).length; draw(plant, [.6, 1, 2, 2.9, 4][i]); };
    show(); addEventListener('scroll', show, { passive: true });
    return () => removeEventListener('scroll', show);
  }, []);
  return <section className="growing t-cream" id="how" aria-labelledby="how-title" ref={ref}>
    <h2 id="how-title">From a question to your own research.</h2>
    <div className="plot" aria-hidden="true"><div className="plot-view"><svg className="plant-big" viewBox="0 0 600 700" preserveAspectRatio="xMidYMax meet">
      <path className="g-stem" d={`M${S[0]}C${S[1]} ${S[2]} ${S[3]}`} fill="none" stroke="#437742" strokeWidth="13" strokeLinecap="round" />
      {leaves.map(([t, side, size], i) => <g key={t} transform={`translate(${at(t)}) scale(${side * size} ${size}) rotate(-34)`}><g className="g-leaf"><path d={leaf} fill={i % 2 ? '#345532' : '#437742'} /><path d="M4-1C24-4 46-4 66-2" stroke="#a5c8d1" strokeWidth="1" fill="none" opacity=".5" /></g></g>)}
      <g className="g-tip" transform={`translate(${S[3]})`}>
        <g className="g-young" transform="scale(0)">{[1, -1].map(s => <path key={s} d={leaf} transform={`translate(0 4) scale(${s * 1.7} 1.7) rotate(-38)`} fill={s > 0 ? '#437742' : '#345532'} />)}</g>
        <g className="g-bud"><path d="M0 14C-44 0-44-58 0-96C44-58 44 0 0 14Z" fill="#f48067" /><path d="M0 14C-20-10-18-62 0-96C18-62 20-10 0 14Z" fill="#e36f57" /><path d="M0 18C-46 10-44-30-34-48C-28-26-14-14 0-10C14-14 28-26 34-48C44-30 46 10 0 18Z" fill="#437742" /></g>
        <g className="g-bloom" transform="scale(2.95)">{blooms.poppy(colors.poppy)}</g>
      </g>
    </svg></div></div>
    <ol className="steps">{steps.map(s => <li key={s.word}><h3>{s.word}</h3><p>{s.short.split('one-on-one').map((t, i) => <Fragment key={i}>{i > 0 && <span className="nowrap">one-on-one</span>}{t}</Fragment>)}</p></li>)}</ol>
  </section>;
}
