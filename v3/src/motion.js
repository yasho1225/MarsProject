import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export const MOVE = '(prefers-reduced-motion: no-preference)';

/** Lenis smooths the mouse wheel and the jump links. A finger on a phone keeps the phone's own scrolling. */
export function useSmoothScroll() {
  useEffect(() => {
    if (!matchMedia(MOVE).matches) return;
    let lenis, gone = false, tick;
    import('lenis').then(({ default: Lenis }) => {
      if (gone) return;
      gsap.registerPlugin(ScrollTrigger);
      lenis = new Lenis({ lerp: .14, anchors: { duration: 1.1 } });
      lenis.on('scroll', ScrollTrigger.update);
      tick = time => lenis.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      ScrollTrigger.addEventListener('refresh', () => lenis.resize());
    });
    return () => { gone = true; if (tick) gsap.ticker.remove(tick); lenis?.destroy(); };
  }, []);
}

/** Inside a section: each row is ruled off and set down as you reach it, and the steps are ticked off one by one. */
export function useSectionMotion(ref) {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add(MOVE, () => {
      const q = gsap.utils.selector(ref.current);
      // Rows already on screen are left alone, so nothing the reader can see blinks away.
      // Only the first list on a page does this, and the mentors as you meet them. Everywhere else the rows are simply there.
      const first = document.querySelector('main .sec') === ref.current || q('.people').length;
      const rows = (first ? q('.rows > div, .list > li') : []).filter(el => el.getBoundingClientRect().top > innerHeight * .96);
      const inside = el => [...el.children];
      rows.forEach(el => { gsap.set(el, { '--line': 0 }); gsap.set(inside(el), { opacity: 0, y: 22 }); });
      ScrollTrigger.batch(rows, {
        start: 'top 93%', once: true, interval: .08, batchMax: 4,
        onEnter: els => els.forEach((el, i) => {
          gsap.to(el, { '--line': 1, duration: .8, delay: i * .09, ease: 'power3.inOut' });
          gsap.to(inside(el), { opacity: 1, y: 0, duration: .6, delay: .08 + i * .09, stagger: .07, ease: 'power3.out', clearProps: 'opacity,transform' });
        })
      });
      // Opening or closing an answer moves everything below it, so the positions are measured again.
      const remeasure = () => ScrollTrigger.refresh();
      ref.current.addEventListener('toggle', remeasure, true);
      const stop = () => ref.current?.removeEventListener('toggle', remeasure, true);
      // The mentors' names are underlined in red pencil as you reach them.
      q('.studies li').forEach(li => gsap.fromTo(li, { '--mark': 0 }, { '--mark': 1, ease: 'none', scrollTrigger: { trigger: li, start: 'top 82%', end: 'top 52%', scrub: .3 } }));
      const steps = q('.steps')[0];
      if (!steps) return stop;
      steps.classList.add('live');
      const items = [...steps.children];
      items.forEach((li, i) => {
        ScrollTrigger.create({ trigger: li, start: 'top 66%', end: 'max', toggleClass: { targets: li, className: 'done' } });
        // The line reaches the next number just as that number fills in.
        if (items[i + 1]) gsap.fromTo(li, { '--walked': 0 }, { '--walked': 1, ease: 'none', scrollTrigger: { trigger: li, start: 'top 66%', endTrigger: items[i + 1], end: 'top 66%', scrub: true } });
      });
      return () => { stop(); steps.classList.remove('live'); };
    });
    return () => mm.revert();
  }, []);
}

/** A line that starts narrow and widens as it is reached: the closing question, and the 48 hours. */
export function useWidening(ref, what = 'h2', from = '75%', to = '100%') {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add(MOVE, () => {
      gsap.fromTo(ref.current.querySelector(what), { '--wide': from }, { '--wide': to, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top 80%', end: 'top 10%', scrub: .4 } });
    });
    return () => mm.revert();
  }, []);
}
