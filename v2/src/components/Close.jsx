import { Apply } from './Layout.jsx';
import { Meadow, lateField } from './Flora.jsx';
import { grow, useScenes } from '../motion.js';

/** The end of a page: one line, one button, and a meadow that grows as you reach it. */
export default function Close({ title, field = lateField, question, children }) {
  const ref = useScenes((gsap, el) => {
    const tl = gsap.timeline({ scrollTrigger: { trigger: el.querySelector('.meadow'), start: 'top 96%', end: 'bottom 92%', scrub: .5 } });
    // The tallest flower opens last, after everything around it.
      const plants = [...el.querySelectorAll('.plant')], last = plants.reduce((a, b) => +b.dataset.top < +a.dataset.top ? b : a);
    plants.filter(p => p !== last).forEach((p, i) => grow(tl, p, i * (field === lateField ? .035 : .3), .9)); grow(tl, last, .9, 1.5);
  });
  return <section className="close t-sun" ref={ref}><div className="wrap">
    <h2>{title}</h2>
    <div><p className="small">You’ll apply on the official Project MARS website. If you’re under 18, look through the form with a parent or guardian first.</p><div className="actions"><Apply />{children}</div></div>
  </div>{question && <p className="plot-sign close-sign" aria-hidden="true"><span>{question}</span></p>}<Meadow className="late" field={field} fit="xMaxYMax slice" /></section>;
}
