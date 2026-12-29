import Lenis from 'lenis';
import { flushSync } from 'react-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Registered on load, because page effects run before the app's own.
if (typeof window !== 'undefined') gsap.registerPlugin(ScrollTrigger);

export let lenis: Lenis | null = null;
export const reduced = () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Lenis eases native wheel scrolling and shares GSAP's clock. Touch, keyboard and scrollbars stay native. */
export function startSmooth(lerp: number) {
  if (reduced()) return () => {};
  const l = new Lenis({ lerp, anchors: false });
  lenis = l;
  l.on('scroll', ScrollTrigger.update);
  const tick = (t: number) => l.raf(t * 1000);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);
  return () => { gsap.ticker.remove(tick); l.destroy(); lenis = null; };
}
export function scrollToTop() { if (lenis) lenis.scrollTo(0, { immediate: true, force: true }); else scrollTo(0, 0); }
export function scrollToEl(el: Element, offset = -90, immediate = false) {
  if (lenis && !immediate) lenis.scrollTo(el as HTMLElement, { offset, duration: 0.9 });
  else scrollTo(0, el.getBoundingClientRect().top + scrollY + offset);
}
/** Puts the page back where it was left. Tall sections may still be measuring themselves, so it tries for a moment. */
export function restoreTo(y: number) {
  let n = 0;
  const go = () => {
    ScrollTrigger.refresh();
    if (lenis) { lenis.resize(); lenis.scrollTo(y, { immediate: true, force: true }); } else scrollTo(0, y);
    if (Math.abs(scrollY - y) > 4 && n++ < 12) setTimeout(go, 60);
  };
  go();
}
/** Opens one item and closes another without moving the one that was pressed. */
export function holdStill(el: Element, change: () => void) {
  const was = el.getBoundingClientRect().top;
  flushSync(change);
  const y = scrollY + el.getBoundingClientRect().top - was;
  if (lenis) { lenis.resize(); lenis.scrollTo(y, { immediate: true, force: true }); } else scrollTo(0, y);
}
