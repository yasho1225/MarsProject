import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MOVE } from './motion.js';

const pad = i => String(i).padStart(2, '0');
// frames: how many angles were rendered. rest: the one the still picture shows.
const objects = {
  microscope: { width: 960, height: 960, frames: 21, rest: 4, still: 'microscope-04' },
  notebook: { width: 1300, height: 1130, frames: 11, rest: 5 },
  board: { width: 1300, height: 1000, frames: 11, rest: 5 },
  journals: { width: 1300, height: 1130, frames: 11, rest: 5 },
  clipboard: { width: 1300, height: 1300, frames: 11, rest: 5 },
  glassware: { width: 1300, height: 1130 }
};

/**
 * One of the Blender objects. Scrolling turns it, as if you were walking past.
 * The still picture stays up until every angle has loaded, and for good with reduced motion.
 */
export function Picture({ name, className = '', eager, alt = '' }) {
  const box = useRef(null), canvas = useRef(null), { width, height, frames, rest, still = name } = objects[name];
  useEffect(() => {
    if (!frames) return;
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia(), hero = name === 'microscope';
    mm.add(MOVE, () => {
      const el = box.current, c = canvas.current, ctx = c.getContext('2d'), at = { turn: rest, lean: 0 };
      let images = [], drawn = -1, live = true, asked = false;
      const draw = () => {
        const f = gsap.utils.clamp(0, frames - 1, at.turn + at.lean), a = Math.floor(f), mix = f - a;
        if (!images.length || Math.abs(f - drawn) < .02) return;
        drawn = f;
        ctx.globalAlpha = 1; ctx.clearRect(0, 0, c.width, c.height); ctx.drawImage(images[a], 0, 0);
        // Between two angles, the next one is laid over the last.
        if (mix > .02) { ctx.globalAlpha = mix; ctx.drawImage(images[a + 1], 0, 0); }
      };
      const load = async () => {
        if (asked) return; asked = true;
        const all = await Promise.all(Array.from({ length: frames }, async (_, i) => { const im = new Image(); im.src = `objects/${name}-${pad(i)}.webp`; await im.decode(); return im; })).catch(() => []);
        if (!live || !all.length) return;
        images = all; c.width = all[0].naturalWidth; c.height = all[0].naturalHeight; draw(); el.classList.add('turning');
      };
      const turn = gsap.quickTo(at, 'turn', { duration: .55, ease: 'power2.out', onUpdate: draw });
      const begin = () => {
        if (hero) load(); else ScrollTrigger.create({ trigger: el, start: 'top 220%', once: true, onEnter: load });
      };
      // The other angles wait until the page itself has loaded.
      if (document.readyState === 'complete') begin(); else addEventListener('load', begin, { once: true });
      ScrollTrigger.create(hero
        ? { start: 0, end: () => el.getBoundingClientRect().bottom + scrollY, onUpdate: s => turn(rest + s.progress * (frames - 1 - rest)) }
        : { trigger: el, start: 'top bottom', end: 'bottom top', onUpdate: s => turn(s.progress * (frames - 1)), onRefresh: s => turn(s.progress * (frames - 1)) });
      const lean = e => { if (e.pointerType === 'mouse') gsap.to(at, { lean: (.5 - e.clientX / innerWidth) * 6, duration: .9, ease: 'power2.out', overwrite: 'auto', onUpdate: draw }); };
      if (hero) addEventListener('pointermove', lean, { passive: true });
      return () => { live = false; removeEventListener('load', begin); removeEventListener('pointermove', lean); el.classList.remove('turning'); };
    });
    return () => mm.revert();
  }, []);
  return (
    <div ref={box} className={`picture ${className}`} style={{ aspectRatio: `${width} / ${height}` }}>
      <img src={`objects/${still}.webp`} width={width} height={height} alt={alt} loading={eager ? 'eager' : 'lazy'} fetchPriority={name === 'microscope' ? 'high' : undefined} decoding="async" />
      {frames && <canvas ref={canvas} aria-hidden="true" />}
    </div>
  );
}
