import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { frames, setFrame } from './Runner';

/** Ground covered in one full cycle, in drawing units. Feet stay planted when the animal moves at this rate. */
const stride: Record<string, number> = { walk: 330, hound: 760, deer: 780, steer: 700, gallop: 800, leap: 1050 };
const perPx = (svg: Element) => {
  const name = (svg as SVGElement).dataset.animal!;
  return (frames(svg) / stride[name]) * (460 / svg.clientWidth);
};

export function start(root: HTMLElement) {
  if (!document.documentElement.classList.contains('motion')) return;
  gsap.registerPlugin(ScrollTrigger);
  const $ = <T extends Element = HTMLElement>(s: string, el: Element = root) => el.querySelector<T>(s)!;
  const $$ = <T extends Element = HTMLElement>(s: string, el: Element = root) => [...el.querySelectorAll<T>(s)];
  const off: (() => void)[] = [];

  const lenis = new Lenis({ lerp: 0.12, anchors: true });
  lenis.on('scroll', ScrollTrigger.update);
  const tick = (t: number) => lenis.raf(t * 1000);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);
  off.push(() => { gsap.ticker.remove(tick); lenis.destroy(); });

  // Opening. The words stretch and gather with the horse; scrolling runs it on, then into the dark.
  const lead = $('.lead'), horse = $('.lead .runner');
  const words = $$('.l1 .w');
  const gait = { time: 0, scroll: 0, hand: 0 };
  const unit = () => Math.min(lead.clientWidth / 460, lead.clientHeight / 300);
  gsap.set(lead, { transformOrigin: () => `50% ${lead.clientHeight - 125 * unit()}px` });
  const run = () => {
    const f = 6 + gait.time + gait.scroll + gait.hand;
    setFrame(horse, f);
    const a = (f / 14) * Math.PI * 2;
    words.forEach((w, i) => { w.style.fontVariationSettings = `'wdth' ${(93.5 + 31.5 * Math.cos(a - 2.7 + i * 2.094)).toFixed(1)}`; });
  };
  run();
  gsap.to(gait, { time: 42, duration: 3.4, ease: 'power2.out', onUpdate: run });
  gsap.from(lead, { xPercent: -45, duration: 1.5, ease: 'power3.out' });
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    const to = gsap.quickTo(gait, 'hand', { duration: 0.5, ease: 'power2.out', onUpdate: run });
    const move = (e: PointerEvent) => to((e.clientX / innerWidth - 0.5) * 14);
    $('.hero').addEventListener('pointermove', move);
    off.push(() => $('.hero')?.removeEventListener('pointermove', move));
  }
  gsap.timeline({ scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom bottom', scrub: true, invalidateOnRefresh: true }, defaults: { ease: 'none' } })
    .to(gait, { scroll: 28, duration: 0.5, onUpdate: run })
    .to(lead, {
      scale: () => 14 * Math.max(innerWidth / (460 * unit()), innerHeight / (300 * unit())),
      transformOrigin: () => `50% ${lead.clientHeight - 125 * unit()}px`,
      x: () => innerWidth / 2 - (lead.offsetLeft + lead.offsetWidth / 2), y: () => innerHeight / 2 - (lead.offsetTop + lead.clientHeight - 125 * unit()),
      duration: 0.5, ease: 'power3.in'
    }, 0.5);

  // The experiment.
  const shots = $('.shots');
  const lis = $$('.shots li');
  const portrait = () => getComputedStyle(shots).gridTemplateColumns.split(' ').length === 3;
  const mid = () => {
    const [a, b] = !portrait() ? [lis[1], lis[2]] : [lis[2], lis[2]];
    return { x: (a.offsetLeft + b.offsetLeft + b.offsetWidth) / 2, y: a.offsetTop + a.offsetHeight / 2, w: b.offsetLeft + b.offsetWidth - a.offsetLeft };
  };
  const zoom = () => Math.min((innerWidth - 32) / mid().w, (innerHeight * 0.62) / lis[0].offsetHeight);
  gsap.timeline({ scrollTrigger: { trigger: '.story', start: 'top top', end: 'bottom bottom', scrub: true, invalidateOnRefresh: true }, defaults: { ease: 'none' } })
    .to('#ask, .s1', { autoAlpha: 0, yPercent: -30, duration: 0.6, ease: 'power2.in' }, 0.7)
    .fromTo('.s2', { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3 }, 1.3)
    .fromTo(lis, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.01, stagger: 0.13 }, 1.3)
    .fromTo($$('.shots img'), { filter: 'brightness(3)' }, { filter: 'brightness(1)', duration: 0.22, stagger: 0.13 }, 1.3)
    .to('.s2', { autoAlpha: 0, duration: 0.2 }, 3.4)
    .to(shots, {
      scale: zoom, x: () => shots.offsetWidth / 2 - mid().x, y: () => innerHeight * 0.4 - (shots.offsetTop + mid().y),
      transformOrigin: () => `${mid().x}px ${mid().y}px`, duration: 1, ease: 'power2.inOut'
    }, 3.4)
    .to(lis.filter((_, i) => i !== 2 && (i !== 1 || portrait())), { autoAlpha: 0, duration: 0.5 }, 3.5)
    .fromTo('.s3', { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3 }, 4.3)
    .to([shots, '.s3'], { autoAlpha: 0, duration: 0.35 }, 5.6)
    .fromTo('.s4', { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.5, ease: 'power2.out' }, 5.9)
    .to({}, { duration: 0.7 });

  // Each program has its own gait. The animal covers real ground, so its feet don't slide.
  $$('.prog').forEach(sec => {
    const svg = $('.runner', sec);
    const sky = $('.sky', sec);
    const leap = svg.dataset.animal === 'leap';
    ScrollTrigger.create({
      trigger: sec, start: 'top 55%', end: 'bottom 75%',
      onUpdate: self => {
        const w = svg.clientWidth, W = sky.clientWidth;
        const x = -w + (W + w) * self.progress * 1.02;
        let y = 0, f = (x + w) * perPx(svg);
        if (leap) {
          const h = $('h3', sec), c = h.offsetLeft + h.offsetWidth / 2 - w / 2, reach = h.offsetWidth / 2 + w * 0.32;
          const d = (x - c) / reach;
          if (Math.abs(d) < 1) { y = -(h.offsetHeight * 0.86) * (1 - d ** 4); f = 7 + d * 2.4; }
          else f = 7 + Math.sign(d) * 2.4 + (x - c - Math.sign(d) * reach) * perPx(svg);
        }
        svg.style.transform = `translate3d(${x}px,${y}px,0)`;
        setFrame(svg, f);
      }
    }).update();
  });

  // The steer goes by while you read who runs the place.
  const steer = $('.cross .runner');
  gsap.to({}, { ease: 'none', scrollTrigger: { trigger: '.cross', start: 'top bottom', end: 'bottom 5%', scrub: true, onUpdate: s => {
    const x = -steer.clientWidth + s.progress * (innerWidth + steer.clientWidth);
    steer.style.transform = `translate3d(${x}px,0,0)`;
    setFrame(steer, x * perPx(steer));
  } } });

  // Steps stretch open as they reach the middle of the screen.
  $$('.stretch').forEach(h => gsap.fromTo(h, { fontVariationSettings: "'wdth' 62" }, { fontVariationSettings: "'wdth' 104", ease: 'none', scrollTrigger: { trigger: h, start: 'top 95%', end: 'top 45%', scrub: true } }));

  // Everyone runs in once at the end and stops where the 1882 strip would have them.
  const cast = $$('.parade .runner');
  const last = cast.map(s => ({ s, f: [5, 6, 3, 1, 6][cast.indexOf(s)] }));
  const come = { d: 1 };
  const place = () => last.forEach(({ s, f }, i) => {
    const x = -come.d * innerWidth * (1.05 + (i % 3) * 0.16);
    s.style.transform = `translate3d(${x}px,0,0)`;
    setFrame(s, f + x * perPx(s));
  });
  place();
  gsap.to(come, { d: 0, duration: 3.2, ease: 'power2.out', onUpdate: place, scrollTrigger: { trigger: '.end', start: 'top 45%', once: true } });

  // The small horse on the menu shows how far down the page you are.
  const rail = $('.rail'), small = $('.rail .runner');
  ScrollTrigger.create({
    start: 0, end: 'max',
    onUpdate: s => {
      const x = s.progress * (rail.clientWidth - small.clientWidth);
      small.style.transform = `translate3d(${x}px,0,0)`;
      setFrame(small, 6 + x * perPx(small));
    }
  });

  document.fonts?.ready.then(() => ScrollTrigger.refresh());
  const ro = new ResizeObserver(() => ScrollTrigger.refresh());
  $$('.mentors, .questions, .help').forEach(e => ro.observe(e));
  off.push(() => ro.disconnect());
  return () => off.forEach(f => f());
}
