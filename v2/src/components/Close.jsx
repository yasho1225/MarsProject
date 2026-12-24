import { Apply } from './Layout.jsx';
import { Meadow, lateField } from './Flora.jsx';
import { grow, useScenes } from '../motion.js';

/** The end of a page: one line, one button, and a meadow that grows as you reach it. */
export default function Close({ title, children }) {
  const ref = useScenes((gsap, el) => {
    const tl = gsap.timeline({ scrollTrigger: { trigger: el.querySelector('.meadow'), start: 'top 96%', end: 'bottom 92%', scrub: .5 } });
    el.querySelectorAll('.plant').forEach((p, i) => grow(tl, p, i * .05, 1));
  });
  return <section className="close t-sun" ref={ref}><div className="wrap">
    <h2>{title}</h2>
    <div><p className="small">You’ll apply on the official Project MARS website. If you’re under 18, look through the form with a parent or guardian first.</p><div className="actions"><Apply />{children}</div></div>
  </div><Meadow className="late" field={lateField} fit="xMaxYMax slice" /></section>;
}
