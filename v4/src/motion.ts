import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

const MOVE = '(prefers-reduced-motion: no-preference)';

/**
 * One idea moves on this site: the mentor's pen. Every mark draws itself, stroke after stroke, when its line is read.
 * [data-pen="selector"] marks wait for the element they answer. Without motion or scripts the marks are simply there.
 */
export function usePen() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia(ref);
    mm.add(MOVE, () => {
      gsap.utils.toArray<HTMLElement>('[data-pen]').forEach(mark => {
        const strokes = mark.querySelectorAll('path'), words = mark.querySelectorAll('.hand');
        const now = mark.dataset.pen === 'now';
        const tl = gsap.timeline(now ? { delay: 0.7 } : { scrollTrigger: { trigger: mark.dataset.pen || mark.closest('.turn') || mark, start: 'center 84%', toggleActions: 'play none none reverse' } });
        strokes.forEach(s => tl.fromTo(s, { strokeDashoffset: 1, autoAlpha: 0 }, { strokeDashoffset: 0, duration: Number(s.dataset.time ?? 0.5), ease: 'power2.inOut' }, '>').set(s, { autoAlpha: 1 }, '<'));
        if (words.length) tl.fromTo(words, { clipPath: 'inset(-30% 100% -30% -5%)' }, { clipPath: 'inset(-30% -5% -30% -5%)', duration: 0.7, ease: 'power1.inOut', stagger: 0.5 });
      });
    });
    return () => mm.revert();
  }, []);
  useEffect(() => {
    if (!matchMedia(MOVE).matches || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const lenis = new Lenis({ lerp: 0.14, anchors: true });
    const tick = (time: number) => lenis.raf(time * 1000);
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(tick);
    return () => { gsap.ticker.remove(tick); lenis.destroy(); };
  }, []);
  return ref;
}
