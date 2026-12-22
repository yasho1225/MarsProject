import { useEffect } from 'react';

const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Opens each [data-open] picture once, the first time it is properly on screen. CSS does the rest. */
export function useOpening() {
  useEffect(() => {
    const io = new IntersectionObserver(seen => seen.forEach(e => {
      // Anything already scrolled past counts as seen, so nothing is left closed.
      if (e.isIntersecting || e.boundingClientRect.top < 0) { e.target.classList.add('is-open'); io.unobserve(e.target); }
    }), { rootMargin: '0px 0px -15% 0px' });
    document.querySelectorAll('[data-open]').forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);
}

/** Light wheel smoothing for mice. Touch, keyboard and reduced motion keep the browser's own scrolling. */
export function useSmoothScroll() {
  useEffect(() => {
    if (calm() || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    let lenis, gone = false;
    import('lenis').then(({ default: Lenis }) => { if (!gone) lenis = new Lenis({ lerp: .14, autoRaf: true, prevent: n => Boolean(n.closest?.('dialog')) }); });
    return () => { gone = true; lenis?.destroy(); };
  }, []);
}
