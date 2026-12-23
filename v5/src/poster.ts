import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

const LINES = 5;
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
/** Each line holds still for most of its turn, then hands over smoothly. */
const handover = (t: number) => { const x = clamp((t - 0.28) / 0.44, 0, 1); return x * x * x * (x * (x * 6 - 15) + 10); };

/**
 * The poster. Five lines share one screen. Scrolling opens them in turn: the open line's letters stretch
 * to take whatever height its details leave free. If the details can't fit, or motion isn't wanted, the page is a plain open list.
 */
export function usePoster() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const track = ref.current!, root = document.documentElement;
    if (!root.classList.contains('live')) return;
    gsap.registerPlugin(ScrollTrigger);
    const stage = track.querySelector<HTMLElement>('.stage')!, bar = track.querySelector<HTMLElement>('.bar')!;
    const bands = gsap.utils.toArray<HTMLElement>('.band', track);
    const words = bands.map(b => b.querySelector<SVGElement>('svg')!), more = bands.map(b => b.querySelector<HTMLElement>('.more')!);
    const at = { t: 0, intro: 0 };
    let room = 0, slim = 0, need: number[] = [], pad = 0, step = 1;

    const draw = () => {
      const from = clamp(Math.floor(at.t), 0, LINES), e = handover(at.t - from), open = room - slim * (LINES - 1);
      bands.forEach((band, i) => {
        const share = (state: number) => state === 0 ? room / LINES : state === i + 1 ? open : slim;
        const tall = mix(share(from), share(Math.min(LINES, from + 1)), e);
        const o = (from === i + 1 ? 1 - (from < LINES ? e : 0) : 0) + (from === i ? e : 0);
        const grow = gsap.parseEase('expo.out')(clamp(at.intro * 1.6 - i * 0.15, 0, 1));
        band.style.height = `${tall}px`;
        words[i].style.height = `${Math.max(1, mix(tall - pad * 2, open - need[i] - pad * 2, o)) * grow}px`;
        more[i].style.opacity = String(clamp(o * 2.4 - 1.4, 0, 1));
        band.toggleAttribute('data-open', o > 0.5);
      });
    };
    const measure = () => {
      root.classList.add('live');
      const h = stage.offsetHeight; // the small viewport, so a phone's address bar can't move anything
      const width = words[0].clientWidth;
      room = h - bar.offsetHeight;
      need = more.map(m => m.offsetHeight + h * 0.016);
      // Closed lines take what the open one doesn't need, so tall phones don't stretch the letters too far.
      slim = clamp((room - Math.max(...need) - width * 0.5) / (LINES - 1), Math.max(34, room * 0.09), room * 0.118);
      pad = clamp(slim * 0.15, 5, 14);
      const fits = need.every(n => room - slim * (LINES - 1) - n - pad * 2 >= slim * 0.9);
      root.classList.toggle('live', fits);
      if (!fits) { bands.forEach((b, i) => { b.style.height = ''; words[i].style.height = ''; more[i].style.opacity = ''; b.removeAttribute('data-open'); }); track.style.height = ''; return false; }
      step = h * 0.8; track.style.height = `${h + step * (LINES + 0.25)}px`;
      return true;
    };

    const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
    const lenis = fine ? new Lenis({ lerp: 0.12 }) : null;
    const tick = (time: number) => lenis?.raf(time * 1000);
    lenis?.on('scroll', ScrollTrigger.update); gsap.ticker.add(tick);
    let live = measure();
    const follow = gsap.quickTo(at, 't', { duration: 0.35, ease: 'power3', onUpdate: () => { if (live) draw(); } });
    const trigger = ScrollTrigger.create({ trigger: track, start: 'top top', end: 'bottom bottom', onUpdate: () => follow(clamp((scrollY - track.offsetTop) / step, 0, LINES)) });
    const go = (i: number, instant = false) => { const y = track.offsetTop + step * (i + 1); if (lenis && !instant) lenis.scrollTo(y, { duration: 1.1 }); else scrollTo({ top: y, behavior: instant ? 'instant' : 'smooth' }); };
    const click = (ev: MouseEvent) => {
      const id = (ev.target as Element).closest<HTMLAnchorElement>('a[href^="#"]')?.hash.slice(1), i = bands.findIndex(b => b.id === id);
      if (i < 0 || !live) return;
      ev.preventDefault(); history.replaceState(null, '', `#${id}`); go(i);
    };
    // Tabbing to a link in a closed line opens that line.
    const focus = (ev: FocusEvent) => { const i = more.findIndex(m => m.contains(ev.target as Node)); if (live && i >= 0 && !bands[i].hasAttribute('data-open')) go(i, true); };
    const resize = () => {
      const was = step, t = (scrollY - track.offsetTop) / step;
      live = measure(); ScrollTrigger.refresh();
      if (live && step !== was && t > 0 && t <= LINES) scrollTo({ top: track.offsetTop + step * t, behavior: 'instant' });
      if (live) draw();
    };
    stage.addEventListener('click', click); stage.addEventListener('focusin', focus);
    const watch = new ResizeObserver(resize); watch.observe(root.querySelector('.ruler')!);
    document.fonts.ready.then(resize);
    const start = bands.findIndex(b => `#${b.id}` === location.hash);
    if (live && start >= 0) { at.intro = 1; go(start, true); }
    const intro = gsap.to(at, { intro: 1, duration: start >= 0 ? 0 : 1.7, ease: 'none', onUpdate: () => { if (live) draw(); } });
    if (live) draw();
    return () => { intro.kill(); trigger.kill(); lenis?.destroy(); gsap.ticker.remove(tick); watch.disconnect(); stage.removeEventListener('click', click); stage.removeEventListener('focusin', focus); };
  }, []);
  return ref;
}
