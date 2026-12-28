import { useEffect, useRef, useState } from 'react';
import { reduced } from '../../shared/smooth';
import { Hand } from './Pen';
import type { Figure, Ink, Pointer } from './figures';

const inkOf = (el: HTMLElement): Ink => { const s = getComputedStyle(el), g = (n: string) => s.getPropertyValue(n).trim(); return { line: g('--ink'), pen: g('--pen'), paper: g('--paper') }; };

/** Runs one figure on a canvas. It stops off screen, in a hidden tab, and after a settled first picture when motion is reduced. */
export function Plate({ fig, value, mini = false, onRead, label }: { fig: Figure; value: number; mini?: boolean; onRead?: (s: string) => void; label: string }) {
  const el = useRef<HTMLCanvasElement>(null), val = useRef(value), poke = useRef<() => void>(() => {}), told = useRef(onRead);
  val.current = value; told.current = onRead;
  useEffect(() => { poke.current(); }, [value]);
  useEffect(() => {
    const cv = el.current!, c = cv.getContext('2d')!, sim = fig.make(), still = reduced();
    let w = 0, h = 0, on = false, raf = 0, last = 0, warmed = false, said = '', read = 0, p: Pointer | null = null;
    const size = () => { const r = cv.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2); if (!r.width) return; w = r.width; h = r.height; cv.width = Math.round(w * d); cv.height = Math.round(h * d); c.setTransform(d, 0, 0, d, 0, 0); };
    const paint = () => { c.clearRect(0, 0, w, h); c.save(); sim.draw(c, w, h, val.current, inkOf(cv), mini); c.restore(); };
    const say = () => { const s = sim.read?.(val.current); if (s && s !== said) { said = s; told.current?.(s); } };
    const run = (sec: number) => { for (let t = 0; t < sec; t += 1 / 30) sim.step(1 / 30, val.current, w, h, null); };
    const tick = (t: number) => {
      raf = 0; if (!on || document.hidden) return;
      const dt = Math.min(0.05, (t - last) / 1000 || 0.016); last = t;
      sim.step(dt, val.current, w, h, p); if (p) p.tapped = false;
      paint(); if (t - read > 250) { read = t; say(); }
      raf = requestAnimationFrame(tick);
    };
    const go = () => { if (!warmed && w) { warmed = true; run(fig.warm * (mini ? 0.8 : 0.55)); paint(); say(); } if (!still && !raf && on) { last = performance.now(); raf = requestAnimationFrame(tick); } };
    poke.current = () => { if (still && w) { run(3); paint(); say(); } };
    size();
    const io = new IntersectionObserver(([e]) => { on = e.isIntersecting; if (on) go(); }, { rootMargin: '80px' }); io.observe(cv);
    const ro = new ResizeObserver(() => { const a = w, b = h; size(); if (w && (a !== w || b !== h)) { if (warmed) paint(); else if (on) go(); } }); ro.observe(cv);
    const vis = () => go(); document.addEventListener('visibilitychange', vis);
    const tap = (e: MouseEvent) => { if (mini) return; const r = cv.getBoundingClientRect(); p = { x: e.clientX - r.left, y: e.clientY - r.top, down: true, tapped: true }; if (still) { sim.step(1 / 30, val.current, w, h, p); p.tapped = false; run(2); paint(); say(); } };
    cv.addEventListener('click', tap);
    return () => { cancelAnimationFrame(raf); raf = 0; on = false; io.disconnect(); ro.disconnect(); document.removeEventListener('visibilitychange', vis); cv.removeEventListener('click', tap); };
  }, [fig, mini]);
  return <canvas ref={el} className={mini ? 'plate-cv is-mini' : 'plate-cv'} {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })} />;
}

/** A figure with its control, reading and caption. */
export function Exhibit({ fig, children }: { fig: Figure; children?: React.ReactNode }) {
  const [v, setV] = useState(fig.control?.start ?? 0), [read, setRead] = useState('');
  const k = fig.control, id = `v-${fig.id}`, done = !!fig.note.when?.(v);
  return (
    <figure className="exhibit">
      <Plate fig={fig} value={v} onRead={setRead} label={`${fig.title}. ${fig.text}`} />
      <div className="exhibit-bar">
        {k && <><label htmlFor={id}>{k.label}</label><input id={id} type="range" min={k.min} max={k.max} step={k.step} value={v} aria-valuetext={read ? `${v}. ${read}` : `${v}`} onChange={(e) => setV(+e.target.value)} style={{ '--f': (v - k.min) / (k.max - k.min) } as React.CSSProperties} /><output htmlFor={id}>{v}</output></>}
        <p className="exhibit-note" key={String(done)}><span className="vh">Mentor: </span><Hand>{done ? fig.note.then : fig.note.ask}</Hand></p>
        {read && <span className="exhibit-read">{read}</span>}
        {fig.tap && <span className="exhibit-tap">{fig.tap}</span>}
        {fig.source && <a className="exhibit-tap" href={fig.source.href}>Source: {fig.source.text}</a>}
      </div>
      {children}
    </figure>
  );
}
