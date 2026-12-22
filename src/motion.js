import { useEffect } from 'react';

/** Marks each [data-in] element once, the first time it is properly on screen. CSS does the rest. */
export function useReveal() {
  useEffect(() => {
    const items = document.querySelectorAll('[data-in]');
    const io = new IntersectionObserver(seen => seen.forEach(e => {
      // Anything already scrolled past counts as seen, so nothing is ever left hidden.
      if (e.isIntersecting || e.boundingClientRect.top < 0) { e.target.classList.add('is-in'); io.unobserve(e.target); }
    }), { rootMargin: '0px 0px -18% 0px' });
    items.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);
}
