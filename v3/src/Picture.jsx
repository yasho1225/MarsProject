import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const MOVE = '(prefers-reduced-motion: no-preference)';
const sizes = { notebook: [1300, 1130], board: [1300, 1000], journals: [1300, 1130], glassware: [1300, 1130], clipboard: [1300, 1300] };

/** One of the Blender objects. It is set down gently as it comes into view. */
export function Picture({ name, className = '', eager }) {
  const ref = useRef(null), [width, height] = sizes[name];
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add(MOVE, () => { gsap.from(ref.current, { y: -34, rotation: -3, duration: .9, ease: 'power3.out', scrollTrigger: { trigger: ref.current, start: 'top 92%', once: true } }); });
    return () => mm.revert();
  }, []);
  return <img ref={ref} className={`picture ${className}`} src={`objects/${name}.webp`} width={width} height={height} alt="" loading={eager ? 'eager' : 'lazy'} decoding="async" />;
}

const FRAMES = 21, REST = 10, file = i => `objects/microscope-${String(i).padStart(2, '0')}.webp`;

/** The microscope turns as you scroll, and a little towards the pointer. */
export function Microscope() {
  const box = useRef(null), canvas = useRef(null);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add(MOVE, () => {
      const c = canvas.current, ctx = c.getContext('2d'), frames = [], at = { scroll: 0, lean: 0 };
      let drawn = -1, live = true;
      const draw = () => {
        const f = gsap.utils.clamp(0, FRAMES - 1, REST + at.scroll + at.lean), a = Math.floor(f), mix = f - a;
        if (Math.abs(f - drawn) < .02 || frames.length < FRAMES) return;
        drawn = f;
        ctx.globalAlpha = 1; ctx.clearRect(0, 0, c.width, c.height); ctx.drawImage(frames[a], 0, 0);
        if (mix > .02 && frames[a + 1]) { ctx.globalAlpha = mix; ctx.drawImage(frames[a + 1], 0, 0); }
      };
      const load = async () => {
        const all = await Promise.all(Array.from({ length: FRAMES }, async (_, i) => { const im = new Image(); im.src = file(i); await im.decode(); return im; })).catch(() => []);
        if (!live || !all.length) return;
        frames.push(...all); c.width = all[0].naturalWidth; c.height = all[0].naturalHeight; draw(); box.current?.classList.add('turning');
      };
      // The other angles wait until the page itself has loaded.
      if (document.readyState === 'complete') load(); else addEventListener('load', load, { once: true });
      gsap.to(at, { scroll: REST, ease: 'none', onUpdate: draw, scrollTrigger: { trigger: box.current, start: 'top top+=300', end: 'bottom top', scrub: .5 } });
      const lean = e => { if (e.pointerType === 'mouse') gsap.to(at, { lean: (.5 - e.clientX / innerWidth) * 7, duration: .9, ease: 'power2.out', overwrite: 'auto', onUpdate: draw }); };
      addEventListener('pointermove', lean, { passive: true });
      return () => { live = false; removeEventListener('load', load); removeEventListener('pointermove', lean); box.current?.classList.remove('turning'); };
    });
    return () => mm.revert();
  }, []);
  return (
    <div ref={box} className="microscope">
      <img src={file(REST)} width="960" height="960" alt="A microscope" fetchPriority="high" />
      <canvas ref={canvas} aria-hidden="true" />
    </div>
  );
}
