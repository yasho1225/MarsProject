import { useEffect } from 'react';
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

/** Everything that follows the scroll. `scope` is the page. */
export function useFolders(scope, setOpen) {
  useGSAP(() => {
    const q = gsap.utils.selector(scope);
    const drawer = q('.drawer')[0];

    // The fanned-out folders close up into the row of tabs. This is the navigation arriving, so it runs for everyone.
    gsap.fromTo(drawer, { '--shut': 0 }, { '--shut': 1, ease: 'none', scrollTrigger: { trigger: drawer, start: () => 'top ' + Math.min(innerHeight, drawer.getBoundingClientRect().top + scrollY), end: 'top top', scrub: true, invalidateOnRefresh: true } });

    // The tab of the folder you are reading stands up.
    q('.folder').forEach((folder, i) => ScrollTrigger.create({
      trigger: folder, start: 'top 45%', end: 'bottom 45%',
      onToggle: self => { if (self.isActive) setOpen(i); }
    }));
    ScrollTrigger.create({ trigger: q('.folder')[0], start: 'top 45%', onLeaveBack: () => setOpen(-1) });

    const mm = gsap.matchMedia();
    mm.add(MOVE, () => {
      // Once, on arrival: the questions slide up out of their folders.
      gsap.from(q('.slip > span'), { yPercent: 115, rotate: 0, duration: .9, ease: 'expo.out', stagger: .09, delay: .35, clearProps: 'transform' });

      // The next folder covers the last one, which falls back a little slower.
      q('.folder').slice(0, -1).forEach(folder => gsap.to(folder.firstElementChild, {
        y: 90, ease: 'none', scrollTrigger: { trigger: folder, start: 'bottom bottom', end: 'bottom top', scrub: true }
      }));

      // Its label fades just before it docks under the same tab in the row.
      q('.folder').slice(1).forEach(folder => gsap.fromTo(folder, { '--label': 1 }, { '--label': 0, ease: 'none', scrollTrigger: { trigger: folder, start: 'top 160px', end: 'top 105px', scrub: true } }));

      // Each answer rises off its line, like filling in a form.
      q('.fact').forEach(fact => gsap.timeline({ scrollTrigger: { trigger: fact, start: 'top 96%', end: 'top 72%', scrub: .4 } })
        .from(fact.querySelector('.fact-line'), { scaleX: 0, ease: 'none', duration: 1 })
        .from(fact.querySelector('.fact-answer span'), { yPercent: 105, ease: 'power2.out', duration: .8 }, .15));

      // Program sheets land on the pile slightly askew, and the ones below settle back.
      const sheets = q('.sheet');
      sheets.forEach((sheet, i) => {
        const page = sheet.firstElementChild;
        gsap.fromTo(page, { rotate: i % 2 ? 2.4 : -2.4 }, { rotate: 0, ease: 'none', scrollTrigger: { trigger: sheet, start: 'top bottom', end: 'top 25%', scrub: true } });
      });

      // The numbered slips straighten up as you reach each step.
      q('.num').forEach(num => gsap.from(num, { rotate: -14, scale: .9, duration: .5, ease: 'power3.out', scrollTrigger: { trigger: num, start: 'top 80%', toggleActions: 'play none none reverse' } }));
    });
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
