import { useEffect, useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

if (typeof window !== 'undefined') gsap.registerPlugin(ScrollTrigger);
export { gsap, ScrollTrigger };
export const useIsoLayout = typeof window === 'undefined' ? useEffect : useLayoutEffect;
export const WIDE = '(min-width: 900px) and (min-height: 600px)';
const CALM = '(prefers-reduced-motion: reduce)';

/** Run a GSAP setup scoped to a ref. Nothing runs under reduced motion, so markup must read correctly at rest. */
export function useScene(setup) {
  const ref = useRef(null);
  useIsoLayout(() => {
    const mm = gsap.matchMedia(ref);
    mm.add({ wide: WIDE, narrow: 'all', calm: CALM }, ctx => {
      if (ctx.conditions.calm) return;
      return setup(ref.current, { wide: ctx.conditions.wide });
    });
    return () => mm.revert();
  }, []);
  return ref;
}

let lenis = null;
export function scrollTo(y, { instant = false, done } = {}) {
  if (lenis && !instant) lenis.scrollTo(y, { duration: 0.9, easing: t => 1 - (1 - t) ** 4, force: true, onComplete: done });
  else { window.scrollTo({ top: y, behavior: 'instant' }); lenis?.resize(); done?.(); }
}

/** Page-wide smooth scrolling plus in-page links that also move keyboard focus. */
export function useSmoothScroll() {
  useEffect(() => {
    let tick;
    if (!matchMedia(CALM).matches) {
      lenis = new Lenis({ lerp: 0.12, autoRaf: false });
      lenis.on('scroll', ScrollTrigger.update);
      tick = t => lenis?.raf(t * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    }
    const goTo = (hash, instant) => {
      const target = hash.length > 1 && document.getElementById(hash.slice(1));
      if (!target) return false;
      const focus = target.matches('h1,h2,h3,main') ? target : target.querySelector('h1,h2,h3') || target;
      scrollTo(window.scrollY + target.getBoundingClientRect().top, { instant, done: () => { if (!focus.hasAttribute('tabindex')) focus.tabIndex = -1; focus.focus({ preventScroll: true }); } });
      return true;
    };
    const click = e => {
      const a = e.target.closest?.('a[href^="#"]');
      if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const hash = a.getAttribute('href');
      if (goTo(hash, e.detail === 0)) { e.preventDefault(); if (location.hash !== hash) history.pushState(null, '', hash); }
    };
    document.addEventListener('click', click);
    // Fonts and pinned scenes change page height, so settle a deep link once both are ready.
    document.fonts.ready.then(() => { ScrollTrigger.refresh(); if (location.hash) goTo(location.hash, true); });
    return () => { document.removeEventListener('click', click); if (tick) gsap.ticker.remove(tick); lenis?.destroy(); lenis = null; };
  }, []);
}
