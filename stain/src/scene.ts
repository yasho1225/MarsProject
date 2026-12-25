import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { stains, type PageId } from './palettes';
import { Stage, clamp, mixView, smooth, type Shot } from './stage';

gsap.registerPlugin(ScrollTrigger);

type Place = (w: number, h: number, phone: boolean) => Shot;
/** A quarter disc hanging in from the top right corner: `off` flattens the curve, `deep` says how far it reaches in. */
const corner = (off: number, deep: number, phoneDeep = 0.4): Place => (w, h, phone) => {
  const o = off * h, d = phone ? phoneDeep * Math.min(h, w * 1.7) : Math.min(deep * h, w * 0.58);
  return { cx: w + o, cy: -o, r: o * Math.SQRT2 + d, dir: 135, look: 'full' };
};

const beside = (look: Shot['look']): Place => (w, h, phone) => phone
  ? { cx: w / 2, cy: -w / 2, r: w / 2 + 60 + h * 0.29, dir: 90, look }
  : { cx: -h / 2 - 20, cy: h / 2, r: h / 2 + 20 + w * 0.45, dir: 0, look };

/** Where the specimen sits for each section that names it in data-shot. */
const places: Record<string, Place> = {
  hero: (w, h, phone) => phone
    ? { cx: w * 1.1, cy: h * 1.04, r: h * (w > 600 ? 0.56 : 0.35), dir: -135, look: 'full' }
    : { cx: w * 1.03 + Math.max(0, 780 - h), cy: h * 1.1, r: Math.min(h * 1.02, w * 0.59), dir: -135, look: 'full' },
  steps: (w, h) => ({ cx: w / 2, cy: h + w / 2, r: w / 2 + h * 0.4, dir: -90, look: 'rim', sweep: true }),
  outline: beside('outline'), rings: beside('rings'), full: beside('full'),
  weeks: (w, h) => ({ cx: w / 2, cy: h + w / 2, r: w / 2 + h * 0.36, dir: -90, look: 'rim', sweep: true }),
  list: (w, h) => ({ cx: w + h / 2 + 20, cy: h / 2, r: h / 2 + 20 + w * 0.36, dir: 180, look: 'rim', sweep: true }),
  close: corner(0.05, 0.98, 0.5),
  end: (w, h, phone) => ({ cx: w * 1.03, cy: h * (phone ? 1.04 : 0.96), r: phone ? h * 0.42 : Math.min(h * 0.72, w * 0.56), dir: -135, look: 'full' }),
  programs: corner(0.03, 0.56), mentors: corner(0.5, 0.48), about: corner(0.16, 0.56), volunteer: corner(0.7, 0.46), questions: corner(0.03, 0.55), notes: corner(0.03, 0.4, 0.3)
};

/** How far the stain has soaked in when the home page opens. */
const START = 0.42;
/** These move with their section instead of waiting for it. */
const attached = new Set(['close', 'end', 'weeks']);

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
  private intro = { k: 0 };
  private inner: boolean;

  constructor(page: PageId) {
    this.inner = page !== 'home';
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
        if (this.still) { this.intro.k = 1; this.update(); }
        else gsap.to(this.intro, { k: this.inner ? 1 : START, duration: 2.4, ease: 'power2.out', onUpdate: this.update });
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
    addEventListener('relist', () => requestAnimationFrame(() => {
      ScrollTrigger.refresh();
      const list = document.getElementById('list');
      if (list && !this.still) {
        if (this.lenis) this.lenis.scrollTo(list, { duration: 0.7 }); else list.scrollIntoView({ behavior: 'smooth' });
        gsap.fromTo('.people li', { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.4, ease: 'power3.out', stagger: { each: 0.05, ease: 'power2.out' }, clearProps: 'all' });
      } else list?.scrollIntoView();
    }), { signal });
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
      if (i) this.triggers.push(ScrollTrigger.create({ trigger: shot.el, start: 'top 95%', end: 'top 30%', onUpdate: t => { shot.near = t.progress; this.update(); }, onRefresh: t => { shot.near = t.progress; } }));
      this.triggers.push(ScrollTrigger.create({ trigger: shot.el, start: 'top 35%', end: 'bottom bottom', onUpdate: t => { shot.through = t.progress; this.update(); }, onRefresh: t => { shot.through = t.progress; } }));
    });
    this.triggers.push(ScrollTrigger.create({ start: 0, end: 'max', onUpdate: () => this.update(), onRefresh: () => this.update() }));
    this.update();
  }

  private update = () => {
    const stage = this.stage;
    if (!stage || !this.shots.length) return;
    const w = stage.width, h = stage.height, phone = innerWidth < 860;
    let view = { cx: 0, cy: 0, r: 1, dir: 0 };
    let looks: Stage['looks'] = [];
    const strip = phone ? document.querySelector('.strip')?.getBoundingClientRect() : undefined;
    this.shots.forEach((shot, i) => {
      const name = shot.el.dataset.shot!, box = shot.el.getBoundingClientRect();
      if (phone && (name === 'steps' || name === 'weeks' || name === 'list')) return;
      if (name === 'weeks' && (innerWidth < 1240 || innerHeight < 760)) return;
      const { look, sweep, ...at } = shot.place(w, h, phone);
      const inStrip = strip && i > 0 && name in { outline: 1, rings: 1, full: 1 };
      const pinned = attached.has(name) || (inStrip && name === 'outline');
      // The first shot leaves with its section; pinned ones come and go with theirs; the rest wait while their text passes.
      if (!i) at.cy -= scrollY * (this.shots.length > 2 && !this.inner ? 0.35 : 1);
      else if (inStrip) at.cy += strip.top - 60;
      else if (name === 'steps') at.cy += Math.max(0, box.top);
      else if (name === 'list') at.cy += Math.min(0, box.bottom - h);
      else if (pinned) at.cy += box.top > 0 ? box.top : name === 'weeks' ? Math.min(0, box.bottom - h) : box.top;
      const raw = pinned ? +((inStrip ? strip.top : box.top) < h * 1.05) : this.still ? Math.round(shot.near) : shot.near;
      const near = i ? smooth(raw) : 1;
      // Words wait until the specimen has left their part of the screen.
      shot.el.style.setProperty('--near', i && !phone ? String(clamp((raw - 0.62) / 0.3)) : '1');
      view = i ? mixView(view, at, near) : at;
      looks = looks.map(l => ({ ...l, weight: l.weight * (1 - near) })).filter(l => l.weight > 0.001);
      if (near) looks.push({ look, weight: near, sweep: sweep && !this.still ? shot.through : 1 });
    });
    // On phones the programs scroll beneath a strip that holds the specimen.
    const front = !!strip && strip.top < h && strip.bottom > 60;
    stage.canvas.style.zIndex = front ? '2' : '';
    stage.canvas.style.clipPath = front ? `inset(${Math.max(0, strip.top)}px 0 ${Math.max(0, h - strip.bottom)}px 0)` : '';
    // The home page starts part stained. Moving over it, or scrolling on, finishes the job.
    stage.soaked = this.inner || this.still ? this.intro.k : Math.min(1, this.intro.k + smooth(scrollY / h) * (1 - START));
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

    this.inner = page !== 'home';
    if (this.inner) gsap.to(this.intro, { k: 1, duration: 0.8, overwrite: true });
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
