import { useEffect, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);
const MOVE = '(prefers-reduced-motion: no-preference)';

/** Lenis smooths the wheel. Touch, keyboard and reduced motion keep the browser's own scrolling. */
export function useSmoothScroll() {
  useEffect(() => {
    if (!matchMedia(MOVE).matches || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    let lenis, tick, gone = false;
    import('lenis').then(({ default: Lenis }) => {
      if (gone) return;
      lenis = new Lenis({ lerp: .13, anchors: { duration: 1.1 } });
      lenis.on('scroll', ScrollTrigger.update);
      tick = time => lenis.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    });
    return () => { gone = true; if (tick) gsap.ticker.remove(tick); lenis?.destroy(); };
  }, []);
}

/** Sets --tall on a pile of paper to the height of its longest sheet, at any width and text size. */
const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;
export function useTallest(pile, selector) {
  useIsoLayoutEffect(() => {
    const sheets = [...pile.current.querySelectorAll(selector)];
    const fit = () => {
      if (!pile.current) return;
      const heights = sheets.map(s => s.offsetHeight), tall = Math.max(...heights);
      pile.current.style.setProperty('--tall', tall + 'px');
    };
    const watch = new ResizeObserver(fit);
    sheets.forEach(s => watch.observe(s));
    fit();
    return () => watch.disconnect();
  }, []);
}

/** Everything that follows the scroll. `scope` is the page. */
export function useFolders(scope, setOpen) {
  useGSAP(() => {
    const q = gsap.utils.selector(scope);
    const drawer = q('.drawer')[0];

    // The fanned-out folders close up into the row of tabs. This is the navigation arriving, so it runs for everyone.
    gsap.fromTo(drawer, { '--shut': 0 }, { '--shut': 1, ease: 'none', scrollTrigger: { trigger: drawer, start: () => 'top ' + Math.min(innerHeight, drawer.getBoundingClientRect().top + scrollY), end: 'top top', scrub: true, invalidateOnRefresh: true } });

    // The tab of the folder you are reading stands up.
    q('.folder').forEach((folder, i) => ScrollTrigger.create({
      trigger: folder, start: 'top 110px', end: 'bottom 110px',
      onToggle: self => { if (self.isActive) setOpen(i); }
    }));
    ScrollTrigger.create({ trigger: q('.folder')[0], start: 'top 110px', onLeaveBack: () => setOpen(-1) });

    // A folder's own tab fades as it reaches the same tab in the row, so the name isn't shown twice.
    q('.folder').slice(1).forEach(folder => gsap.fromTo(folder, { '--label': 1 }, { '--label': 0, ease: 'none', scrollTrigger: { trigger: folder, start: 'top 150px', end: 'top 105px', scrub: true } }));

    // Sizes are final once the fonts are in. Arriving on a link to a section then goes straight to it.
    document.fonts.ready.then(() => {
      ScrollTrigger.refresh();
      const target = location.hash && document.getElementById(location.hash.slice(1));
      if (target) target.scrollIntoView({ behavior: 'instant' });
      requestAnimationFrame(() => document.documentElement.classList.add('ready'));
    });
  }, { scope });
}

/** Opening an answer changes the page height, so the scroll positions are measured again. */
export const remeasure = () => ScrollTrigger.refresh();
