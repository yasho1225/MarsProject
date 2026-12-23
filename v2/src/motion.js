import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export const MOVE = '(prefers-reduced-motion: no-preference)';

/** Runs GSAP scenes inside `ref` while motion is welcome, and undoes them cleanly when it is not. */
export function useScenes(build) {
  const ref = useRef(null);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia(ref);
    mm.add(MOVE, () => build(gsap, ref.current));
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    return () => mm.revert();
  }, []);
  return ref;
}

/** Grows one plant: the stem rises, leaves unfold, then the bloom opens. */
export function grow(tl, plant, at = 0, speed = 1) {
  const leaves = plant.querySelectorAll('.sprout:not(.bloom)');
  tl.fromTo(plant.querySelector('.stem'), { strokeDasharray: '1000 1200', strokeDashoffset: 1100 }, { strokeDashoffset: 0, duration: .9 * speed, ease: 'power2.out' }, at);
  if (leaves.length) tl.fromTo(leaves, { attr: { transform: 'scale(0)' } }, { attr: { transform: 'scale(1)' }, duration: .5 * speed, stagger: .08 * speed, ease: 'power2.out' }, at + .3 * speed);
  const bloom = plant.querySelector('.bloom');
  if (bloom) tl.fromTo(bloom, { attr: { transform: 'scale(0)' } }, { attr: { transform: 'scale(1)' }, duration: .8 * speed, ease: 'back.out(1.5)' }, at + .55 * speed);
}

/** Light wheel smoothing for mice. Touch, keyboard and reduced motion keep the browser's own scrolling. */
export function useSmoothScroll() {
  useEffect(() => {
    if (!matchMedia(MOVE).matches || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    let lenis, gone = false;
    import('lenis').then(({ default: Lenis }) => { if (!gone) lenis = new Lenis({ lerp: .13, autoRaf: true, anchors: true, prevent: n => Boolean(n.closest?.('dialog')) }); });
    return () => { gone = true; lenis?.destroy(); };
  }, []);
}
