import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { stains, type PageId } from './palettes';
import { Stage, clamp, lerp, mixView, smooth, type Layer, type Shot } from './stage';

gsap.registerPlugin(ScrollTrigger);

type Place = (w: number, h: number, phone: boolean) => Shot;
/** A quarter disc hanging in from the top right corner: `off` flattens the curve, `deep` says how far it reaches in. */
const corner = (off: number, deep: number, phoneDeep = 0.4): Place => (w, h, phone) => {
  const o = off * h, d = phone ? phoneDeep * Math.min(h, w * 1.7) : Math.min(deep * h, w * 0.58);
  return { cx: w + o, cy: -o, r: o * Math.SQRT2 + d, dir: 135, look: 'full' };
};

const beside = (look: Shot['look']): Place => (w, h, phone) => phone
  ? { cx: w / 2, cy: -w / 2, r: w / 2 + 60 + h * 0.21, dir: 90, look }
  : { cx: -h / 2 - 20, cy: h / 2, r: h / 2 + 20 + w * 0.45, dir: 0, look };

/** Where the specimen sits for each section that names it in data-shot. */
const places: Record<string, Place> = {
  hero: (w, h, phone) => phone
    ? { cx: w * 1.1, cy: h * 1.04, r: h * (w > 600 ? 0.56 : 0.35), dir: -135, look: 'full' }
    : { cx: w * 1.03 + Math.max(0, 780 - h) + Math.max(0, w - 1300) * 0.32, cy: h * 1.1, r: Math.min(h * 1.02, w * 0.59), dir: -135, look: 'full' },
  steps: (w, h) => ({ cx: w / 2, cy: h + w / 2, r: w / 2 + h * 0.4, dir: -90, look: 'rim', sweep: true }),
  outline: beside('outline'), rings: beside('rings'), full: beside('full'),
  weeks: (w, h) => ({ cx: w / 2, cy: h + w / 2, r: w / 2 + h * 0.36, dir: -90, look: 'rim', sweep: true }),
  list: (w, h) => ({ cx: w + h / 2 + 20, cy: h / 2, r: h / 2 + 20 + w * 0.36, dir: 180, look: 'fall', sweep: true }),
  reach: (w, h, phone) => phone
    ? { cx: w / 2, cy: h + w * 0.7, r: w * 0.7 + h * 0.5, dir: -90, look: 'count', sweep: true }
    : { cx: w + h / 2, cy: h / 2, r: h / 2 + w * 0.5, dir: 180, look: 'count', sweep: true },
  close: corner(0.05, 0.98, 0.5),
  end: (w, h, phone) => ({ cx: w * 1.03, cy: h * (phone ? 1.04 : 0.96), r: phone ? h * 0.42 : Math.min(h * 0.72, w * 0.56), dir: -135, look: 'full' }),
  programs: corner(0.03, 0.56), mentors: corner(0.5, 0.48), about: corner(0.16, 0.56), volunteer: corner(0.7, 0.46), questions: corner(1, 0.46), notes: corner(0.03, 0.4, 0.3)
};

/** How far the stain has soaked in when the home page opens. */
const START = 0.42;
/** On phones these keep a curve of the stem down the right side, which takes stain as you read. */
const edged = new Set(['steps', 'weeks', 'list']);
const edge: Place = (w, h) => ({ cx: w + h * 0.9 - 42, cy: h / 2, r: h * 0.9, dir: 180, look: 'fall', sweep: true });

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
      if (i) this.triggers.push(ScrollTrigger.create({ trigger: shot.el, start: 'top 100%', end: shot.el.dataset.shot === 'steps' ? 'top 15%' : 'top 45%', onUpdate: t => { shot.near = t.progress; this.update(); }, onRefresh: t => { shot.near = t.progress; } }));
      this.triggers.push(ScrollTrigger.create({ trigger: shot.el, start: 'top 35%', end: 'bottom bottom', onUpdate: t => { shot.through = t.progress; this.update(); }, onRefresh: t => { shot.through = t.progress; } }));
    });
    this.triggers.push(ScrollTrigger.create({ start: 0, end: 'max', onUpdate: () => this.update(), onRefresh: () => this.update() }));
    this.update();
  }

  private update = () => {
    const stage = this.stage;
    if (!stage || !this.shots.length) return;
    const w = stage.width, h = stage.height, phone = innerWidth < 860;
    // Wide home and mentor pages have one specimen that travels between sections. Elsewhere each section has its own.
    const layers = !phone && (!this.inner || this.shots.some(s => s.el.dataset.shot === 'list')) ? [this.travel(w, h)] : this.windows(w, h, phone);
    // The home page starts part stained. Moving over it, or scrolling on, finishes the job.
    stage.soaked = this.inner || this.still ? this.intro.k : Math.min(1, this.intro.k + smooth(scrollY / h) * (1 - START));
    if (this.from && layers[0]) layers[0] = { ...layers[0], view: mixView(this.from, layers[0].view, this.turn.k), bottom: h };
    stage.canvas.style.zIndex = phone ? '2' : '';
    stage.layers = layers;
    stage.touch();
  };

  private travel(w: number, h: number): Layer {
    let view: Layer['view'] = { cx: 0, cy: 0, r: 1, dir: 0 }, looks: Layer['looks'] = [];
    this.shots.forEach((shot, i) => {
      const name = shot.el.dataset.shot!, box = shot.el.getBoundingClientRect();
      const { look, sweep, ...at } = shot.place(w, h, false);
      const pinned = name === 'close';
      // The first shot leaves with its section; the closing one comes with its own; the rest wait while their text passes.
      if (!i) { at.cy -= scrollY * (this.inner ? 1 : 0.35); shot.el.style.setProperty('--cap', String(1 - clamp((scrollY / h - 0.05) / 0.2))); }
      else if (name === 'steps') at.cy += Math.max(0, box.top) * 0.6;
      else if (name === 'list') at.cy += Math.min(0, box.bottom - h);
      else if (pinned) at.cy += box.top;
      const raw = pinned ? +(box.top < h * 1.05) : this.still ? Math.round(shot.near) : shot.near;
      const near = i ? smooth(raw) : 1;
      // Words wait until the specimen has left their part of the screen.
      const coming = i && name !== 'rings' && name !== 'full' && !pinned ? clamp((raw - 0.8) / 0.2) : 1;
      const going = i === 1 && !this.inner && !this.still ? 1 - clamp((this.shots[2]?.near ?? 0) / 0.2) : 1;
      shot.el.style.setProperty('--near', String(Math.min(coming, going)));
      if (i) {
        // On the way it swings wide, so the turn stays inside the quarter of the stem that was photographed.
        const a = lerp(view.dir, at.dir, near) * Math.PI / 180, wide = Math.sin(near * Math.PI) * h * (name === 'steps' ? 0.08 : 0.22);
        const mid = mixView(view, at, near);
        view = { ...mid, cx: mid.cx - Math.cos(a) * wide, cy: mid.cy - Math.sin(a) * wide };
      } else view = at;
      looks = looks.map(l => ({ ...l, weight: l.weight * (1 - near) })).filter(l => l.weight > 0.001);
      if (near) looks.push({ look, weight: near, sweep: sweep && !this.still ? shot.through : 1 });
    });
    return { view, looks, top: 0, bottom: h };
  }

  private windows(w: number, h: number, phone: boolean): Layer[] {
    const layers: Layer[] = [];
    let strip: Layer | null = null;
    this.shots.forEach((shot, i) => {
      const name = shot.el.dataset.shot!, box = shot.el.getBoundingClientRect();
      shot.el.style.setProperty('--near', '1');
      if (name === 'weeks' && !phone && (innerWidth < 1240 || innerHeight < 760)) return;
      const place = phone && edged.has(name) ? edge : shot.place;
      const { look, sweep, ...at } = place(w, h, phone);
      const through = sweep && !this.still ? shot.through : 1;
      if (phone && name in { outline: 1, rings: 1, full: 1 }) {
        // The programs scroll beneath a strip that holds the specimen.
        const slot = document.querySelector('.strip')!.getBoundingClientRect(), near = i && strip ? smooth(this.still ? Math.round(shot.near) : shot.near) : 1;
        at.cy += slot.top - 60;
        if (!strip) layers.push(strip = { view: at, looks: [], top: slot.top, bottom: slot.bottom });
        strip.looks = [...strip.looks.map(l => ({ ...l, weight: l.weight * (1 - near) })), { look, weight: near, sweep: 1 }];
        return;
      }
      if (box.bottom < 0 || box.top > h) return;
      if (place === edge) {
        // The curve comes in with the first line, waits, and leaves with the last. The stain keeps to the part you can see.
        at.r = Math.min(h * 0.9, box.height * 0.95);
        at.cx = w + at.r - 42;
        const half = Math.min(Math.sqrt(190 * at.r), box.height / 2);
        at.cy = Math.min(Math.max(h / 2, box.top + half), box.bottom - half);
        layers.push({ view: at, looks: [{ look, weight: 1, sweep: 0.29 + 0.42 * through }], top: box.top, bottom: box.bottom });
        return;
      }
      if (name === 'hero') at.cy += box.height - h - scrollY * 0.7;
      else if (name === 'reach' && !phone) { at.cx += Math.max(0, box.top) * 1.3; at.cy += Math.min(0, box.bottom - h); }
      else if (name === 'weeks') at.cy += box.top > 0 ? box.top : Math.min(0, box.bottom - h);
      else if (name === 'reach') at.cy += box.bottom - h;
      else at.cy += i ? box.top : -scrollY;
      layers.push({ view: at, looks: [{ look, weight: 1, sweep: through }], top: name === 'reach' ? 0 : box.top, bottom: box.bottom });
    });
    return layers;
  }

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
    const last = this.stage.layers.find(l => l.bottom > 80) ?? this.stage.layers[0];
    this.from = this.still || !last ? null : { ...last.view };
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
