import { useEffect, useRef, useState } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { lenis, reduced } from '../../shared/smooth';
import { beats, layers } from './dive-data';
import { photo, src, srcSet } from './photos';

/**
 * One continuous move from a map of the planet to a handful of pebbles.
 * Scroll sets one number: how many meters fit across the window. Every picture is then drawn at its true size around
 * the same spot, so the scale bar is always right.
 */
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ease = (t: number) => t * t * (3 - 2 * t);

/** Where a beat looks, as a share of its own width, measured from the anchor stone. */
const looksFor = (phone: boolean) => beats.map((b) => {
  const l = layers.find((x) => x.photo === b.photo)!;
  const [x, y] = (phone && b.phone) || b.look;
  return [((x - l.x) * l.w) / b.width, ((y - l.y) * l.w) / photo[l.photo].ratio / b.width];
});
const wide = looksFor(false), narrow = looksFor(true);
/** The view rests on each beat, then moves. Resting is flat, so people can read. */
export interface View { width: number; dx: number; dy: number }
/** No camera saw the scales between the orbiter and the rover, so step LAND is a cut: the ground opens up out of the rover. */
const LAND = 3, LAST_ORBIT = 58;
export function viewAt(p: number, phone = false): { a: View; ground: View | null; open: number } {
  const looks = phone ? narrow : wide;
  const n = beats.length - 1, f = clamp(p) * n, i = Math.min(n - 1, Math.floor(f)), t = ease(clamp((f - i - 0.22) / 0.56));
  const view = (w0: number, w1: number, l0: number[], l1: number[], u: number): View => {
    const width = Math.exp(Math.log(w0) + (Math.log(w1) - Math.log(w0)) * u), s = 1 - (1 - u) ** 5; // the pan leads the zoom, so the next picture arrives in view
    return { width, dx: (l0[0] + (l1[0] - l0[0]) * s) * width, dy: (l0[1] + (l1[1] - l0[1]) * s) * width };
  };
  if (i !== LAND) return { a: view(beats[i].width, beats[i + 1].width, looks[i], looks[i + 1], t), ground: null, open: 0 };
  const g = beats[i + 1];
  return { a: view(beats[i].width, LAST_ORBIT, looks[i], [0, 0], clamp(t / 0.6)), ground: view(g.width, g.width, looks[i + 1], looks[i + 1], 0), open: clamp((t - 0.42) / 0.55) };
}
/** The text changes when its picture has taken over. The elevation map arrives late in its step. */
const beatAt = (p: number) => { const f = p * (beats.length - 1), i = Math.floor(f); return Math.min(beats.length - 1, i + (f - i >= (i === 1 ? 0.62 : 0.5) ? 1 : 0)); };
const unit = (m: number) => (m >= 1000 ? `${(m / 1000).toLocaleString('en-US')} km` : m >= 1 ? `${m} m` : `${Math.round(m * 100)} cm`);
export function bar(width: number, px: number, target = 150): [string, number] {
  const raw = (width / px) * target, p = 10 ** Math.floor(Math.log10(raw)), m = [1, 2, 5, 10].map((k) => k * p).reduce((a, b) => (Math.abs(b - raw) < Math.abs(a - raw) ? b : a));
  return [unit(m), (m / width) * px];
}

function Still() {
  return (
    <ol className="dive-still">{beats.map((b) => (
      <li key={b.step}><div className="still-pic"><img src={src(b.photo)} srcSet={srcSet(b.photo)} sizes="(max-width: 800px) 100vw, 50vw" alt={photo[b.photo].alt} loading="lazy" /></div><div><h3>{b.step}</h3><p>{b.line}</p><p className="dive-you"><b>In your project,</b> {b.you}</p><p className="credit">Photo: {photo[b.photo].credit}{b.note && `. ${b.note[0].toUpperCase()}${b.note.slice(1)}.`}</p></div></li>
    ))}</ol>
  );
}

export function Dive() {
  const box = useRef<HTMLDivElement>(null), cv = useRef<HTMLCanvasElement>(null), scale = useRef<HTMLParagraphElement>(null);
  const [now, setNow] = useState(0), [still, setStill] = useState(false);
  useEffect(() => { setStill(reduced()); }, []);
  useEffect(() => {
    if (still || reduced()) return;
    const c = cv.current!, g = c.getContext('2d')!, small = innerWidth < 800;
    const imgs = layers.map(() => new Image());
    let p = 0, raf = 0, dead = false, on = false, W = 0, H = 0;
    const load = () => layers.forEach((l, i) => { if (imgs[i].src) return; imgs[i].onload = () => imgs[i].decode().catch(() => {}).then(draw); imgs[i].src = src(l.photo, small ? photo[l.photo].sizes.at(-2) ?? photo[l.photo].sizes.at(-1) : undefined); });
    const draw = () => { raf ||= requestAnimationFrame(paint); };
    function paint() {
      raf = 0; if (dead || !W) return;
      const { a: orbit, ground, open } = viewAt(p, W <= 900), side = W > 900 ? Math.min(W, H * 2.2) : Math.max(W, H * 0.8);
      // On wide windows the subject sits right of center, so the text never covers it.
      const cx = W > 900 ? W * 0.62 : W * 0.5, cy = W > 900 ? H * 0.5 : H * 0.36;
      g.fillStyle = '#221A16'; g.fillRect(0, 0, W, H);
      const scene = ({ width, dx, dy }: View, set: 'orbit' | 'ground') => {
        // Close to the ground, the widest picture always reaches both sides of the window.
        const base = layers.find((l) => l.photo === 'link')!, bw = (base.w * side) / width, bx = cx - (dx * side) / width - base.x * bw;
        const slide = set === 'ground' ? Math.min(0, -bx) + Math.max(0, W - bx - bw) : 0;
        layers.forEach((l, i) => {
        const im = imgs[i], k = side / width; if (!im.naturalWidth || (l.w < 1) !== (set === 'ground')) return;
        const w = l.w * k, h = w / photo[l.photo].ratio; if (w < 3) return;
        const a = clamp((w / side - l.from) / (l.full - l.from)); if (!a) return;
        // The map has no detail left at this size, so it takes on the color of the ground around the orbiter's picture.
        if (l.photo === 'orbit') { g.globalAlpha = 0.92 * clamp((w / side - 0.12) / 0.4); g.fillStyle = '#857640'; g.fillRect(0, 0, W, H); }
        const x = cx - dx * k - l.x * w + slide, y = cy - dy * k - l.y * h;
        if (x > W || y > H || x + w < 0 || y + h < 0) return;
        const sx = Math.max(0, -x / w), sy = Math.max(0, -y / h), ex = Math.min(1, (W - x) / w), ey = Math.min(1, (H - y) / h);
        g.globalAlpha = a; g.imageSmoothingQuality = 'high';
        g.drawImage(im, sx * im.naturalWidth, sy * im.naturalHeight, (ex - sx) * im.naturalWidth, (ey - sy) * im.naturalHeight, x + sx * w, y + sy * h, (ex - sx) * w, (ey - sy) * h);
        g.globalAlpha = 1;
        });
      };
      const down = !ground && orbit.width < 1;
      if (open < 1 && !down) scene(orbit, 'orbit');
      if (down) scene(orbit, 'ground');
      if (ground && open) {
        g.save(); g.beginPath(); g.arc(cx, cy, open * open * Math.hypot(Math.max(cx, W - cx), Math.max(cy, H - cy)) + 2, 0, Math.PI * 2); g.clip();
        g.fillStyle = '#221A16'; g.fillRect(0, 0, W, H); scene(ground, 'ground'); g.restore();
      }
      const { width } = ground && open > 0.5 ? ground : orbit;
      const [label, len] = bar(width, side, W > 900 ? 150 : 90), el = scale.current!;
      el.style.opacity = open > 0 && open < 1 ? '0' : '1'; // no scale is right while two are on screen
      el.style.setProperty('--len', `${len.toFixed(1)}px`); (el.firstElementChild as HTMLElement).textContent = label;
    }
    const size = () => { const d = Math.min(devicePixelRatio || 1, 1.75); W = c.clientWidth; H = c.clientHeight; c.width = W * d; c.height = H * d; g.setTransform(d, 0, 0, d, 0, 0); draw(); };
    const st = ScrollTrigger.create({ trigger: box.current!, start: 'top top', end: 'bottom bottom', onUpdate: (s) => { p = s.progress; setNow(beatAt(p)); draw(); } });
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting && !on) { on = true; load(); } }, { rootMargin: '80% 0px' });
    io.observe(box.current!);
    const ro = new ResizeObserver(size); ro.observe(c); size();
    return () => { dead = true; cancelAnimationFrame(raf); st.kill(); io.disconnect(); ro.disconnect(); };
  }, [still]);

  const to = (i: number) => {
    const b = box.current!, y = b.getBoundingClientRect().top + scrollY + ((b.offsetHeight - innerHeight) * i) / (beats.length - 1);
    if (lenis) lenis.scrollTo(y, { duration: 1.6 }); else scrollTo(0, y);
  };
  return (
    <section className="dive" aria-labelledby="dive-h">
      {still && <div className="dive-top wrap"><h2 id="dive-h">Was there ever running water here?</h2><p className="lead">How a team of scientists closed in on the answer. A student project moves through the same steps.</p></div>}
      {still ? <Still /> : (
        <div className="dive-run" ref={box} style={{ height: `${beats.length * 95}svh` }}>
          <div className="dive-pin">
            <canvas ref={cv} role="img" aria-label={`Zoom from a map of Mars down to pebbles. Now showing: ${photo[beats[now].photo].alt}`} />
            <ol className="dive-beats">{beats.map((b, i) => <li key={b.step} className={i === now ? 'is-now' : ''}>{i ? <h3>{b.step}</h3> : <h2 id="dive-h">Was there ever running water here?</h2>}<p>{i ? b.line : <>{b.line} Scroll to follow a team of scientists as they close in on the answer.</>}</p><p className="dive-you"><b>In your project,</b> {b.you}</p><p className="credit">Photo: {photo[b.photo].credit}{b.note && `. ${b.note[0].toUpperCase()}${b.note.slice(1)}.`}</p></li>)}</ol>
            <p className="dive-scale" ref={scale} aria-hidden="true"><span>1,000 km</span><i /></p>
            <div className="dive-steps" role="group" aria-label="Steps">{beats.map((b, i) => <button key={b.step} type="button" aria-current={i === now ? 'step' : undefined} onClick={() => to(i)}>{b.step}</button>)}</div>
          </div>
        </div>
      )}
    </section>
  );
}
