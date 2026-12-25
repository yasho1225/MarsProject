import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import type { Stage } from './stage';

gsap.registerPlugin(ScrollTrigger);
const clamp = (x: number) => Math.min(1, Math.max(0, x));
/** 0, 1, 2 with a hold on each and a quick move between. */
const stops = (p: number, n: number) => {
  const x = p * n, i = Math.min(n - 1, Math.floor(x)), f = x - i;
  if (i === n - 1) return i;
  const t = clamp((f - 0.62) / 0.38); return i + t * t * (3 - 2 * t);
};

/** The share of the programs scene spent on the three programs. The rest goes through the fruit. */
export const HOLD = 0.8;

let lenis: Lenis | null = null;
export const goTo = (target: number | HTMLElement, instant = false) => {
  if (lenis) lenis.scrollTo(target, { duration: 1.1, immediate: instant });
  else if (typeof target === 'number') scrollTo(0, target); else target.scrollIntoView();
};

export function startScroll(reduced: boolean) {
  if (reduced || lenis) return () => {};
  lenis = new Lenis({ lerp: 0.12, anchors: { duration: 1.1 } });
  lenis.on('scroll', ScrollTrigger.update);
  const tick = (t: number) => lenis?.raf(t * 1000);
  gsap.ticker.add(tick, false, true); gsap.ticker.lagSmoothing(0);
  return () => { gsap.ticker.remove(tick); lenis?.destroy(); lenis = null; };
}

export function wire(stage: Stage | null, reduced: boolean, on: { step: (i: number) => void; program: (i: number) => void; ground: (g: string) => void }) {
  const S = stage?.S;
  const snap = (v: number, n: number) => reduced ? Math.round(v * n) / n : v;
  const track = (trigger: string, start: string, end: string, fn: (p: number) => void) => {
    const st = ScrollTrigger.create({ trigger, start, end, onUpdate: s => fn(s.progress), onRefresh: s => fn(s.progress) });
    fn(st.progress); return st;
  };
  const all = [
    track('#start', 'top bottom', 'top top', p => { if (S) S.how = snap(p, 1); }),
    track('#start', 'top top', 'bottom bottom', p => { if (S) S.peel = snap(clamp((p - 0.02) / 0.94), 4); on.step(Math.min(3, Math.floor(p * 4.001))); }),
    track('#mentors', 'top bottom', 'top top', p => { if (S) { S.gather = snap(p, 1); S.fall = snap(clamp((p - 0.06) / 0.7), 1); }
      document.getElementById('start')!.style.setProperty('--leave', String(p)); document.getElementById('mentors')!.style.setProperty('--arrive', String(p)); }),
    track('#mentors', 'top top', 'bottom bottom', p => { if (S) { const t = clamp(p / 0.5); S.open = snap(t * t * (3 - 2 * t), 1); } }),
    track('#programs', 'top bottom', 'top top', p => { if (S) S.enter = snap(1 - p, 1); }),
    track('#programs', 'top top', 'bottom bottom', p => { const d = stops(Math.min(1, p / HOLD), 3); if (S) S.depth = reduced ? Math.round(d) : d; on.program(Math.round(d));
      // First the words leave, then the fruit grows, then it settles into the plain orange of the next section.
      const out = clamp((p - HOLD - 0.02) / (0.98 - HOLD)), css = document.getElementById('programs')!.style;
      if (S) S.dive = snap(clamp((out - 0.22) / 0.46), 1);
      css.setProperty('--gone', String(clamp(out * 4))); css.setProperty('--flood', String(snap(clamp((out - 0.38) / 0.24), 1)));
      if (p > 0 && p < 1) on.ground(out > 0.48 ? 'orange' : 'pale'); }),
    track('#ask', 'top bottom', 'top 15%', p => { if (S) S.end = snap(p, 1); }),
    ...gsap.utils.toArray<HTMLElement>('[data-ground]').map(el => ScrollTrigger.create({
      trigger: el, start: 'top 36px', end: 'bottom 36px', onToggle: s => { if (s.isActive) on.ground(el.dataset.ground!); }
    }))
  ];
  return () => all.forEach(t => t.kill());
}
