import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export const MOVE = '(prefers-reduced-motion: no-preference)';

/** Runs GSAP scenes inside `ref` while motion is welcome, and undoes them cleanly when it is not. */
export function useScenes(build, query = MOVE) {
  const ref = useRef(null);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia(ref);
    mm.add(query, () => build(gsap, ref.current));
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    return () => mm.revert();
  }, []);
  return ref;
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
