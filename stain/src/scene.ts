import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { stains, type PageId } from './palettes';
import { Stage, mixView, smooth, type Shot } from './stage';

gsap.registerPlugin(ScrollTrigger);

type Place = (w: number, h: number, phone: boolean) => Shot;
/** A quarter disc hanging in from the top right corner: `off` flattens the curve, `deep` says how far it reaches in. */
const corner = (off: number, deep: number, phoneDeep = 0.4): Place => (w, h, phone) => {
  const o = off * h, d = phone ? phoneDeep * Math.min(h, w * 1.7) : Math.min(deep * h, w * 0.58);
  return { cx: w + o, cy: -o, r: o * Math.SQRT2 + d, dir: 135, look: 'full' };
};

const beside = (look: Shot['look']): Place => (w, h, phone) => phone
  ? { cx: w / 2, cy: -w / 2, r: w / 2 + h * 0.46, dir: 90, look }
  : { cx: -h / 2 - 20, cy: h / 2, r: h / 2 + 20 + w * 0.45, dir: 0, look };

/** Where the specimen sits for each section that names it in data-shot. */
const places: Record<string, Place> = {
  hero: (w, h, phone) => phone
    ? { cx: w * 1.1, cy: h * 1.04, r: h * (w > 600 ? 0.56 : 0.35), dir: -135, look: 'full' }
    : { cx: w * 1.03 + Math.max(0, 780 - h), cy: h * 1.1, r: Math.min(h * 1.02, w * 0.59), dir: -135, look: 'full' },
  steps: (w, h) => ({ cx: w / 2, cy: h + w / 2, r: w / 2 + h * 0.4, dir: -90, look: 'rim', sweep: true }),
  outline: beside('outline'), rings: beside('rings'), full: beside('full'),
  close: corner(0.05, 0.98, 0.5),
  end: (w, h, phone) => ({ cx: w * 1.03, cy: h * (phone ? 1.04 : 0.96), r: phone ? h * 0.42 : Math.min(h * 0.72, w * 0.56), dir: -135, look: 'full' }),
  programs: corner(0.03, 0.56), mentors: corner(0.5, 0.48), about: corner(0.16, 0.56), volunteer: corner(1.1, 0.42), questions: corner(0.03, 0.55), notes: corner(0.03, 0.4, 0.3)
};

/** These move with their section instead of waiting for it. */
const attached = new Set(['close', 'end']);

export class Scene {
  private stage: Stage | null = null;
  private lenis: Lenis | null = null;
  private still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  private shots: { place: Place; el: HTMLElement; near: number; through: number }[] = [];
  private triggers: ScrollTrigger[] = [];
  private from: { cx: number; cy: number; r: number; dir: number } | null = null;
  private turn = { k: 1 };
  private stop = new AbortController();
  private width = 0;

  constructor(page: PageId) {
    const canvas = document.getElementById('stage') as HTMLCanvasElement;
    try { this.stage = new Stage(canvas, this.still); } catch { document.documentElement.classList.add('no-stage'); }
    const { signal } = this.stop;
    if (!this.still && matchMedia('(hover: hover) and (pointer: fine)').matches) {
      this.lenis = new Lenis({ lerp: 0.12 });
      this.lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(this.tick);
      gsap.ticker.lagSmoothing(0);
    }
    this.stage?.resize();
    this.measure();
    this.stage?.dye(stains[page], true);
    if (this.stage) {
      const stage = this.stage;
      void stage.load().then(() => {
        canvas.classList.add('on');
        if (this.still) { stage.soaked = 1; stage.touch(); }
        else gsap.to(stage, { soaked: 1, duration: 2.6, ease: 'power2.out', onUpdate: () => stage.touch() });
      }).catch(() => document.documentElement.classList.add('no-stage'));
      const drop = (e: PointerEvent) => {
        if ((e.target as Element).closest?.('a, button, summary, .label')) return;
        const box = canvas.getBoundingClientRect();
        stage.drop(e.clientX - box.left, e.clientY - box.top);
      };
      if (!this.still) addEventListener('pointermove', drop, { passive: true, signal });
      addEventListener('pointerdown', drop, { passive: true, signal });
    }
    addEventListener('resize', () => {
      // Phones resize when the address bar slides away; the canvas is already tall enough for that.
      if (innerWidth === this.width && matchMedia('(pointer: coarse)').matches) return;
      this.width = innerWidth; this.stage?.resize(); ScrollTrigger.refresh(); this.update();
    }, { signal });
    addEventListener('toggle', () => ScrollTrigger.refresh(), { capture: true, signal });
    document.fonts?.ready.then(() => { if (!signal.aborted) ScrollTrigger.refresh(); });
    this.width = innerWidth;
    if (location.hash) this.jump(document.getElementById(location.hash.slice(1)) ?? 0);
  }

  private tick = (time: number) => this.lenis?.raf(time * 1000);

  measure() {
    this.triggers.forEach(t => t.kill());
    this.triggers = [];
    this.shots = [...document.querySelectorAll<HTMLElement>('main [data-shot]')].map(el => ({ el, place: places[el.dataset.shot!], near: 0, through: 0 }));
    this.shots.forEach((shot, i) => {
      if (i) this.triggers.push(ScrollTrigger.create({ trigger: shot.el, start: 'top 85%', end: 'top 15%', onUpdate: t => { shot.near = t.progress; this.update(); }, onRefresh: t => { shot.near = t.progress; } }));
      this.triggers.push(ScrollTrigger.create({ trigger: shot.el, start: 'top 45%', end: 'bottom bottom', onUpdate: t => { shot.through = t.progress; this.update(); }, onRefresh: t => { shot.through = t.progress; } }));
    });
    this.triggers.push(ScrollTrigger.create({ start: 0, end: 'max', onUpdate: () => this.update(), onRefresh: () => this.update() }));
    this.update();
  }

  private update = () => {
    const stage = this.stage;
    if (!stage || !this.shots.length) return;
    const w = stage.width, h = stage.height, phone = innerWidth < 860;
    let view = { cx: 0, cy: 0, r: 1, dir: 0 };
    const looks: Stage['looks'] = [];
    this.shots.forEach((shot, i) => {
      const { look, sweep, ...at } = shot.place(w, h, phone);
      // The first shot leaves with its section; later ones hold still while their text passes.
      if (!i) at.cy -= scrollY * (this.shots.length > 2 ? 0.35 : 1);
      else if (sweep) at.cy += Math.max(0, shot.el.getBoundingClientRect().top);
      else if (attached.has(shot.el.dataset.shot!)) at.cy += shot.el.getBoundingClientRect().top;
      // An attached shot takes over while the earlier one is out of sight.
      const near = i ? attached.has(shot.el.dataset.shot!) ? +(shot.el.getBoundingClientRect().top < h * 1.05) : (this.still ? Math.round(shot.near) : smooth(shot.near)) : 1;
      view = i ? mixView(view, at, near) : at;
      for (const l of looks) l.weight *= 1 - near;
      looks.push({ look, weight: near, sweep: sweep && !this.still ? shot.through : 1 });
    });
    stage.looks = looks;
    stage.view = this.from ? mixView(this.from, view, this.turn.k) : view;
    stage.touch();
  };

  /** Page change: the words go first, then the same specimen turns to its new place and takes a new stain. */
  async leave() {
    const main = document.getElementById('main');
    if (this.still || !main) return;
    await gsap.to(main, { opacity: 0, duration: 0.18, ease: 'power1.out' });
  }

  enter(page: PageId, at?: { x: number; y: number }) {

    const s = stains[page], html = document.documentElement;
    html.style.cssText = `--paper:${s.paper};--ink:${s.ink};--label:${s.label};--soft:${s.soft};--sheath:${s.sheath}`;
    document.querySelector('meta[name=theme-color]')?.setAttribute('content', s.label);
    if (!this.stage) return;
    this.from = this.still ? null : { ...this.stage.view };
    this.stage.dye(s, false, at);
    if (!this.still) {
      this.turn.k = 0;
      gsap.to(this.turn, { k: 1, duration: 1.1, ease: 'power3.inOut', overwrite: true, onUpdate: this.update, onComplete: () => { this.from = null; } });
      gsap.fromTo('#main', { opacity: 0 }, { opacity: 1, duration: 0.45, delay: 0.25, ease: 'power1.out', clearProps: 'opacity' });
    }
  }

  jump(to: Element | number) {
    ScrollTrigger.refresh();
    if (this.lenis) this.lenis.scrollTo(to as HTMLElement | number, { immediate: true, force: true, offset: 0 });
    else if (typeof to === 'number') scrollTo(0, to);
    else to.scrollIntoView();
    ScrollTrigger.update();
    this.update();
  }

  destroy() {
    this.stop.abort();
    this.triggers.forEach(t => t.kill());
    gsap.ticker.remove(this.tick);
    this.lenis?.destroy();
    this.stage?.destroy();
  }
}
