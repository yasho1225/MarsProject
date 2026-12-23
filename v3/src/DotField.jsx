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
 * One canvas behind the page. Every element with data-figure is a place for the dots to be;
 * ScrollTrigger says which one the reader has reached, and the dots go there and settle, so
 * wherever the page stops they are drawing something.
 */
export default function DotField() {
  const ref = useRef(null);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const canvas = ref.current, ctx = canvas.getContext('2d');
    const css = getComputedStyle(document.documentElement);
    const ink = css.getPropertyValue('--ink').trim(), red = css.getPropertyValue('--red').trim();
    const calm = matchMedia(MOVE), opening = scrollY < 40 && document.querySelector('.hero');
    const caption = document.querySelector('.people-stage p');
    const all = [...document.querySelectorAll('[data-figure]')], discs = document.querySelectorAll('.disc'), opened = new Map();
    const dots = Array.from({ length: COUNT }, (_, i) => ({ x: 0, y: 0, r: 0, see: 1, ox: 0, oy: 0, pace: i ? 6 + noise(i + 900) * 5 : 6.5 }));
    const pointer = { x: -999, y: -999 };
    let W = 0, H = 0, dpr = 1, slots = [], words = [], triggers = [], at = 0, was = null, frame = 0, last = 0, born = 0, changed = 0, bond = 0;

    const measure = () => {
      W = document.documentElement.clientWidth; H = innerHeight; dpr = Math.min(2, devicePixelRatio || 1);
      canvas.width = W * dpr; canvas.height = H * dpr;
      triggers.forEach(t => t.kill()); triggers = [];
      slots = all.filter(el => el.offsetParent !== null);
      // A figure that sticks while its section scrolls past is measured where it comes to rest.
      const top = el => {
        const held = el.closest('[data-sticks]');
        if (!held) return el.getBoundingClientRect().top + scrollY;
        return held.parentElement.getBoundingClientRect().bottom + scrollY - held.offsetHeight + el.offsetTop;
      };
      // The dots move on when the next place shows as much of itself as the last one still does.
      at = 0;
      slots.slice(1).forEach((b, k) => {
        const a = slots[k], start = Math.max(1, (top(a) + a.offsetHeight + top(b) - H) / 2);
        triggers.push(ScrollTrigger.create({ start, end: 'max', onEnter: () => { at = k + 1; }, onLeaveBack: () => { at = k; } }));
        if (scrollY >= start) at = k + 1;
      });
      // Text the dots might cross. They vanish as they reach it, so words are never covered.
      const range = document.createRange();
      words = [...document.querySelectorAll('main :is(h1, h2, h3, p, dl, .button, button, ol, li)')].filter(el => el.offsetParent && !el.closest('.figure, .people-stage') && !el.querySelector('.figure, h2, h3') && !el.parentElement.closest('ol, dl')).map(el => {
        range.selectNodeContents(el); const r = el.matches('.button, button') ? el.getBoundingClientRect() : range.getBoundingClientRect();
        return { l: r.left - 8, r: r.right + 8, t: r.top + scrollY - 4, b: r.bottom + scrollY + 4 };
      });
      // Whole columns of copy count as one block, so nothing slips between their lines.
      for (const el of document.querySelectorAll('.program-text, .people li, .close-text, .asks-more')) if (el.offsetParent && !el.querySelector('.figure')?.offsetParent) { const r = el.getBoundingClientRect(); words.push({ l: r.left - 8, r: r.right + 8, t: r.top + scrollY - 6, b: r.bottom + scrollY + 6 }); }
      const side = document.querySelector('.hero-side')?.getBoundingClientRect();
      if (side && side.left > W / 2) words.push({ l: side.left - 8, r: W, t: side.top + scrollY, b: side.bottom + scrollY });
      const note = document.querySelector('.hero-note')?.getBoundingClientRect();
      if (note && W > 820) words.push({ l: note.left - 10, r: note.top - side.bottom < 130 ? W : note.right + 10, t: scrollY + (note.top - side.bottom < 130 ? side.bottom : note.top - 8), b: note.bottom + scrollY + 8 });
      was = null;
    };

    // On one column two figures often share the screen, and with reduced motion nothing should travel,
    // so there each place draws its own dots, opening once as it arrives.
    const drawEach = (t, dt, moving) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
      const sy = scrollY, text = words.filter(q => q.b > sy - 60 && q.t < sy + H + 60);
      for (const el of slots) {
        const rect = el.getBoundingClientRect();
        if (rect.top > H + 40 || rect.bottom < -40) continue;
        const grown = moving ? clamp((opened.get(el) || 0) + (rect.top < H * .86 ? dt / .9 : 0)) : 1;
        opened.set(el, grown);
        const { dots: to, bonds, figure } = layout(el.dataset.figure, Math.round(rect.width), Math.round(rect.height));
        const put = to.map((p, i) => {
          const [dx, dy] = figure.drift(p, p.i, t), x = rect.left + p.x + dx, y = rect.top + p.y + dy, r = p.r * (figure.pulse ? figure.pulse(p, p.i, t) : 1);
          return { x, y, r: el.dataset.figure !== 'gather' && covers(text, x, y + sy, r) ? 0 : r * smooth(clamp(grown * 1.8 - (i ? noise(i) : 0) * .8)) };
        });
        if (bonds.length) {
          ctx.strokeStyle = ink; ctx.globalAlpha = smooth(clamp(grown * 3 - 2)); ctx.lineWidth = Math.max(1, to[1].r * .24); ctx.beginPath();
          for (const [m, n] of bonds) if (put[m].r && put[n].r) { ctx.moveTo(put[m].x, put[m].y); ctx.lineTo(put[n].x, put[n].y); }
          ctx.stroke(); ctx.globalAlpha = 1;
        }
        ctx.fillStyle = ink; ctx.beginPath();
        for (const d of put.slice(1)) { ctx.moveTo(d.x + d.r, d.y); ctx.arc(d.x, d.y, d.r, 0, 7); }
        ctx.fill();
        ctx.fillStyle = red; ctx.beginPath(); ctx.arc(put[0].x, put[0].y, put[0].r, 0, 7); ctx.fill();
        const disc = el.querySelector('.disc'); if (disc) disc.style.opacity = clamp(grown * 4 - 2);
      }
      was = null;
    };

    const draw = now => {
      frame = requestAnimationFrame(draw);
      if (!slots.length || document.hidden) return;
      const moving = calm.matches, dt = Math.min(.05, (now - last) / 1000 || .016); last = now;
      if (!born) born = now;
      const t = moving ? now / 1000 : 1.2;
      if (!moving || W <= 820) { drawEach(t, dt, moving); return; }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
      const stage = el => {
        if (!el) return null;
        const rect = el.getBoundingClientRect(), name = el.dataset.figure;
        return { el, rect, name, ...layout(name, Math.round(rect.width), Math.round(rect.height)) };
      };
      const here = stage(slots[at]), ahead = stage(slots[at + 1]), { bonds } = here;
      const near = q => q && q.rect.top < H + 200 && q.rect.bottom > -200;
      const coming = ahead && ahead.rect.top < H - 40;
      if (!was || was.el !== here.el || was.name !== here.name) changed = now;
      if (!near(here) && !coming && now - changed > 1200) { was = null; return; }
      const snap = !was, sy = scrollY, text = words.filter(q => q.b > sy - 60 && q.t < sy + H + 60);
      // Dots ride along with the page; only the change of figure is eased.
      const ride = q => { const old = was?.at.get(q.el); return old ? [q.rect.left - old.left, q.rect.top - old.top] : [0, was ? was.sy - sy : 0]; };
      const moved = new Map([here, ahead].filter(Boolean).map(q => [q, ride(q)]));
      // Across a long stretch of copy the dots close and open again; they only fly to a place that is close by.
      const story = /scatter|bars|page/; // One set of results, so these always travel.
      const apart = (p, q) => Math.max(q.rect.top - p.rect.bottom, p.rect.top - q.rect.bottom) > H * .3;
      if (caption?.offsetParent) { const r = caption.getBoundingClientRect(); text.push({ l: r.left, r: r.left + 300, t: r.top + sy + 18, b: r.bottom + sy }); }
      bond += ((bonds.length && now - Math.max(changed, born + 500) > 450 ? 1 : 0) - bond) * (1 - Math.exp(-dt * (now - changed < 450 ? 14 : 4)));

      for (let i = 0; i < COUNT; i++) {
        const d = dots[i];
        // A dot that has gone off the top of the screen goes ahead to the next picture.
        const gone = coming && here.rect.top + here.dots[i].y + here.dots[i].r * 2 < 0;
        const q = gone ? ahead : here, p = q.dots[i], [dx, dy] = q.figure.drift(p, p.i, t), before = d.at;
        d.at = q.el;
        let x = q.rect.left + p.x + dx, y = q.rect.top + p.y + dy;
        const r = p.r * (q.figure.pulse ? q.figure.pulse(p, p.i, t) : 1);
        // The opening: the lead drifts through the framework from the left until it is caught.
        if (!i && opening && now - born < 2600) { const u = 1 - smooth(clamp((now - born - 700) / 1700)); x -= u * (p.x + p.r * 2); y += Math.sin(u * 12) * u * p.r; }
        const far = !snap && before && before !== q.el && !story.test(q.name) && (gone || apart({ rect: before.getBoundingClientRect() }, q));
        if (snap || far) {
          d.x = x; d.y = y; d.r = far ? 0 : r; d.ox = d.oy = 0;
          if (now - born < 60) { d.x = x + (noise(i + 50) - .5) * W * .5; d.y = y + (noise(i + 90) - .5) * H * .9; d.r = 0; }
        } else {
          const k = 1 - Math.exp(-dt * d.pace * (now - born < 1500 ? .75 : 1)), [mx, my] = moved.get(q);
          d.x += mx; d.y += my;
          d.x += (x - d.x) * k; d.y += (y - d.y) * k; d.r += (r - d.r) * k;
        }
        d.see = !(q.name === 'gather' && now - changed > 900) && covers(text, d.x, d.y + sy, Math.max(r, d.r)) ? 0 : snap ? 1 : d.see + (1 - d.see) * (1 - Math.exp(-dt * 12));
        // Dots make room for the pointer, except the question and the ring around it.
        const px = d.x - pointer.x, py = d.y - pointer.y, off = Math.hypot(px, py) || 1, push = i && q.name !== 'gather' ? smooth(clamp(1 - off / 120)) * 26 : 0;
        const kk = 1 - Math.exp(-dt * 10);
        d.ox += (px / off * push - d.ox) * kk; d.oy += (py / off * push - d.oy) * kk;
      }
      was = { el: here.el, name: here.name, sy, at: new Map([here, ahead].filter(Boolean).map(q => [q.el, q.rect])) };
      // Words set on the red disc wait until the dot has grown under them.
      for (const disc of discs) {
        const f = disc.closest('.figure'), b = f.getBoundingClientRect(), red = dots[0];
        disc.style.opacity = red.at === f ? clamp((red.r / (Math.min(b.width, b.height) * .36) - .82) * 9) * clamp(3 - Math.hypot(red.x - b.left - b.width / 2, red.y - b.top - b.height / 2) / 30) : 0;
      }

      if (bond > .01 && bonds.length) {
        ctx.strokeStyle = ink; ctx.globalAlpha = bond; ctx.lineWidth = Math.max(1, here.dots[1].r * .24); ctx.beginPath();
        for (const [m, n] of bonds) { if (dots[m].see < .6 || dots[n].see < .6 || dots[m].at !== here.el || dots[n].at !== here.el) continue; ctx.moveTo(dots[m].x + dots[m].ox, dots[m].y + dots[m].oy); ctx.lineTo(dots[n].x + dots[n].ox, dots[n].y + dots[n].oy); }
        ctx.stroke(); ctx.globalAlpha = 1;
      }
      ctx.fillStyle = ink; ctx.beginPath();
      for (let i = 1; i < COUNT; i++) { const d = dots[i], x = d.x + d.ox, y = d.y + d.oy, r = d.see < .4 ? 0 : Math.max(0, d.r * d.see); ctx.moveTo(x + r, y); ctx.arc(x, y, r, 0, 7); }
      ctx.fill();
      ctx.fillStyle = red; ctx.beginPath(); ctx.arc(dots[0].x, dots[0].y, Math.max(0, dots[0].r * dots[0].see), 0, 7); ctx.fill();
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
