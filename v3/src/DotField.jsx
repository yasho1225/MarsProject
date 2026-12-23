import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { COUNT, figures, noise } from './figures.js';
import { MOVE } from './motion.js';

const clamp = v => Math.min(1, Math.max(0, v));
const smooth = v => v * v * (3 - 2 * v);
const cache = new Map();

/** Whether a dot would touch a block of text. */
const covers = (words, x, y, r) => words.some(q => Math.hypot(Math.max(q.l - x, 0, x - q.r), Math.max(q.t - y, 0, y - q.b)) < r + 5);

/** A figure laid out for a box. Dots are matched left to right, so neighbours travel together. */
function layout(name, w, h) {
  const key = `${name}/${w}/${h}`;
  if (cache.has(key)) return cache.get(key);
  const [question, ...rest] = figures[name].layout(w, h).map((p, i) => ({ ...p, i }));
  rest.sort((a, b) => (a.x + a.y * .35) - (b.x + b.y * .35));
  const dots = [question, ...rest];
  let bonds = [];
  if (name === 'framework') {
    const reach = question.r / .56 * 1.05;
    for (let a = 1; a < COUNT; a++) for (let b = a + 1; b < COUNT; b++) if (Math.hypot(dots[a].x - dots[b].x, dots[a].y - dots[b].y) < reach) bonds.push([a, b]);
  }
  const made = { dots, bonds, figure: figures[name] };
  if (cache.size > 60) cache.clear();
  cache.set(key, made);
  return made;
}

/**
 * One canvas behind the page. Every element with data-figure is a place for the dots to be.
 * ScrollTrigger opens each one as it arrives: its dots fly out of the picture before it and settle.
 * On the mentors page a single place holds still and the same dots rearrange inside it.
 */
export default function DotField() {
  const ref = useRef(null);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const canvas = ref.current, ctx = canvas.getContext('2d');
    const css = getComputedStyle(document.documentElement);
    const ink = css.getPropertyValue('--ink').trim(), red = css.getPropertyValue('--red').trim();
    const calm = matchMedia(MOVE), hero = scrollY < 40 && document.querySelector('.hero .figure');
    const held = document.querySelector('.people-stage'), caption = held?.querySelector('p');
    const all = [...document.querySelectorAll('[data-figure]')], opened = new Map();
    const dots = Array.from({ length: COUNT }, (_, i) => ({ x: 0, y: 0, r: 0, see: 1, ox: 0, oy: 0, pace: i ? 6 + noise(i + 900) * 5 : 6.5 }));
    const pointer = { x: -999, y: -999 };
    let W = 0, H = 0, dpr = 1, slots = [], words = [], triggers = [], was = null, frame = 0, last = 0, changed = 0, bond = 0;

    const measure = () => {
      W = document.documentElement.clientWidth; H = innerHeight; dpr = Math.min(2, devicePixelRatio || 1);
      canvas.width = W * dpr; canvas.height = H * dpr;
      triggers.forEach(t => t.kill());
      slots = all.filter(el => el.offsetParent !== null);
      triggers = slots.map(el => ScrollTrigger.create({ trigger: el, start: 'top 102%', once: true, onEnter: () => { if (!opened.has(el)) opened.set(el, performance.now()); } }));
      // Text the dots might cross. They vanish as they reach it, so words are never covered.
      const range = document.createRange();
      words = [...document.querySelectorAll('main :is(h1, h2, h3, p, dl, .button, button, ol, li)')].filter(el => el.offsetParent && !el.closest('.figure, .people-stage') && !el.querySelector('.figure, h2, h3') && !el.parentElement.closest('ol, dl')).map(el => {
        range.selectNodeContents(el); const r = el.matches('.button, button') ? el.getBoundingClientRect() : range.getBoundingClientRect();
        return { l: r.left - 8, r: r.right + 8, t: r.top + scrollY - 4, b: r.bottom + scrollY + 4 };
      });
      const block = (r, pad = 8) => words.push({ l: r.left - pad, r: r.right + pad, t: r.top + scrollY - pad, b: r.bottom + scrollY + pad });
      // Whole columns of copy count as one block, so nothing slips between their lines.
      for (const el of document.querySelectorAll('.program-text, .people li, .close-text, .asks-more')) if (el.offsetParent && !el.querySelector('.figure')?.offsetParent) block(el.getBoundingClientRect());
      const side = document.querySelector('.hero-side')?.getBoundingClientRect(), note = document.querySelector('.hero-note')?.getBoundingClientRect();
      if (side && W > 820) {
        const joined = note.top - side.bottom < 130;
        block({ left: side.left, right: W, top: side.top, bottom: side.bottom });
        block({ left: note.left, right: joined ? W : note.right, top: joined ? side.bottom : note.top, bottom: note.bottom });
      }
      was = null;
    };

    const inView = pad => words.filter(q => q.b > scrollY - pad && q.t < scrollY + H + pad);
    /** How far a dot steps aside for the pointer. */
    const aside = (x, y) => {
      const px = x - pointer.x, py = y - pointer.y, off = Math.hypot(px, py) || 1, push = smooth(clamp(1 - off / 120)) * 26;
      return [px / off * push, py / off * push];
    };
    const circles = list => {
      ctx.fillStyle = ink; ctx.beginPath();
      for (const d of list.slice(1)) if (d.r > .3) { ctx.moveTo(d.x + d.r, d.y); ctx.arc(d.x, d.y, d.r, 0, 7); }
      ctx.fill();
      ctx.fillStyle = red; ctx.beginPath(); ctx.arc(list[0].x, list[0].y, Math.max(0, list[0].r), 0, 7); ctx.fill();
    };
    const lines = (list, bonds, width, alpha) => {
      if (alpha < .01 || !bonds.length) return;
      ctx.strokeStyle = ink; ctx.globalAlpha = alpha; ctx.lineWidth = Math.max(1, width); ctx.beginPath();
      for (const [m, n] of bonds) if (list[m].r > .3 && list[n].r > .3) { ctx.moveTo(list[m].x, list[m].y); ctx.lineTo(list[n].x, list[n].y); }
      ctx.stroke(); ctx.globalAlpha = 1;
    };
    /** Where a figure's dots are on screen at this moment. */
    const stage = (el, t) => {
      const rect = el.getBoundingClientRect(), { dots: to, bonds, figure } = layout(el.dataset.figure, Math.round(rect.width), Math.round(rect.height));
      return { rect, bonds, size: to[1].r, put: to.map(p => { const [dx, dy] = figure.drift(p, p.i, t); return { x: rect.left + p.x + dx, y: rect.top + p.y + dy, r: p.r * (figure.pulse ? figure.pulse(p, p.i, t) : 1) }; }) };
    };

    /** Pages with several figures. */
    const drawEach = (now, t, moving) => {
      const text = inView(60), sy = scrollY, wide = W > 820;
      slots.forEach((el, s) => {
        const box = el.getBoundingClientRect();
        if (box.top > H + 40 || box.bottom < -40) return;
        const age = !moving ? 9 : opened.has(el) ? (now - opened.get(el)) / 1000 : 0, ring = el.dataset.figure === 'gather';
        if (!age) return;
        const { put, bonds, size } = stage(el, t), first = el === hero;
        // One column has no room to fly, and neither has a figure that arrives alone.
        const from = wide && s && age < 1.8 && slots[s - 1].getBoundingClientRect().bottom > -H * .4 ? stage(slots[s - 1], t).put : null;
        put.forEach((d, i) => {
          const e = smooth(clamp((age / (from ? 1.05 : .8) - (i ? noise(i) * .4 : 0)) / .6)), home = { ...d };
          if (from) { d.x = from[i].x + (d.x - from[i].x) * e; d.y = from[i].y + (d.y - from[i].y) * e; d.r = from[i].r + (d.r - from[i].r) * e; }
          else { d.r *= e; if (first && wide) { d.x += (noise(i + 50) - .5) * W * .3 * (1 - e); d.y += (noise(i + 90) - .5) * H * .5 * (1 - e); } }
          // The opening: the lead drifts through the framework from the left until it is caught.
          if (first && wide && !i && age < 2.6) { const u = 1 - smooth(clamp((age - .7) / 1.7)); d.x = home.x - u * (home.x + home.r * 2); d.y = home.y + Math.sin(u * 12) * u * home.r; d.r = home.r; }
          if (moving && i && !ring) { const [ax, ay] = aside(d.x, d.y); d.x += ax; d.y += ay; }
          if (!(ring && e === 1) && covers(text, d.x, d.y + sy, d.r)) d.r = 0;
        });
        lines(put, bonds, size * .24, smooth(clamp((age - .8) * 2)));
        circles(put);
        const disc = el.querySelector('.disc'); if (disc) disc.style.opacity = clamp(age * 4 - 1.6);
      });
    };

    /** The mentors page: one place, the same dots. */
    const drawHeld = (now, t, dt) => {
      const el = slots[0], name = el.dataset.figure, { rect, put, bonds, size } = stage(el, t);
      if (rect.top > H + 200 || rect.bottom < -200) { was = null; return; }
      if (was?.name !== name) changed = now;
      const sy = scrollY, text = inView(60), r = caption.getBoundingClientRect(), snap = !was;
      text.push({ l: r.left, r: r.left + 300, t: r.top + sy + 18, b: r.bottom + sy });
      bond += ((bonds.length && now - changed > 450 ? 1 : 0) - bond) * (1 - Math.exp(-dt * (now - changed < 450 ? 14 : 4)));
      const k2 = 1 - Math.exp(-dt * 10), ease = 1 - Math.exp(-dt * 12);
      const seen = dots.map((d, i) => {
        const p = put[i], k = snap ? 1 : 1 - Math.exp(-dt * d.pace);
        if (!snap) { d.x += rect.left - was.left; d.y += rect.top - was.top; }
        d.x += (p.x - d.x) * k; d.y += (p.y - d.y) * k; d.r += (p.r - d.r) * k;
        d.see = covers(text, d.x, d.y + sy, Math.max(p.r, d.r)) ? 0 : snap ? 1 : d.see + (1 - d.see) * ease;
        const [ax, ay] = i ? aside(d.x, d.y) : [0, 0];
        d.ox += (ax - d.ox) * k2; d.oy += (ay - d.oy) * k2;
        return { x: d.x + d.ox, y: d.y + d.oy, r: d.see < .4 ? 0 : d.r * d.see };
      });
      was = { name, left: rect.left, top: rect.top };
      lines(seen, bonds, size * .24, bond);
      circles(seen);
    };

    const draw = now => {
      frame = requestAnimationFrame(draw);
      if (!slots.length || document.hidden) return;
      const moving = calm.matches, dt = Math.min(.05, (now - last) / 1000 || .016), t = moving ? now / 1000 : 1.2;
      last = now;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
      if (moving && held?.offsetParent) drawHeld(now, t, dt); else drawEach(now, t, moving);
    };

    const onMove = e => { if (e.pointerType !== 'touch') { pointer.x = e.clientX; pointer.y = e.clientY; } };
    const onLeave = () => { pointer.x = pointer.y = -999; };
    let wide = 0, tall = 0;
    const watch = new ResizeObserver(() => {
      const w = document.documentElement.clientWidth, h = document.body.offsetHeight;
      if (w === wide && h === tall && canvas.height === innerHeight * dpr) return;
      wide = w; tall = h; measure();
    });
    document.fonts.ready.then(() => { measure(); ScrollTrigger.refresh(); frame = requestAnimationFrame(draw); watch.observe(document.body); });
    addEventListener('resize', measure);
    addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    return () => {
      cancelAnimationFrame(frame); watch.disconnect(); triggers.forEach(t => t.kill());
      removeEventListener('resize', measure); removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
    };
  }, []);
  return <canvas ref={ref} className="field" aria-hidden="true" />;
}

/** A place on the page for the dots, with a drawn copy for visitors without JavaScript. */
export function Figure({ name, label, className = '', copy, children, ...rest }) {
  return (
    <div className={`figure ${className}`} data-figure={name} role={label ? 'img' : undefined} aria-label={label} {...rest}>
      {copy && <noscript dangerouslySetInnerHTML={{ __html: still(name, ...copy) }} />}
      {children}
    </div>
  );
}
function still(name, w, h) {
  const f = figures[name];
  return `<svg viewBox="0 0 ${w} ${h}" aria-hidden="true">` + f.layout(w, h).map((p, i) => { const [dx, dy] = f.drift(p, i, 1.2); return `<circle cx="${(p.x + dx).toFixed(1)}" cy="${(p.y + dy).toFixed(1)}" r="${p.r.toFixed(1)}"${i ? '' : ' class="question"'}/>`; }).reverse().join('') + '</svg>';
}
