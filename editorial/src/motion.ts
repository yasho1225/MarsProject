import { useEffect, type RefObject } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger, useGSAP);
export { gsap, ScrollTrigger };
export const MOTION_OK = '(prefers-reduced-motion: no-preference)';

/** Smooth wheel scrolling for mouse users. Touch and reduced motion keep native scrolling. */
export function useLenis() {
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(`${MOTION_OK} and (pointer: fine)`, () => {
      const lenis = new Lenis({ lerp: 0.14, anchors: true });
      const tick = (time: number) => lenis.raf(time * 1000);
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      return () => { gsap.ticker.remove(tick); lenis.destroy(); };
    });
    document.fonts.ready.then(() => ScrollTrigger.refresh());
    return () => mm.revert();
  }, []);
}

/** Runs an animation inside `scope` only when the visitor hasn't asked for less motion. */
export function useMotion(scope: RefObject<HTMLElement | null>, run: (root: HTMLElement) => void, media = '') {
  useGSAP(() => {
    const root = scope.current;
    if (!root) return;
    const mm = gsap.matchMedia();
    mm.add(media ? `${MOTION_OK} and ${media}` : MOTION_OK, () => run(root));
  }, { scope });
}

/** List commas swing upright once, as their line is reached. */
export function turnCommas(marks: Element[]) {
  marks.forEach(mark => {
    gsap.from(mark, { rotate: -180, duration: 0.7, ease: 'power3.inOut', scrollTrigger: { trigger: mark, start: 'top 82%', once: true } });
  });
}
