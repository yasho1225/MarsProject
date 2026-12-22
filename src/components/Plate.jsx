import { useEffect, useRef } from 'react';
import { plates } from '../content.js';

/** Says what an image is and where it came from. */
export function Credit({ id, lead, className = '' }) {
  const p = plates[id];
  return <figcaption className={`credit ${className}`}>{lead && <strong>{lead} </strong>}{p.what} <a href={p.source}>{p.credit}</a></figcaption>;
}

/** Archive image with a magnifying lens for pointers and an enlargement slider for keyboard and touch. */
export const PlateCaption = ({ topic, zoom, setZoom }) => <>
  <span><strong>{topic.title}.</strong> <a href={topic.source}>{topic.credit}</a></span>
  <label className="loupe-zoom">Image enlargement <input type="range" min="100" max="250" step="10" value={zoom} onChange={e => setZoom(+e.target.value)} /><output>{zoom}%</output></label>
</>;
export function Loupe({ topic, zoom, setZoom }) {
  const box = useRef(null), lens = useRef(null);
  useEffect(() => {
    const el = box.current, glass = lens.current;
    if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const power = 2.4;
    const move = e => {
      const img = el.querySelector('img').getBoundingClientRect(), b = el.getBoundingClientRect();
      const x = e.clientX, y = e.clientY, size = glass.offsetWidth;
      const inside = x > img.left && x < img.right && y > img.top && y < img.bottom;
      el.classList.toggle('is-looking', inside);
      if (!inside) return;
      glass.style.transform = `translate(${x - b.left - size / 2}px, ${y - b.top - size / 2}px)`;
      glass.style.backgroundSize = `${img.width * power}px ${img.height * power}px`;
      glass.style.backgroundPosition = `${size / 2 - (x - img.left) * power}px ${size / 2 - (y - img.top) * power}px`;
    };
    const leave = () => el.classList.remove('is-looking');
    el.addEventListener('pointermove', move); el.addEventListener('pointerleave', leave);
    return () => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave); };
  }, []);
  return <figure className="loupe">
    <div className="loupe-frame" ref={box}>
      <img src={topic.src} width={topic.w} height={topic.h} alt={topic.alt} loading="lazy" style={{ transform: `scale(${zoom / 100})` }} />
      <span className="loupe-glass" ref={lens} style={{ backgroundImage: `url(${topic.src})` }} aria-hidden="true" />
    </div>
    <figcaption><PlateCaption topic={topic} zoom={zoom} setZoom={setZoom} /></figcaption>
  </figure>;
}
