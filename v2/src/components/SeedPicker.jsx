import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { tracks } from '../content.js';
import { Apply } from './Layout.jsx';
import { Plant } from './Flora.jsx';
import { MOVE, grow, useScenes } from '../motion.js';

const about = {
  intro: { tab: 'Start here', yields: 'A research question and a method' },
  fair: { tab: 'Run an experiment', yields: 'A project for a science fair' },
  journal: { tab: 'Write a paper', yields: 'A paper to submit for review' }
};
// Close-up flower beds, one per program: [x, height, lean, kind, size, tint]. Back row first, the large bloom last.
const beds = {
  intro: { back: [[70, 560, -14, 'daisy', 1.3], [250, 640, 10, 'lavender', 1.5], [560, 660, 16, 'daisy', 1.35], [740, 590, 12, 'lavender', 1.5]],
    front: [[120, 350, -24, 'daisy', 2.1], [690, 400, 26, 'daisy', 2.3], [560, 215, 20, 'tulip', 1.7], [255, 190, -14, 'tulip', 1.5], [400, 455, 8, 'daisy', 4.1]] },
  fair: { back: [[60, 600, -10, 'poppy', 1.2], [235, 650, 12, 'lavender', 1.4], [590, 670, -8, 'poppy', 1.25], [745, 560, 14, 'lavender', 1.4]],
    front: [[115, 390, -20, 'poppy', 1.9], [700, 420, 22, 'poppy', 2], [580, 205, 14, 'daisy', 1.7], [235, 180, -12, 'daisy', 1.6], [405, 450, -10, 'poppy', 3.5]] },
  journal: { back: [[75, 620, -12, 'allium', 1.15], [240, 560, 8, 'lavender', 1.5], [585, 670, 10, 'allium', 1.2], [735, 600, 8, 'lavender', 1.5]],
    front: [[120, 380, -22, 'allium', 1.8], [700, 420, 24, 'allium', 1.9], [585, 200, 18, 'cosmos', 1.6, 'cornflower'], [235, 200, -14, 'cosmos', 1.6, 'cornflower'], [400, 455, 10, 'allium', 3.3]] }
};
const Bed = ({ id }) => <svg className="bed" viewBox="0 0 800 760" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
  <g opacity=".42">{beds[id].back.map(([x, h, lean, kind, size], i) => <Plant key={i} x={x} base={770} h={h} lean={lean} kind={kind} size={size} leaves={3} />)}</g>
  <g>{Array.from({ length: 44 }, (_, i) => { const x = i * 19, h = 70 + (i * 37 % 80), d = (i * 53 % 50) - 25; return <path key={i} d={`M${x - 7} 760Q${x} ${760 - h * .6} ${x + d} ${760 - h}Q${x + 6} ${760 - h * .5} ${x + 8} 760Z`} fill={i % 3 ? '#437742' : '#7fa37e'} />; })}</g>
  {beds[id].front.map(([x, h, lean, kind, size, tint], i, all) => <Plant key={i} x={x} base={770} h={h} lean={lean} kind={kind} tint={tint} size={size} leaves={i === all.length - 1 ? 5 : 3} width={i === all.length - 1 ? 13 : 7} green={i % 2 ? '#437742' : '#345532'} leafScale={i === all.length - 1 ? 1.5 : 1} />)}
</svg>;

/** One screen, three programs: choose one and its bed grows in. All three are in the HTML. */
export default function SeedPicker({ title, page = false, children = 'Three virtual programs, from getting started to presenting your findings.' }) {
  const [chosen, setChosen] = useState(0), regrow = useRef(false);
  const Title = page ? 'h1' : 'h2', Name = page ? 'h2' : 'h3';
  const play = root => {
    const tl = gsap.timeline();
    [...root.querySelectorAll('.picker-panel.is-chosen .bed > .plant')].reverse().forEach((p, i) => grow(tl, p, i * .07, .75));
    return tl;
  };
  const ref = useScenes((g, el) => { g.timeline({ scrollTrigger: { trigger: el.querySelector('.picker'), start: 'top 70%', once: true, onEnter: () => play(el) } }); });
  useEffect(() => {
    if (!regrow.current) return;
    regrow.current = false;
    if (!matchMedia(MOVE).matches) return;
    const tl = play(ref.current);
    return () => { tl.progress(1).kill(); };
  }, [chosen]);
  // Keyboard choices switch at once; a click or tap plays the bed growing in.
  const choose = (i, e) => { if (i === chosen) return; regrow.current = e.detail > 0; setChosen(i); };
  return <section className="seeds t-cream" aria-labelledby="seeds-title" ref={ref}><div className="wrap">
    <div className="seeds-head"><Title id="seeds-title">{title}</Title><p>{children}</p></div>
    <div className="picker">
      <div className="picker-tabs" role="group" aria-label="Choose a program">{tracks.map((t, i) => <button key={t.id} type="button" aria-pressed={i === chosen} onClick={e => choose(i, e)}>{about[t.id].tab}</button>)}</div>
      {tracks.map((t, i) => <article key={t.id} id={t.id} className={`picker-panel${i === chosen ? ' is-chosen' : ''}`}>
        <div className="picker-art"><Bed id={t.id} /></div>
        <div className="picker-text">
          <Name>{t.name}</Name>
          <p><b>{t.title}</b> {t.desc}</p>
          <dl>
            <div><dt>Best for</dt><dd>{t.type}</dd></div>
            <div><dt>You’ll learn</dt><dd>{t.outcomes.map(o => <span key={o}>{o}</span>)}</dd></div>
            <div><dt>You finish with</dt><dd>{about[t.id].yields}</dd></div>
            <div><dt>Time</dt><dd>{t.id === 'intro' ? 'Confirm on the official site' : t.meta.replace(' · ', ', ').replace('Flexible', 'flexible')}</dd></div>
          </dl>
          <Apply />
        </div>
      </article>)}
    </div>
  </div></section>;
}
