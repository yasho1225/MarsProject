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
export function viewAt(p: number, phone = false) {
  const looks = phone ? narrow : wide;
  const n = beats.length - 1, f = clamp(p) * n, i = Math.min(n - 1, Math.floor(f)), t = ease(clamp((f - i - 0.22) / 0.56));
  const mix = (a: number, b: number) => a + (b - a) * t;
  const width = Math.exp(mix(Math.log(beats[i].width), Math.log(beats[i + 1].width)));
  return { width, dx: mix(looks[i][0], looks[i + 1][0]) * width, dy: mix(looks[i][1], looks[i + 1][1]) * width };
}
const unit = (m: number) => (m >= 1000 ? `${(m / 1000).toLocaleString('en-US')} km` : m >= 1 ? `${m} m` : `${Math.round(m * 100)} cm`);
export function bar(width: number, px: number, target = 150): [string, number] {
  const raw = (width / px) * target, p = 10 ** Math.floor(Math.log10(raw)), m = [1, 2, 5, 10].map((k) => k * p).reduce((a, b) => (Math.abs(b - raw) < Math.abs(a - raw) ? b : a));
  return [unit(m), (m / width) * px];
}

/** A tile of drifting dust. It wraps at the edges, so it can be repeated at any size. */
function dustTile() {
  const c = document.createElement('canvas'), n = 256; c.width = c.height = n;
  const g = c.getContext('2d')!; let s = 7; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 150; i++) {
    const x = r() * n, y = r() * n, w = 5 + r() * 34, a = 0.05 + r() * 0.12, tone = r() > 0.5 ? '236,190,150' : '70,34,18';
    for (const dx of [-n, 0, n]) for (const dy of [-n, 0, n]) { const f = g.createRadialGradient(x + dx, y + dy, 0, x + dx, y + dy, w); f.addColorStop(0, `rgba(${tone},${a})`); f.addColorStop(1, `rgba(${tone},0)`); g.fillStyle = f; g.fillRect(x + dx - w, y + dy - w, w * 2, w * 2); }
  }
  return c;
}

function Still() {
  return (
    <ol className="dive-still">{beats.map((b) => (
      <li key={b.step}><div className="still-pic"><img src={src(b.photo)} srcSet={srcSet(b.photo)} sizes="(max-width: 800px) 100vw, 50vw" alt={photo[b.photo].alt} loading="lazy" /></div><div><h3>{b.step}</h3><p>{b.line}</p><p className="credit">Photo: {photo[b.photo].credit}</p></div></li>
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
    const dust = g.createPattern(dustTile(), 'repeat')!;
    let p = 0, raf = 0, dead = false, on = false, W = 0, H = 0;
    const load = () => layers.forEach((l, i) => { if (imgs[i].src) return; imgs[i].onload = () => imgs[i].decode().catch(() => {}).then(draw); imgs[i].src = src(l.photo, small ? photo[l.photo].sizes.at(-2) ?? photo[l.photo].sizes.at(-1) : undefined); });
    const draw = () => { raf ||= requestAnimationFrame(paint); };
    function paint() {
      raf = 0; if (dead || !W) return;
      const { width, dx, dy } = viewAt(p, W <= 900), side = W > 900 ? Math.min(W, H * 1.6) : Math.max(W, H * 0.8), k = side / width;
      // On wide windows the subject sits right of center, so the text never covers it.
      const cx = W > 900 ? W * 0.62 : W * 0.5, cy = W > 900 ? H * 0.5 : H * 0.36;
      g.fillStyle = '#221A16'; g.fillRect(0, 0, W, H);
      let blur = 0;
      // No camera photographed the scales in between. Dust covers that gap instead of big blocky pixels, and it grows as you fall, so the move never stops.
      const haze = () => {
        const a = clamp((blur - 7) / 14); if (!a) return;
        g.globalAlpha = a; g.fillStyle = '#9A6642'; g.fillRect(0, 0, W, H);
        const z = Math.log2(1 / width) / 1.6, f = z - Math.floor(z);
        for (let o = 0; o < 3; o++) { const q = 2 ** (f + o - 0.4); g.globalAlpha = a * Math.sin((Math.PI * (o + f)) / 3); dust.setTransform(new DOMMatrix([q, 0, 0, q, cx, cy])); g.fillStyle = dust; g.fillRect(0, 0, W, H); }
      };
      layers.forEach((l, i) => {
        const im = imgs[i]; if (!im.naturalWidth) return;
        const w = l.w * k, h = w / photo[l.photo].ratio; if (w < 3) return;
        const a = clamp((w / side - l.from) / (l.full - l.from)); if (!a) return;
        haze();
        blur = (w / im.naturalWidth) * (photo[l.photo].sizes.length > 1 && small ? 0.6 : 1);
        const x = cx - dx * k - l.x * w, y = cy - dy * k - l.y * h;
        if (x > W || y > H || x + w < 0 || y + h < 0) return;
        const sx = Math.max(0, -x / w), sy = Math.max(0, -y / h), ex = Math.min(1, (W - x) / w), ey = Math.min(1, (H - y) / h);
        g.globalAlpha = a; g.imageSmoothingQuality = 'high';
        g.drawImage(im, sx * im.naturalWidth, sy * im.naturalHeight, (ex - sx) * im.naturalWidth, (ey - sy) * im.naturalHeight, x + sx * w, y + sy * h, (ex - sx) * w, (ey - sy) * h);
      });
      haze();
      g.globalAlpha = 1;
      const [label, len] = bar(width, side, W > 900 ? 150 : 90), el = scale.current!;
      el.style.setProperty('--len', `${len.toFixed(1)}px`); (el.firstElementChild as HTMLElement).textContent = label;
    }
    const size = () => { const d = Math.min(devicePixelRatio || 1, 1.75); W = c.clientWidth; H = c.clientHeight; c.width = W * d; c.height = H * d; g.setTransform(d, 0, 0, d, 0, 0); draw(); };
    const st = ScrollTrigger.create({ trigger: box.current!, start: 'top top', end: 'bottom bottom', onUpdate: (s) => { p = s.progress; setNow(Math.floor(p * (beats.length - 1) + 0.36)); draw(); } });
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting && !on) { on = true; load(); } }, { rootMargin: '120% 0px' });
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
            <ol className="dive-beats">{beats.map((b, i) => <li key={b.step} className={i === now ? 'is-now' : ''}>{i ? <h3>{b.step}</h3> : <h2 id="dive-h">Was there ever running water here?</h2>}<p>{i ? b.line : <>{b.line} Scroll to follow a team of scientists as they close in on the answer. A student project moves through the same steps.</>}</p><p className="credit">Photo: {photo[b.photo].credit}</p></li>)}</ol>
            <p className="dive-scale" ref={scale} aria-hidden="true"><span>1,000 km</span><i /></p>
            <div className="dive-steps" role="group" aria-label="Steps">{beats.map((b, i) => <button key={b.step} type="button" aria-current={i === now ? 'step' : undefined} onClick={() => to(i)}>{b.step}</button>)}</div>
          </div>
        </div>
      )}
    </section>
  );
}
