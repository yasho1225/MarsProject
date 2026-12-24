import { links, tracks } from '../content.js';
import { Plant } from './Flora.jsx';
import { grow, useScenes } from '../motion.js';

// Each program has its own flower, taller as the work gets longer.
const flowers = {
  intro: { h: 128, lean: 8, kind: 'tulip', size: 1.05, leaves: 3 },
  fair: { h: 190, lean: -8, kind: 'cosmos', size: 1.25, leaves: 4 },
  journal: { h: 236, lean: 8, kind: 'allium', size: 1.2, leaves: 5 }
};

/** The three programs, one to a row, all of it in view. */
export default function ProgramList({ page = false }) {
  const Name = page ? 'h2' : 'h3';
  const ref = useScenes((gsap, el) => { el.querySelectorAll('li').forEach(li => { const p = li.querySelector('.plant'); if (p) grow(gsap.timeline({ scrollTrigger: { trigger: p.ownerSVGElement, start: 'top 92%', end: 'bottom 97%', scrub: .5 } }), p); }); });
  return <ul className="plots" ref={ref}>{tracks.map(t => <li key={t.id} id={t.id}>
    <svg viewBox="0 0 160 330" preserveAspectRatio="xMidYMax meet" aria-hidden="true"><Plant x={80} base={332} leafScale={1.15} width={6} {...flowers[t.id]} /></svg>
    <div className="plot-name"><Name>{t.name}</Name><p>{t.weeks}{t.time && `, ${t.time.toLowerCase()}`}</p></div>
    <div className="plot-about"><p>{t.desc}</p>
      {page ? <div className="learn"><p>You’ll work on</p><div>{t.outcomes.map(o => <p key={o}>{o}</p>)}</div></div> : <a className="more" href={`programs.html#${t.id}`}>What you’ll learn<span className="sr"> in {t.name}</span></a>}
      {page && !t.time && <a className="more" href={links.email}>Ask how long it runs</a>}
    </div>
  </li>)}</ul>;
}
