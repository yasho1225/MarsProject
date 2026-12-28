/**
 * Nine working figures, one for the published research area of each mentor.
 * Each is a small model computed live on a canvas. None of them shows a mentor's own results.
 * `v` is the value of the figure's one control. Lengths are in CSS pixels.
 */
export interface Ink { line: string; pen: string; paper: string }
export interface Pointer { x: number; y: number; down: boolean; tapped: boolean }
export interface Sim { step(dt: number, v: number, w: number, h: number, p: Pointer | null): void; draw(c: CanvasRenderingContext2D, w: number, h: number, v: number, ink: Ink, mini: boolean): void; read?(v: number): string }
export interface Control { label: string; min: number; max: number; step: number; start: number }
export interface Figure { /** What the mentor writes beside the figure, and what changes once you try it. */ note: { ask: string; when?: (v: number) => boolean; then?: string }; id: string; mentor: string; field: string; title: string; text: string; tap?: string; /** The same action as a tap, as a button. */ act?: string; control?: Control; warm: number; make(): Sim; source?: { text: string; href: string } }

const TAU = Math.PI * 2;
/** A repeatable random source, so a figure opens the same way each time. */
const seeded = (s: number) => () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const clamp = (x: number, a: number, b: number) => Math.min(b, Math.max(a, x));

/* 1. C. elegans crawls by bending, and follows its own track across the plate. */
function worm(): Sim {
  const r = seeded(4), track: [number, number][] = [];
  let x = 0, y = 0, dir = 0.2, phase = 0, food: [number, number] | null = null, rest = 0, ready = false;
  return {
    step(dt, _v, w, h, p) {
      const L = Math.min(w * 0.62, h * 0.92);
      if (!ready) { ready = true; x = w * 0.3; y = h * 0.62; food = [w * 0.74, h * 0.4]; }
      if (p?.tapped) { food = [p.x, p.y]; rest = 0; }
      const W0 = L * 0.07, f = food!, d = Math.hypot(f[0] - x, f[1] - y);
      if (d < L * 0.16) { rest += dt; if (rest > 3.2) { rest = 0; food = [w * (0.2 + 0.6 * r()), h * (0.22 + 0.56 * r())]; } }
      const speed = L * (d < L * 0.16 ? 0.03 : 0.3);
      // Near the rim of the plate the worm turns back sooner, so it stays in view.
      const rim = x < w * 0.22 || x > w * 0.78 || y < h * 0.27 || y > h * 0.73;
      const want = rim ? Math.atan2(h / 2 - y, w / 2 - x) : Math.atan2(f[1] - y, f[0] - x), turn = Math.atan2(Math.sin(want - dir), Math.cos(want - dir));
      dir += clamp(turn, -0.9, 0.9) * dt * (rim ? 3.4 : 0.8); phase += (speed / L) * dt * 9.4;
      const a = dir + 0.95 * Math.sin(phase);
      x = clamp(x + Math.cos(a) * speed * dt, W0, w - W0); y = clamp(y + Math.sin(a) * speed * dt, W0, h - W0);
      const last = track[track.length - 1];
      if (!last || Math.hypot(last[0] - x, last[1] - y) > 1.2) { track.push([x, y]); if (track.length > 1600) track.shift(); }
    },
    draw(c, w, h, _v, ink, mini) {
      const L = Math.min(w * 0.62, h * 0.92), W = L * 0.046;
      if (food) { c.fillStyle = ink.pen; const q = seeded(9), R = L * 0.13; for (let i = 0; i < (mini ? 40 : 260); i++) { const a = q() * TAU, k = R * Math.sqrt(q()); c.globalAlpha = 0.75; c.beginPath(); c.arc(food[0] + Math.cos(a) * k, food[1] + Math.sin(a) * k, mini ? 0.7 : 1.1, 0, TAU); c.fill(); } c.globalAlpha = 1; }
      c.strokeStyle = ink.line; c.lineWidth = mini ? 0.6 : 0.9; c.globalAlpha = 0.38; c.beginPath(); track.forEach(([a, b], i) => (i ? c.lineTo(a, b) : c.moveTo(a, b))); c.stroke(); c.globalAlpha = 1;
      const body: [number, number][] = []; let len = 0;
      for (let i = track.length - 1; i > 0 && len < L; i--) { body.push(track[i]); len += Math.hypot(track[i][0] - track[i - 1][0], track[i][1] - track[i - 1][1]); }
      const n = body.length; if (n < 8) return;
      const at = (i: number) => { const a = body[Math.max(0, i - 2)], b = body[Math.min(n - 1, i + 2)], m = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, t = i / (n - 1); const k = W * Math.min(1, Math.sqrt(t * 9 + 0.08)) * (t > 0.6 ? Math.pow((1 - t) / 0.4, 0.75) : 1); return [body[i][0], body[i][1], -(b[1] - a[1]) / m, (b[0] - a[0]) / m, k]; };
      c.beginPath(); for (let i = 0; i < n; i++) { const [a, b, nx, ny, k] = at(i); i ? c.lineTo(a + nx * k, b + ny * k) : c.moveTo(a + nx * k, b + ny * k); } for (let i = n - 1; i >= 0; i--) { const [a, b, nx, ny, k] = at(i); c.lineTo(a - nx * k, b - ny * k); } c.closePath();
      c.fillStyle = ink.paper; c.fill(); c.lineWidth = mini ? 1 : 1.6; c.lineJoin = 'round'; c.stroke();
      if (mini) return;
      const spot = (t: number, k: number, fill: boolean) => { const [a, b, , , q] = at(Math.round(t * (n - 1))); c.beginPath(); c.arc(a, b, q * k, 0, TAU); fill ? c.fill() : c.stroke(); };
      c.fillStyle = ink.line; c.lineWidth = 1; spot(0.09, 0.55, false); spot(0.155, 0.72, false); spot(0.155, 0.2, true);
      for (let t = 0.44; t < 0.6; t += 0.035) spot(t, 0.5, false);
      c.beginPath(); for (let i = Math.round(0.19 * n); i < 0.92 * n; i++) { const [a, b, nx, ny, k] = at(i), s = Math.sin(i * 0.55) * k * 0.34; i === Math.round(0.19 * n) ? c.moveTo(a + nx * s, b + ny * s) : c.lineTo(a + nx * s, b + ny * s); } c.stroke();
    },
  };
}

/* 2. A small neural network, trained while you watch, learns a border between two groups. */
function net(): Sim {
  const r = seeded(21), pts: [number, number, number][] = [];
  for (let i = 0; i < 46; i++) { const t = Math.PI * (i / 45), e = () => (r() - 0.5) * 0.24; pts.push([-0.42 + 0.72 * Math.cos(t) + e(), -0.2 + 0.8 * Math.sin(t) + e(), 0], [0.32 + 0.72 * Math.cos(t) + e(), 0.22 - 0.8 * Math.sin(t) + e(), 1]); }
  let H = 0, W: number[][] = [], V: number[] = [], b = 0, seen = 0, next = 0;
  const reset = (n: number) => { H = n; seen = 0; b = 0; W = Array.from({ length: n }, () => [(r() - 0.5) * 3, (r() - 0.5) * 3, (r() - 0.5) * 2]); V = W.map(() => (r() - 0.5) * 1.4); };
  const run = (x: number, y: number, out?: number[]) => { let s = b; for (let j = 0; j < H; j++) { const k = Math.tanh(W[j][0] * x + W[j][1] * y + W[j][2]); if (out) out[j] = k; s += V[j] * k; } return 1 / (1 + Math.exp(-s)); };
  const grid = new Float32Array(97 * 97);
  return {
    step(dt, v, w, h, p) {
      if (v !== H) reset(v);
      const S = Math.min(w, h) * 0.46;
      if (p?.tapped) { pts.push([(p.x - w / 2) / S, (p.y - h / 2) / S, next]); next = 1 - next; }
      const o: number[] = [], lr = 0.09;
      for (let k = 0; k < Math.min(900, 26000 * dt); k++) { const q = pts[(r() * pts.length) | 0], e = run(q[0], q[1], o) - q[2]; b -= lr * e; for (let j = 0; j < H; j++) { const g = e * V[j] * (1 - o[j] * o[j]); V[j] -= lr * e * o[j]; W[j][0] -= lr * g * q[0]; W[j][1] -= lr * g * q[1]; W[j][2] -= lr * g; } seen++; }
    },
    draw(c, w, h, _v, ink, mini) {
      const S = Math.min(w, h) * 0.46, X = w / S / 2, Y = h / S / 2, G = mini ? 36 : 96;
      for (let j = 0; j <= G; j++) for (let i = 0; i <= G; i++) grid[j * (G + 1) + i] = run(-X + (2 * X * i) / G, -Y + (2 * Y * j) / G);
      const cw = w / G, ch = h / G;
      for (const L of mini ? [0.2, 0.5, 0.8] : [0.03, 0.1, 0.2, 0.35, 0.5, 0.65, 0.8, 0.9, 0.97]) {
        c.strokeStyle = L === 0.5 ? ink.pen : ink.line; c.lineWidth = L === 0.5 ? (mini ? 1.6 : 3) : 0.8; c.globalAlpha = L === 0.5 ? 1 : 0.6; c.beginPath();
        for (let j = 0; j < G; j++) for (let i = 0; i < G; i++) {
          const a = grid[j * (G + 1) + i] - L, d = grid[j * (G + 1) + i + 1] - L, e = grid[(j + 1) * (G + 1) + i + 1] - L, f = grid[(j + 1) * (G + 1) + i] - L, q: number[] = [];
          if (a * d < 0) q.push((i + a / (a - d)) * cw, j * ch); if (d * e < 0) q.push((i + 1) * cw, (j + d / (d - e)) * ch); if (e * f < 0) q.push((i + f / (f - e)) * cw, (j + 1) * ch); if (f * a < 0) q.push(i * cw, (j + a / (a - f)) * ch);
          for (let k = 0; k + 3 < q.length; k += 4) { c.moveTo(q[k], q[k + 1]); c.lineTo(q[k + 2], q[k + 3]); }
        }
        c.stroke();
      }
      c.globalAlpha = 1; c.lineWidth = mini ? 0.8 : 1.5; const R = mini ? 1.5 : 4.2; c.strokeStyle = c.fillStyle = ink.line;
      for (const [x, y, k] of pts) { c.beginPath(); c.arc(w / 2 + x * S, h / 2 + y * S, R, 0, TAU); if (k) c.fill(); else { c.fillStyle = ink.paper; c.fill(); c.fillStyle = ink.line; c.stroke(); } }
    },
    read: () => { let ok = 0; for (const q of pts) if ((run(q[0], q[1]) > 0.5) === !!q[2]) ok++; return `${Math.round((100 * ok) / pts.length)}% sorted correctly`; },
  };
}

/* 3. Ions held in a trap repel each other. Few of them form a line. Too many, and the line buckles. */
function ions(): Sim {
  const r = seeded(3); let bent = false, off = 0; let q: { x: number; y: number; u: number; v: number }[] = [];
  return {
    step(dt, v, w, h, p) {
      while (q.length < v) q.push({ x: (r() - 0.5) * 4, y: (r() - 0.5) * 0.3, u: 0, v: 0 });
      if (q.length > v) q.length = v;
      const S = Math.min(w / 12.5, h / 5);
      if (p?.tapped && q.length) { const a = (p.x - w / 2) / S, b = (p.y - h / 2) / S; const n = q.reduce((m, i) => (Math.hypot(i.x - a, i.y - b) < Math.hypot(m.x - a, m.y - b) ? i : m)); n.v += 5; n.u += (n.x - a) * 3; }
      const n = 8, t = Math.min(dt, 0.033) / n, wide = q.length ? Math.max(...q.map((i) => Math.abs(i.y))) : 0;
      off += (wide - off) * Math.min(1, dt * 1.2); if (off > 0.2) bent = true; if (off < 0.1) bent = false;
      for (let k = 0; k < n; k++) {
        const F = q.map((i) => [-0.42 * i.x, -7.5 * i.y]);
        for (let i = 0; i < q.length; i++) for (let j = i + 1; j < q.length; j++) { const a = q[i].x - q[j].x, b = q[i].y - q[j].y, d = Math.max(0.12, Math.hypot(a, b)), f = 1.9 / (d * d * d); F[i][0] += a * f; F[i][1] += b * f; F[j][0] -= a * f; F[j][1] -= b * f; }
        q.forEach((i, m) => { i.u += (F[m][0] * 9 - i.u * 1.5) * t + (r() - 0.5) * 0.02; i.v += (F[m][1] * 9 - i.v * 1.5) * t + (r() - 0.5) * 0.02; i.x = clamp(i.x + i.u * t, -5.2, 5.2); i.y += i.v * t; });
      }
    },
    draw(c, w, h, _v, ink, mini) {
      const S = Math.min(w / 12.5, h / 5), g = h * 0.3, m = w * 0.06; c.strokeStyle = ink.line; c.fillStyle = ink.line;
      for (const s of [-1, 1]) {
        const y = h / 2 + s * (g + h * 0.055), k = h * 0.055; c.lineWidth = mini ? 0.8 : 1.4;
        c.strokeRect(m, y - k, w - 2 * m, 2 * k); c.lineWidth = 0.6; c.beginPath(); for (let x = m + 2 * k; x < w - m; x += mini ? 5 : 9) { c.moveTo(x, y - k); c.lineTo(x - 2 * k, y + k); } c.stroke();
      }
      if (!mini) for (let l = 1; l < 6; l++) { c.globalAlpha = 0.3; c.lineWidth = 0.7; c.beginPath(); c.ellipse(w / 2, h / 2, ((w / 2 - m) * l) / 5.2, (g * 0.86 * l) / 5.2, 0, 0, TAU); c.stroke(); c.globalAlpha = 1; }
      for (const i of q) { const x = w / 2 + i.x * S, y = h / 2 + i.y * S, R = S * 0.17; c.fillStyle = ink.pen; c.beginPath(); c.arc(x, y, Math.max(1.8, R), 0, TAU); c.fill(); if (!mini) { c.strokeStyle = ink.pen; c.lineWidth = 0.9; for (let k = 2; k < 4; k++) { c.beginPath(); c.arc(x, y, R * (0.45 + k * 0.62), 0, TAU); c.stroke(); } } }
    },
    read: (v) => `${v} ions, ${bent ? 'buckled into a zigzag' : 'in a line'}`,
  };
}

/* 4. Crossing beams add up in one place, and each one alone stays weak. */
function beams(): Sim {
  let shown = 0, spin = 0;
  return {
    step(dt, v) { shown += (v - shown) * Math.min(1, dt * 7); spin += dt * 0.05; },
    draw(c, w, h, v, ink, mini) {
      const R = Math.min(w * 0.42, h * 0.43), cx = w / 2, cy = h / 2, tx = cx + R * 0.2, ty = cy - R * 0.1, T = R * 0.19;
      const body = () => { c.beginPath(); c.ellipse(cx, cy, R * 1.12, R * 0.92, 0, 0, TAU); };
      c.save(); body(); c.clip(); c.strokeStyle = ink.pen; const per = mini ? 5 : 11;
      for (let i = 0; i < v; i++) {
        const a = -Math.PI / 2 + spin + (TAU * i) / Math.max(1, shown) * (v % 2 ? 1 : (v - 0.5) / v), dx = Math.cos(a), dy = Math.sin(a);
        c.globalAlpha = clamp(0.95 / Math.sqrt(v) + 0.06, 0, 1); c.lineWidth = mini ? 0.8 : 1.35; c.beginPath();
        for (let k = 0; k < per; k++) { const o = (k / (per - 1) - 0.5) * 2 * T; c.moveTo(tx - dy * o + dx * R * 3, ty + dx * o + dy * R * 3); c.lineTo(tx - dy * o - dx * R * 3, ty + dx * o - dy * R * 3); } c.stroke();
      }
      c.restore(); c.globalAlpha = 1; c.strokeStyle = ink.line; c.lineWidth = mini ? 1.1 : 2; body(); c.stroke();
      if (!mini) { c.lineWidth = 1; c.beginPath(); c.ellipse(cx - R * 0.42, cy + R * 0.02, R * 0.26, R * 0.46, 0.18, 0, TAU); c.moveTo(cx + R * 0.8, cy); c.ellipse(cx + R * 0.52, cy + R * 0.06, R * 0.28, R * 0.46, -0.18, 0, TAU); c.moveTo(cx + R * 0.1, cy + R * 0.62); c.ellipse(cx, cy + R * 0.62, R * 0.1, R * 0.12, 0, 0, TAU); c.stroke(); }
      c.beginPath(); for (let a = 0; a <= TAU + 0.01; a += 0.12) { const k = T * (0.86 + 0.13 * Math.sin(3 * a + 1) + 0.06 * Math.sin(7 * a)); a ? c.lineTo(tx + Math.cos(a) * k, ty + Math.sin(a) * k) : c.moveTo(tx + k * Math.cos(a), ty + k * Math.sin(a)); } c.lineWidth = mini ? 1.2 : 2.6; c.stroke();
    },
    read: (v) => `Target 100%, each path ${Math.round(100 / v)}%`,
  };
}

/* 5. PCR copies DNA. Every cycle, each strand gets a new partner, so the count doubles. */
function pcr(): Sim {
  let from = 0, t = 1, now = 0;
  const lay = (n: number, i: number, w: number, h: number) => { const a = Math.ceil(n / 2), cols = 1 << a, rows = 1 << (n - a); let x = 0, y = 0; for (let k = 0; k < n; k++) { const bit = (i >> (n - 1 - k)) & 1; if (k % 2 === 0) x = x * 2 + bit; else y = y * 2 + bit; } return [((x + 0.5) / cols) * w, ((y + 0.5) / rows) * h, Math.min(w / cols, h / rows)]; };
  return {
    step(dt, v) { if (v !== now) { from = now; now = v; t = 0; } t = Math.min(1, t + dt * 1.7); },
    draw(c, w, h, _v, ink, mini) {
      const e = 1 - Math.pow(1 - t, 4), n = now, N = 1 << n, pad = mini ? 3 : 18, W = w - 2 * pad, H = h - 2 * pad;
      const up = n > from, shift = Math.abs(n - from); const old: [number, number][] = [], neu: [number, number][] = [];
      let s = 0;
      for (let i = 0; i < N; i++) { const [x, y, z] = lay(n, i, W, H); const [px, py, pz] = up ? lay(from, i >> shift, W, H) : [x, y, z]; s = pz + (z - pz) * e; const X = pad + px + (x - px) * e, Y = pad + py + (y - py) * e; old.push([X, Y]); if (n > 0) neu.push([X, Y]); }
      const L = Math.min(s * 0.42, H * 0.42), g = clamp(s * 0.13, 1, 22), half = L;
      const helix = (list: [number, number][], ph: number, col: string) => { c.strokeStyle = col; c.lineWidth = clamp(s * 0.03, 0.9, 6); c.lineCap = 'round'; c.beginPath(); const q = s > 60 ? 28 : s > 26 ? 12 : 5; for (const [x, y] of list) for (let k = 0; k <= q; k++) { const u = k / q, a = x + Math.sin(u * TAU * 1.25 + ph) * g, b = y - half + 2 * half * u; k ? c.lineTo(a, b) : c.moveTo(a, b); } c.stroke(); };
      if (s > 60) { c.strokeStyle = ink.line; c.lineWidth = 1; c.beginPath(); for (const [x, y] of old) for (let k = 1; k < 16; k++) { const u = k / 16, a = Math.sin(u * TAU * 1.25) * g; c.moveTo(x + a, y - half + 2 * half * u); c.lineTo(x - a, y - half + 2 * half * u); } c.globalAlpha = 0.5; c.stroke(); c.globalAlpha = 1; }
      helix(old, 0, ink.line); helix(n ? neu : old, Math.PI, n ? ink.pen : ink.line);
      // With hundreds of copies each one is tiny, so a lens shows one of them.
      if (n > 6 && !mini) {
        const R = Math.min(h * 0.26, 120), X = w - R - 26, Y = h - R - 26; c.fillStyle = ink.paper; c.lineWidth = 2; c.strokeStyle = ink.pen; c.beginPath(); c.arc(X, Y, R, 0, TAU); c.fill(); c.stroke();
        c.fillStyle = ink.line; c.font = '600 14px "Libre Franklin Variable", sans-serif'; c.textAlign = 'center'; c.fillText('one copy', X, Y + R * 0.88); c.textAlign = 'left';
        for (const [ph, col] of [[0, ink.line], [Math.PI, ink.pen]] as const) { c.strokeStyle = col; c.lineWidth = 4; c.beginPath(); for (let k = 0; k <= 40; k++) { const u = k / 40, a = X + Math.sin(u * TAU * 1.25 + ph) * R * 0.24, b = Y - R * 0.76 + R * 1.36 * u; k ? c.lineTo(a, b) : c.moveTo(a, b); } c.stroke(); }
      }
    },
    read: (v) => `${(1 << v).toLocaleString('en-US')} ${v ? 'copies' : 'copy'}`,
  };
}

/* 6. A nerve cell, computed with the Hodgkin and Huxley equations of 1952. */
function neuron(): Sim {
  let V = -65, m = 0.05, n = 0.32, hh = 0.6, kick = 0, was = NaN; const trace: number[] = [];
  const f = (x: number, k: number) => (Math.abs(x) < 1e-6 ? k : x / (1 - Math.exp(-x / k)));
  return {
    step(dt, v, _w, _h, p) {
      if (p?.tapped) kick = 1.2;
      // Every new current starts from a cell at rest, so each setting always gives the same answer.
      if (v !== was) { was = v; V = -65; m = 0.05; n = 0.32; hh = 0.6; trace.push(NaN); }
      const steps = Math.round(Math.min(dt, 0.05) * 34 / 0.025);
      for (let i = 0; i < steps; i++) {
        const I = v + (kick > 0 ? 28 : 0); kick -= 0.025; const d = 0.025;
        const am = 0.1 * f(V + 40, 10), bm = 4 * Math.exp(-(V + 65) / 18), ah = 0.07 * Math.exp(-(V + 65) / 20), bh = 1 / (1 + Math.exp(-(V + 35) / 10)), an = 0.01 * f(V + 55, 10), bn = 0.125 * Math.exp(-(V + 65) / 80);
        m += d * (am * (1 - m) - bm * m); hh += d * (ah * (1 - hh) - bh * hh); n += d * (an * (1 - n) - bn * n);
        V += d * (I - 120 * m * m * m * hh * (V - 50) - 36 * n * n * n * n * (V + 77) - 0.3 * (V + 54.4));
        if (i % 8 === 0) trace.push(V);
      }
      while (trace.length > 620) trace.shift();
    },
    draw(c, w, h, _v, ink, mini) {
      const y = (V: number) => h * 0.86 - ((V + 80) / 125) * h * 0.74, R = mini ? w * 0.96 : w * 0.88;
      if (!mini) { c.strokeStyle = ink.line; c.globalAlpha = 0.35; c.lineWidth = 0.8; for (const k of [-55]) { c.setLineDash([3, 6]); c.beginPath(); c.moveTo(0, y(k)); c.lineTo(w, y(k)); c.stroke(); c.setLineDash([]); } c.globalAlpha = 1; }
      const path = () => { c.beginPath(); trace.forEach((V, i) => { if (Number.isNaN(V)) return; const x = R - ((trace.length - 1 - i) / 620) * R; i && !Number.isNaN(trace[i - 1]) ? c.lineTo(x, y(V)) : c.moveTo(x, y(V)); }); };
      c.lineJoin = 'round'; c.strokeStyle = ink.line; c.lineWidth = mini ? 1.3 : 2.6; path(); c.stroke();
      if (trace.length) { c.fillStyle = ink.pen; c.beginPath(); c.arc(R, y(trace[trace.length - 1]), mini ? 2.4 : 6, 0, TAU); c.fill(); }
    },
    read: (v) => (v < 2.3 ? 'Too little current: the cell stays quiet' : v < 6.3 ? 'Near the threshold: it fires, then stops' : 'Above the threshold: it keeps firing'),
  };
}

/* 7. One stroke is one maternal death for every 100,000 live births. United States, 2024. */
export const maternal: [string, number][] = [['Black', 44.8], ['Asian', 18.1], ['White', 14.2], ['Hispanic', 12.1]];
function strokes(): Sim {
  let t = 0;
  return {
    step(dt) { t = Math.min(1, t + dt * 0.8); },
    draw(c, w, h, _v, ink, mini) {
      const pad = mini ? 4 : Math.max(14, w * 0.04), left = mini ? 0 : 0, rows = maternal.length, rh = (h - 2 * pad) / rows, gap = (w - 2 * pad - left) / 45.5, q = seeded(12);
      maternal.forEach(([name, rate], r) => {
        const y = pad + r * rh + (mini ? 0 : 24), H = rh - (mini ? 5 : 38); c.strokeStyle = r ? ink.line : ink.pen; c.lineCap = 'round'; c.lineWidth = clamp(gap * 0.24, 1, 4.5);
        if (!mini) { c.fillStyle = r ? ink.line : ink.pen; c.font = `600 15px "Libre Franklin Variable", sans-serif`; c.fillText(`${name}${r < 3 ? ', not Hispanic' : ''}: ${rate}`, pad, y - 8); }
        c.beginPath(); for (let i = 0; i < rate * t; i++) { const x = pad + (i + 0.4) * gap, part = Math.min(1, rate - i), j = (q() - 0.5) * gap * 0.3; c.moveTo(x + j, y + (1 - part) * H); c.lineTo(x - j, y + H - (q() * H) / 14); } c.stroke();
      });
    },
  };
}

/* 8. A biofilm spreads from its edge. An enzyme that eats the film opens it up again. */
function film(): Sim {
  const G = 11, cells = new Map<number, { x: number; y: number; a: number; age: number }>(); const r = seeded(77); let cols = 0, rows = 0, room = 1, dish = (_x: number, _y: number) => true, ph: { x: number; y: number; t: number }[] = [];
  return {
    step(dt, v, w, h, p) {
      const g = w < 260 ? 5.2 : G;
      if (!cols) { cols = Math.floor(w / g); rows = Math.floor(h / g); const R = Math.min(w, h) * 0.48; dish = (X, Y) => Math.hypot((X + 0.5) * g - w / 2, (Y + 0.5) * g - h / 2) < R - g * 0.8; room = 0; for (let Y = 0; Y < rows; Y++) for (let X = 0; X < cols; X++) if (dish(X, Y)) room++; for (const [a, b] of [[0.42, 0.42], [0.56, 0.62], [0.53, 0.28]]) { const i = Math.floor(b * rows) * cols + Math.floor(a * cols); cells.set(i, { x: (i % cols + 0.5) * g, y: (Math.floor(i / cols) + 0.5) * g, a: 0, age: 1 }); } }
      if (p?.tapped) ph.push({ x: p.x, y: p.y, t: 0 });
      ph = ph.filter((q) => (q.t += dt) < 2.2);
      const list = [...cells.entries()];
      for (const [i, k] of list) {
        k.age = Math.min(1, k.age + dt * 3);
        const X = i % cols, Y = Math.floor(i / cols); let free = 0;
        for (let d = 0; d < 6; d++) { const nx = X + [1, -1, 0, 0, 1, -1][d], ny = Y + [0, 0, 1, -1, 1, -1][d]; if (!dish(nx, ny)) continue; const j = ny * cols + nx; if (cells.has(j)) continue; free++; if (r() < dt * 0.62) cells.set(j, { x: (nx + 0.5 + (r() - 0.5) * 0.7) * g, y: (ny + 0.5 + (r() - 0.5) * 0.7) * g, a: Math.atan2(ny - Y, nx - X) + (r() - 0.5) * 1.1, age: 0 }); }
        if (cells.size > 3 && r() < dt * v * (free ? 0.36 : 0.02)) cells.delete(i);
        for (const q of ph) if (Math.hypot(k.x - q.x, k.y - q.y) < q.t * Math.min(w, h) * 0.13 && r() < dt * 14 && cells.size > 3) cells.delete(i);
      }
    },
    draw(c, w, h, _v, ink, mini) {
      const g = w < 260 ? 5.2 : G; c.strokeStyle = ink.line; c.lineWidth = mini ? 0.8 : 1.4; c.beginPath(); c.arc(w / 2, h / 2, Math.min(w, h) * 0.48, 0, TAU); c.stroke(); c.lineCap = 'round'; c.lineWidth = g * 0.42; c.beginPath();
      for (const k of cells.values()) { const L = g * 0.3 * k.age, a = Math.cos(k.a) * L, b = Math.sin(k.a) * L; c.moveTo(k.x - a, k.y - b); c.lineTo(k.x + a + 0.01, k.y + b); } c.stroke();
      c.strokeStyle = ink.pen; for (const q of ph) { c.globalAlpha = 1 - q.t / 2.2; c.lineWidth = 2.5; c.beginPath(); c.arc(q.x, q.y, q.t * Math.min(w, h) * 0.13, 0, TAU); c.stroke(); } c.globalAlpha = 1; void mini;
    },
    read: () => `${cols ? Math.round((100 * cells.size) / room) : 0}% of the dish covered`,
  };
}

/* 9. Metal ions drift past a porous solid. More surface, more places to stick. */
function sponge(): Sim {
  const r = seeded(8); let seen = 0, held = 0, key = '';
  let sites: { x: number; y: number; t: number }[] = [], ions: { x: number; y: number; vx: number; vy: number; kind: number; on: boolean }[] = [];
  const wave = (l: number, n: number, y: number, w: number, h: number) => w * (0.24 + (0.56 * (l + 0.5)) / n) + Math.sin((y / h) * TAU * 1.6 + l * 1.7) * w * 0.032;
  return {
    step(dt, v, w, h) {
      const k = `${v}|${Math.round(w)}`; if (k !== key) { key = k; sites = []; const d = Math.max(9, h / 19); for (let l = 0; l < v; l++) for (let y = d; y < h - d / 2; y += d) sites.push({ x: wave(l, v, y, w, h), y, t: 0 }); seen = held = 0; }
      const mini = w < 260, max = mini ? 34 : 120, sp = w * 0.13;
      if (ions.length < max && r() < dt * max * 0.5) ions.push({ x: -5, y: r() * h, vx: 0, vy: 0, kind: r() < 0.5 ? 0 : 1, on: true });
      sites.forEach((s) => (s.t = Math.max(0, s.t - dt)));
      const reach = Math.max(6, h / 42);
      ions = ions.filter((i) => {
        i.vx += (sp - i.vx) * dt * 2 + (r() - 0.5) * sp * 0.6; i.vy += -i.vy * dt * 2 + (r() - 0.5) * sp * 0.7; i.x += i.vx * dt; i.y += i.vy * dt; if (i.y < 0 || i.y > h) i.vy *= -1; i.y = clamp(i.y, 0, h);
        for (const s of sites) if (!s.t && Math.abs(s.x - i.x) < reach && Math.abs(s.y - i.y) < reach) { s.t = 7 + r() * 4; seen++; held++; return false; }
        if (i.x > w + 6) { seen++; return false; } return true;
      });
      const fade = Math.exp(-dt / 5); seen *= fade; held *= fade;
    },
    draw(c, w, h, v, ink, mini) {
      c.strokeStyle = ink.line; const d = Math.max(9, h / 19), b = d * 0.3;
      for (let l = 0; l < v; l++) { c.lineWidth = mini ? 1 : 1.8; c.beginPath(); for (let y = 0; y <= h; y += 6) { const x = wave(l, v, y, w, h); y ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); }
      c.lineWidth = mini ? 0.7 : 1.2; for (const s of sites) { c.fillStyle = s.t ? ink.pen : ink.paper; c.beginPath(); c.rect(s.x - b, s.y - b, 2 * b, 2 * b); c.fill(); c.stroke(); }
      c.fillStyle = ink.pen; c.strokeStyle = ink.pen; for (const i of ions) { c.beginPath(); c.arc(i.x, i.y, mini ? 1.5 : 3.4, 0, TAU); i.kind ? c.fill() : c.stroke(); }
    },
    read: () => (seen < 5 ? 'Counting ions' : `${Math.round((100 * held) / seen)}% caught in the last few seconds, ${Math.round((100 * sites.filter((s) => s.t).length) / sites.length)}% of squares full`),
  };
}

export const figures: Figure[] = [
  { id: 'worm', note: { ask: 'Can you lead it in a circle?' }, mentor: 'Sarah Verma', field: 'Mitochondrial genetics', title: 'A worm on a plate', text: 'Sarah studied mitochondrial genetics in C. elegans, a worm one millimeter long. It crawls by bending, and it steers toward the smell of food.', tap: 'Or tap anywhere on the plate.', act: 'Move the food', warm: 16, make: worm },
  { id: 'film', note: { ask: 'Try 8. Does it shrink?', when: (v) => v > 6, then: 'Good. How would you measure that?' }, mentor: 'Iccha Bendigeri', field: 'Bacterial biofilms', title: 'A biofilm that spreads', text: 'Iccha is changing an enzyme carried by the T7 virus so that it breaks down bacterial films. Here, a little enzyme slows the film down, and enough of it makes the film shrink.', tap: 'Or tap the dish.', act: 'Drop enzyme in one place', control: { label: 'Enzyme', min: 0, max: 8, step: 1, start: 2 }, warm: 9, make: film },
  { id: 'beams', note: { ask: 'Compare nine beams with one.', when: (v) => v === 1, then: 'See? The path gets as much as the target.' }, mentor: 'Kateryna Lytvynuik', field: 'Radiation oncology', title: 'Beams that cross', text: 'Kateryna worked on treatment planning in radiation oncology. Beams from many sides add up at the tumor, while each path through the body receives less. This is simplified: real beams also weaken as they travel.', control: { label: 'Beams', min: 1, max: 9, step: 1, start: 5 }, warm: 3, make: beams },
  { id: 'net', note: { ask: 'Is one neuron enough?', when: (v) => v === 1, then: 'No. Can you say why not?' }, mentor: 'Fiza Syed', field: 'Comparative neurobiology', title: 'A network that learns a border', text: 'Fiza compares primates and humans with computational neural networks. This one is learning to tell two groups of points apart, right now, on your device.', tap: 'Or tap the figure.', act: 'Add a point', control: { label: 'Neurons', min: 1, max: 10, step: 1, start: 7 }, warm: 5, make: net },
  { id: 'ions', note: { ask: 'Try 12.', when: (v) => v > 11, then: 'It buckled. At what number does it start?' }, mentor: 'Razan Hazim', field: 'Quantum physics', title: 'Ions in a trap', text: 'Razan researched quantum computers built from trapped ions. Held by electric fields, the ions line up by pushing each other away. Add too many and the line buckles.', tap: 'Or tap an ion.', act: 'Disturb the chain', control: { label: 'Ions', min: 2, max: 12, step: 1, start: 7 }, warm: 8, make: ions },
  { id: 'pcr', note: { ask: 'Guess 10 cycles first.', when: (v) => v === 10, then: 'Did you guess that many?' }, mentor: 'Meron Lema', field: 'Genetic analysis', title: 'Copying DNA', text: 'Meron learned PCR, the method labs use to copy a piece of DNA until there is enough to study. Each cycle gives every old strand a new partner.', control: { label: 'Cycles', min: 0, max: 10, step: 1, start: 4 }, warm: 2, make: pcr },
  { id: 'neuron', note: { ask: 'How low can you go before it stops firing?', when: (v) => v < 7, then: 'It stopped. So where is the threshold?' }, mentor: 'Ariana Ambartsumyan', field: 'Neuroscience', title: 'A nerve cell fires', text: 'Ariana studies clinical and developmental neuroscience. This cell follows the Hodgkin and Huxley equations: a little current does nothing, a bit more gives one spike, and more still keeps it firing.', tap: 'Or tap the figure.', act: 'Give it a jolt', control: { label: 'Current', min: 0, max: 20, step: 1, start: 9 }, warm: 5, make: neuron },
  { id: 'water', note: { ask: 'Do 7 layers fix it?', when: (v) => v === 7, then: 'Better, but still leaking. Why?' }, mentor: 'Zarreen Johnson', field: 'Environmental chemistry', title: 'Cleaning water', text: 'Zarreen worked on a material that pulls lead and chromium out of water, and asked whether more surface area helps. More layers here mean more squares, and each square holds one ion for a while. When the squares are full, ions slip through.', control: { label: 'Layers', min: 1, max: 7, step: 1, start: 4 }, warm: 45, make: sponge },
  { id: 'mothers', note: { ask: 'Why this gap? That is a research question.' }, mentor: 'Aneesa Sheikh', field: 'Maternal health', title: 'Maternal deaths by race, 2024', text: 'Aneesa works on the disparities pregnant Black women face in U.S. health care. Each stroke is one maternal death for every 100,000 live births in the United States.', warm: 2, make: strokes, source: { text: 'National Center for Health Statistics, 2024', href: 'https://www.cdc.gov/nchs/data/hestat/hestat113.htm' } },
];
export const figure = (id: string) => figures.find((f) => f.id === id)!;
