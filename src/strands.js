/* The one drawing on this site: many loose threads that a mentor helps line up.
   World coordinates: x runs 0 (a question) to 1 (finished research); y is centred on 0. */
const TAU = Math.PI * 2;
export const smooth = (a, b, v) => { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
const rand = i => { const s = Math.sin(i * 127.1 + 11.7) * 43758.5453; return s - Math.floor(s); };

const COUNT = 32;
const threads = Array.from({ length: COUNT }, (_, i) => {
  const r = k => rand(i * 9 + k), half = COUNT / 2, side = i < half ? i - half : i - half + 1;
  return { lane: side / half * .15, f: [1.6 + r(1) * 2.6, 1.2 + r(2) * 2.4, 5 + r(3) * 4], p: [r(4) * TAU, r(5) * TAU, r(6) * TAU], end: .9 + r(7) * .09, dots: [.64 + r(8) * .1, .74 + r(0) * .09], pale: i % 4 === 1, r: r(2) };
});

/** Where thread `t` is at position `s`. `mess` scales the tangle, 0 to 1. */
const at = (t, s, time, mess = 1) => {
  const loose = 1 - smooth(.37, .6, s), wild = loose * mess, open = smooth(.03, .2, s);
  return [
    s + wild * open * (.055 * Math.sin(s * TAU * t.f[0] * 1.6 + t.p[0] + time * .3) + .02 * Math.sin(s * TAU * t.f[2] + t.p[2])),
    open * (t.lane * (1 - wild) + wild * (.18 * Math.sin(s * TAU * t.f[1] + t.p[1] + time * .22) + .075 * Math.sin(s * TAU * t.f[2] + t.p[2] - time * .3)))
  ];
};
// The mentor comes in from below, runs through the middle, then leaves the finished work to the student.
const mentor = s => .7 * (1 - smooth(.35, .53, s)) + .7 * smooth(.83, 1.01, s);

const line = (c, from, to, step, point) => { c.beginPath(); for (let s = from, first = true; ; s += step) { const v = Math.min(s, to), [x, y] = point(v); if (first) c.moveTo(x, y); else c.lineTo(x, y); first = false; if (s >= to) break; } c.stroke(); };

/** Draws the whole journey through a camera: { x, zx, zy, oy, w } (centre, pixels per unit, vertical origin, line width). */
export function drawJourney(c, W, H, cam, time, ink) {
  c.clearRect(0, 0, W, H); c.lineCap = c.lineJoin = 'round';
  const px = x => (x - cam.x) * cam.zx + W / 2, py = y => y * cam.zy + cam.oy;
  const from = Math.max(.035, cam.x - W / cam.zx * .5 - .1), to = Math.min(1.2, cam.x + W / cam.zx * .5 + .1), step = Math.max(.0022, 5 / cam.zx);
  c.lineWidth = cam.w;
  for (const t of threads) { if (from >= t.end) continue; c.strokeStyle = t.pale ? ink.pale : ink.line; line(c, from, Math.min(to, t.end), step, s => { const [x, y] = at(t, s, time); return [px(x), py(y)]; }); }
  c.fillStyle = ink.line;
  for (const t of threads) for (const s of t.dots) if (s > from && s < to) { c.beginPath(); c.arc(px(s), py(t.lane), cam.w * 2.1, 0, TAU); c.fill(); }
  c.strokeStyle = ink.mentor; c.lineWidth = cam.w * 4.4;
  if (to > .36) line(c, Math.max(.36, from), Math.min(to, 1.02), step, s => [px(s), py(mentor(s))]);
  c.fillStyle = ink.line; c.beginPath(); c.arc(px(.035), py(0), cam.w * 5.5, 0, TAU); c.fill();
}

/* Small versions for the programs. `order` goes from 0 (tangled) to 1 (settled into its shape). */
const shapes = {
  // Many threads become one question.
  question: (t, s) => t.lane * 2.3 * (1 - smooth(.15, .7, s)),
  // Repeated measurements settle around a curve.
  experiment: (t, s) => t.lane * .8 + .1 - .42 * Math.exp(-(((s - .56) / .15) ** 2)) * (.55 + t.r * .6),
  // Lines of a paper.
  paper: t => t.lane * 2.5
};
export function drawShape(c, W, H, shape, order, time, ink) {
  c.clearRect(0, 0, W, H); c.lineCap = c.lineJoin = 'round';
  const list = shape === 'paper' ? threads.filter((_, i) => i % 2) : threads, e = smooth(0, 1, order), u = Math.min(W, H * 1.4);
  c.lineWidth = shape === 'paper' ? Math.max(3, u / 90) : Math.max(1.5, u / 300);
  list.forEach((t, i) => {
    c.strokeStyle = i % 5 === 2 ? ink.mentor : ink.line;
    const a = shape === 'paper' ? .08 : -.05, b = shape === 'paper' ? (i % 6 === 5 ? .5 : .84 + t.r * .1) : 1.05;
    line(c, a, b, .006, s => {
      const x = s + (1 - e) * .1 * Math.sin(s * TAU * t.f[0] + t.p[0] + time * .3), y = shapes[shape](t, s) * e + (1 - e) * (.27 * Math.sin(s * TAU * t.f[1] + t.p[1] + time * .25) + .1 * Math.sin(s * TAU * t.f[2] + t.p[2]));
      return [x * W, H / 2 + y * H];
    });
  });
}

/** Keeps a canvas sharp and only draws while it is on screen. Returns a cleanup function. */
export function run(canvas, draw, still) {
  const c = canvas.getContext('2d'); let W = 0, H = 0, id = 0, seen = false;
  const frame = now => { if (W) draw(c, W, H, still ? 0 : now / 1000); if (!still && seen) id = requestAnimationFrame(frame); };
  const kick = () => { cancelAnimationFrame(id); id = requestAnimationFrame(frame); };
  const ro = new ResizeObserver(() => { const d = Math.min(devicePixelRatio || 1, 2); W = canvas.clientWidth; H = canvas.clientHeight; canvas.width = W * d; canvas.height = H * d; c.setTransform(d, 0, 0, d, 0, 0); kick(); });
  const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) kick(); });
  ro.observe(canvas); io.observe(canvas);
  return () => { cancelAnimationFrame(id); ro.disconnect(); io.disconnect(); };
}
