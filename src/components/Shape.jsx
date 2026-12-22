import { useEffect, useRef } from 'react';
import { MOVE, useScenes } from '../motion.js';
import { drawShape, run } from '../strands.js';

/** A tangle that settles into a shape as it scrolls into view. */
export default function Shape({ shape, ink }) {
  const order = useRef(1), canvas = useRef(null);
  const box = useScenes((gsap, el) => { gsap.fromTo(order, { current: 0 }, { current: 1, ease: 'none', scrollTrigger: { trigger: el, start: 'top 85%', end: 'top 12%', scrub: .5 } }); });
  useEffect(() => run(canvas.current, (c, W, H, t) => drawShape(c, W, H, shape, order.current, t, ink), !matchMedia(MOVE).matches), []);
  return <div className="shape" ref={box} aria-hidden="true"><canvas ref={canvas} /></div>;
}
