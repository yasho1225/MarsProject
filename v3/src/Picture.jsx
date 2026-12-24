import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MOVE } from './motion.js';

const pad = i => String(i).padStart(2, '0');
// The build puts all the renders of an object in one file, so a phone makes one request for it instead of 25.
const renders = (name, small, frames) => import.meta.env.DEV
  ? Promise.resolve(Array.from({ length: frames }, (_, i) => `objects/${small}${name}-${pad(i)}.webp`))
  : import(/* @vite-ignore */ new URL(`objects/${small}${name}.js`, document.baseURI).href).then(m => m.default);
// frames: how many moments of its action were rendered. rest: the one the still picture shows.
export const objects = {
  microscope: { width: 960, height: 960, frames: 31, rest: 4 },
  notebook: { width: 900, height: 750, frames: 25, rest: 24 },
  board: { width: 900, height: 643, frames: 25, rest: 24 },
  journals: { width: 900, height: 857, frames: 25, rest: 24 },
  clipboard: { width: 640, height: 640, frames: 17, rest: 0 },
  slide: { width: 900, height: 563, frames: 17, rest: 16 },
  draft: { width: 720, height: 626, frames: 21, rest: 0 }
};

/**
 * One of the Blender objects. Scrolling plays its one action: the board unfolds, the books settle into a stack.
 * The still picture stays up until every frame has loaded, and for good with reduced motion.
 * hold: on a wide screen its row stays put for a moment, and the action runs until the row lets go.
 */
export function Picture({ name, className = '', eager, hold, alt = '' }) {
  // An object at the top of a page starts at its first moment, and the first scroll sets it going.
  const box = useRef(null), canvas = useRef(null), { width, height, frames, rest } = objects[name];
  useEffect(() => {
    if (!frames) return;
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia(), hero = name === 'microscope';
    mm.add(MOVE, () => {
      const el = box.current, c = canvas.current, ctx = c.getContext('2d'), at = { turn: rest, lean: 0 };
      let images = [], drawn = -1, live = true, asked = false;
      const small = innerWidth < 821 ? 'small/' : '', row = hold && innerWidth > 820 && innerHeight > 560 ? el.closest('.show') : null;
      const draw = () => {
        // Always one whole render, never two mixed: a mix shows as a double image.
        const f = Math.round(gsap.utils.clamp(0, frames - 1, at.turn + at.lean));
        if (!images.length || f === drawn) return;
        drawn = f; ctx.clearRect(0, 0, c.width, c.height); ctx.drawImage(images[f], 0, 0);
      };
      const load = async () => {
        if (asked) return; asked = true;
        const all = await renders(name, small, frames).then(list => Promise.all(list.map(async src => { const im = new Image(); im.src = src; await im.decode(); return im; }))).catch(() => []);
        if (!live || !all.length) return;
        images = all; c.width = all[0].naturalWidth; c.height = all[0].naturalHeight; draw(); el.classList.add('turning');
      };
      const turn = gsap.quickTo(at, 'turn', { duration: .55, ease: 'power2.out', onUpdate: draw });
      const begin = () => {
        if (hero) load(); else ScrollTrigger.create({ trigger: el, start: 'top 190%', once: true, onEnter: load });
      };
      // The other angles wait until the page itself has loaded.
      if (document.readyState === 'complete') begin(); else addEventListener('load', begin, { once: true });
      ScrollTrigger.create(hero
        ? { start: 0, end: () => el.getBoundingClientRect().bottom + scrollY, onUpdate: s => turn(rest + s.progress * (frames - 1 - rest)) }
        : { ...(eager ? { start: 0, end: () => el.getBoundingClientRect().bottom + scrollY - innerHeight * .3 } : row ? { trigger: row, start: 'top 60%', end: 'bottom bottom' }  : { trigger: el, start: 'top 88%', end: innerWidth > 820 ? 'center 44%' : 'bottom 52%' }), onUpdate: s => turn(s.progress * (frames - 1)), onRefresh: s => turn(s.progress * (frames - 1)) });
      const lean = e => { if (e.pointerType === 'mouse') gsap.to(at, { lean: (.5 - e.clientX / innerWidth) * 10, duration: .9, ease: 'power2.out', overwrite: 'auto', onUpdate: draw }); };
      if (hero) addEventListener('pointermove', lean, { passive: true });
      return () => { live = false; removeEventListener('load', begin); removeEventListener('pointermove', lean); el.classList.remove('turning'); };
    });
    return () => mm.revert();
  }, []);
  return (
    <div ref={box} className={`picture ${className}`} style={{ aspectRatio: `${width} / ${height}` }}>
      <img src={`objects/${name}-${pad(rest)}.webp`} srcSet={`objects/small/${name}-${pad(rest)}.webp 560w, objects/${name}-${pad(rest)}.webp ${width}w`} sizes={name === 'microscope' ? '(max-width: 820px) 110vw, 70vw' : '(max-width: 820px) 90vw, 58vw'} width={width} height={height} alt={alt} loading={eager ? 'eager' : 'lazy'} fetchPriority={name === 'microscope' ? 'high' : undefined} decoding="async" />
      {frames && <canvas ref={canvas} aria-hidden="true" />}
    </div>
  );
}
