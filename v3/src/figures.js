// 150 dots, one for every researcher Project MARS counts, rearranged into figures.
// Dot 0 is always the question. A layout returns {x, y, r} in pixels inside a w × h box;
// drift adds the small movement that belongs to that figure and nothing else.
export const COUNT = 150;
const N = COUNT - 1;
const TAU = Math.PI * 2, GOLDEN = Math.PI * (3 - Math.sqrt(5));
export const noise = n => { let x = Math.imul(Math.round(n * 1000) + 7919, 0x9E3779B1); x = Math.imul(x ^ (x >>> 15), 0x85EBCA6B); x ^= x >>> 13; return (x >>> 0) / 4294967296; };
const { sin, cos, sqrt, min, max, hypot, round, ceil, floor, abs, PI } = Math;
const still = () => [0, 0];

/** Lead in water: an open honeycomb framework with one metal atom caught in a pore. */
const framework = {
  layout(w, h) {
    const tall = h > w * .8, cy = h * (tall ? .5 : .62), cx = w * (tall ? .56 : .66);
    // Shrink the cell until the box holds enough corners, then drop the ones furthest out.
    for (let s = sqrt(w * h / N) * 1.2; ; s *= .985) {
      const dx = sqrt(3) * s, all = [], cols = ceil(w / dx) + 1, rows = ceil(h / s);
      for (let row = -rows; row <= rows; row++) for (let col = -cols; col <= cols; col++) {
        const x = cx + (col + (row & 1 ? .5 : 0)) * dx, y = cy + row * 1.5 * s;
        for (const [a, b] of [[x, y - s], [x + dx / 2, y - s / 2]]) if (a > -dx * .4 && a < w + dx * .4 && b > s * .25 && b < h + s * .1) all.push({ x: a, y: b, r: s * .2, d: hypot((a - w * .5) / w, (b - h * .5) / h * (tall ? 1 : 1.2)) });
      }
      if (all.length >= N) return [{ x: cx, y: cy, r: s * .56 }, ...all.sort((a, b) => a.d - b.d).slice(0, N)];
    }
  },
  drift: (p, i, t) => i ? [0, 0] : [sin(t * .9) * p.r * .22, cos(t * 1.3) * p.r * .16]
};

/** Trapped ions: rows moving in step, and one that has lost the beat. */
const ions = {
  layout(w, h) {
    const rows = w < 700 ? 10 : 5, cols = COUNT / rows, odd = floor(rows / 2) * cols + round(cols * .7), out = [];
    const r = min(w / cols, h / rows) * .34;
    for (let k = 0; k < COUNT; k++) {
      const c = k % cols, row = floor(k / cols);
      out.push({ x: (c + .5) / cols * w, y: h * (.14 + .72 * (row + .5) / rows), r: k === odd ? r * 1.5 : r, c, row, a: h / rows * .42 });
    }
    return [out[odd], ...out.filter((_, k) => k !== odd)];
  },
  drift: (p, i, t) => [0, (i ? sin(p.c * .42 - t * 1.1 + p.row * .5) : sin(p.c * .42 - t * 1.7 + 2.6) * 1.15) * p.a]
};

/** C. elegans: a one-millimetre worm, swimming. */
const worm = {
  layout(w, h) {
    const cols = 30, out = [], tall = h > w, len = tall ? h : w, step = len * .9 / cols;
    for (let k = 0; k < COUNT; k++) {
      const c = floor(k / 5), side = k % 5 - 2, u = (c + .5) / cols;
      const body = max(.16, min(1, 1.12 * sqrt(max(0, sin(PI * (.03 + .95 * u))))) * (1 - .3 * u));
      out.push({ u, side, r: step * .47 * body, gap: step * 1.02 * body, len, tall, amp: min((tall ? w : h) * .24, len * .13), x: 0, y: 0, w, h });
    }
    const at = 15 * 5 + 2;
    return [{ ...out[at], r: out[at].r * 1.9, gap: 0 }, ...out.filter((_, k) => k !== at)];
  },
  drift(p, i, t) {
    const f = TAU * 1.55, ph = p.u * f - t * 1.15, a = p.amp * (.62 + .38 * (1 - p.u));
    const along = p.len * (.05 + .9 * p.u), across = sin(ph) * a, slope = cos(ph) * a * f / (p.len * .9);
    const n = hypot(1, slope), ox = -slope / n * p.side * p.gap, oy = p.side * p.gap / n;
    const x = along + ox, y = across + oy;
    return p.tall ? [p.w / 2 + y, x] : [x, p.h / 2 + y];
  }
};

/** Settle circles of different sizes around a centre without overlaps. */
function pack(items, cx, cy, squash) {
  for (let s = 0; s < 240; s++) {
    const pull = s < 180 ? .02 * (1 - s / 200) : 0;
    for (const p of items) if (!p.fixed) { p.x += (cx - p.x) * pull / squash; p.y += (cy - p.y) * pull * squash; }
    for (let a = 0; a < items.length; a++) for (let b = a + 1; b < items.length; b++) {
      const p = items[a], q = items[b], dx = q.x - p.x, dy = q.y - p.y, d = hypot(dx, dy) || .01, g = (p.r + q.r) * 1.14 + (p.room || 0) - d;
      if (g > 0) { const m = g / d * (p.fixed ? 1 : .5); q.x += dx * m; q.y += dy * m; if (!p.fixed) { p.x -= dx * m; p.y -= dy * m; } }
    }
  }
  return items;
}

/** A bacterial biofilm, packed tight, with something clearing a hole in it. */
const biofilm = {
  layout(w, h) {
    const base = sqrt(w * h / N) * .34, cx = w * .5, cy = h * .5;
    const items = Array.from({ length: COUNT }, (_, i) => {
      const a = i * GOLDEN, d = sqrt(i / N);
      return { x: cx + cos(a) * d * w * .45, y: cy + sin(a) * d * h * .45, r: base * (.55 + noise(i) ** 1.6 * 1.05) };
    });
    items[0] = { x: cx + w * .1, y: cy - h * .06, r: base * 1.5, room: base * 1.5, fixed: true };
    return pack(items, cx, cy, max(.6, min(1.5, sqrt(w / h))));
  },
  drift: (p, i, t) => [sin(t * .6 + i) * p.r * .06, cos(t * .5 + i * 1.7) * p.r * .06]
};

/** Distance to care: crowded close in, thinning out, and one person a long way off. */
const distance = {
  layout(w, h) {
    const tall = h > w, r = sqrt(w * h) * .0115, L = tall ? h : w, S = tall ? w : h, out = [];
    for (let i = 0; i < N; i++) {
      const a = i * GOLDEN, d = r * 2.5 * sqrt(i + .4) * (1 + (i / N) ** 5 * .9);
      out.push([L * .27 + cos(a) * d * 1.12, min(S - r, max(r, S * .5 + sin(a) * d * min(1, S * .48 / (r * 2.5 * sqrt(N) * 1.4))))]);
    }
    const all = [[L * .9, S * .4], ...out];
    return all.map(([a, b], i) => ({ x: tall ? b : a, y: tall ? a : b, r: i ? r : r * 1.6 }));
  },
  drift: still
};

/** Radiotherapy: beams from several angles that only meet at the tumour. */
const beams = {
  layout(w, h) {
    const cx = w * .5, cy = h * .5, m = min(w, h), out = [{ x: cx, y: cy, r: m * .085 }];
    for (let i = 0; i < N; i++) {
      const lines = 9, l = i % lines, k = floor(i / lines), a = (l + .5) / lines * TAU + .1, edge = min(w * .5 / abs(cos(a)), h * .5 / abs(sin(a)), m * .8), d = m * .15 + (edge - m * .16) * (k / 16.6) ** 1.1;
      out.push({ x: cx + cos(a) * d, y: cy + sin(a) * d, r: min(m * (.0085 + .0009 * k), edge * .021), k, l });
    }
    return out;
  },
  drift: still,
  pulse: (p, i, t) => i ? 1 + .4 * max(0, sin(p.k * .55 + t * 2.2)) : 1
};

/** A gel: samples in lanes, separated into bands. */
const gel = {
  layout(w, h) {
    const lanes = 6, r = min(w / (lanes * 7.4), h / 30), out = [], bands = [[1, 4, 7, 11, 14], [2, 6, 10, 13, 16], [1, 5, 7, 12, 15], [3, 6, 9, 11, 16], [2, 4, 8, 13, 15], [1, 6, 10, 12, 16]];
    bands.forEach((b, l) => b.forEach(y => { for (let k = 0; k < 5; k++) out.push({ x: w * (l + .5) / lanes + (k - 2) * r * 2.05, y: h * (y + .2) / 17.4, r }); }));
    const at = 3 * 25 + 2 * 5 + 2; out[at] = { ...out[at], r: r * 1.75 };
    return [out[at], ...out.filter((_, k) => k !== at)];
  },
  drift: still
};

/** Spikes: seven neurons firing over time, and the moment they agree. */
const spikes = {
  layout(w, h) {
    const rows = 7, r = min(w / 60, h / 26), out = [];
    for (let i = 0; i < N; i++) {
      const row = i % rows, slot = floor(i / rows);
      const together = slot < 8, x = together ? .13 + slot % 4 * .235 + (slot > 3 ? .034 : 0) + (noise(row + 1) - .5) * .02 : .02 + (slot - 8 + noise(i) * .55) / 14;
      out.push({ x: w * (.02 + .96 * x), y: h * (row + .5) / rows, r: together ? r : r * .5 });
    }
    return [{ x: w * (.02 + .96 * .617), y: h * 3.5 / rows, r: r * 2.1 }, ...out];
  },
  drift: still
};

/** Two brains compared: the same parts, a different number of them. */
const brains = {
  layout(w, h) {
    const few = 45, ax = w * .19, ay = h * .2, bx = w * .65, by = h * .6, r = min(w * .019, h * .021, hypot(bx - ax, by - ay) / 45), out = [];
    for (let i = 0; i < N; i++) {
      const small = i < few, k = small ? i : i - few, a = k * GOLDEN, d = r * 2.35 * sqrt(k + .5);
      out.push({ x: (small ? ax : bx) + cos(a) * d, y: (small ? ay : by) + sin(a) * d, r });
    }
    // The question sits among the cells of the larger one.
    const at = few + 21, last = (N - few) * GOLDEN, d = r * 2.35 * sqrt(N - few + .5), red = { ...out[at], r: r * 1.9 };
    out[at] = { x: bx + cos(last) * d, y: by + sin(last) * d, r };
    return [red, ...out];
  },
  drift: still
};

/** A first scatter plot. */
const scatter = {
  layout(w, h) {
    const r = min(w, h) * .017, out = [{ x: w * .76, y: h * .74, r: r * 2.3 }];
    for (let i = 0; i < N; i++) {
      const u = noise(i * 1.7), v = (noise(i * 2.9) + noise(i * 4.1) + noise(i * 5.3)) / 3 - .5;
      out.push({ x: w * (.04 + .92 * u), y: h * (.88 - .74 * u + v * .62), r });
    }
    return out;
  },
  drift: still
};

/** Results, stacked into a histogram. */
const bars = {
  layout(w, h) {
    const wide = w > h * 1.6, cols = wide ? [1, 1, 2, 2, 3, 4, 5, 7, 8, 9, 10, 11, 11, 11, 10, 9, 8, 7, 7, 6, 4, 4, 3, 2, 2, 1, 1, 0, 0, 0] : [3, 6, 10, 15, 20, 24, 23, 18, 13, 9, 5, 3, 0, 0];
    const gap = min(w / cols.length, h / (Math.max(...cols) + .5)), step = min(w / cols.length, gap * 1.9), x0 = (w - step * cols.length) / 2, out = [];
    cols.forEach((n, c) => { for (let k = 0; k < n; k++) out.push({ x: x0 + (c + .5) * step, y: h - (k + .5) * gap, r: gap * .4 }); });
    return [{ x: x0 + (cols.length - .5) * step, y: h - gap * .7, r: gap * .7 }, ...out.slice(0, N)];
  },
  drift: still
};

/** A page of writing that ends in a full stop. */
const page = {
  layout(w, h) {
    const lines = [9, 0, 17, 17, 16, 17, 15, 0, 17, 16, 17, 8], gap = min(w / 17.5, h / 13), out = [], x0 = (w - gap * 17) / 2, y0 = (h - gap * 12) / 2;
    lines.forEach((n, l) => { for (let k = 0; k < n; k++) out.push({ x: x0 + (k + .5) * gap, y: y0 + (l + .5) * gap, r: gap * (l ? .27 : .4) }); });
    return [{ x: x0 + 8.75 * gap, y: y0 + 11.5 * gap, r: gap * .46 }, ...out.slice(0, N)];
  },
  drift: still
};

/** A question mark. The question is its point. */
const ask = {
  layout(w, h) {
    const k = min(h / 4.3, w / 2.6), cx = w / 2, cy = h / 2 + k * .04, turn = PI * 1.22, start = -PI * 1.06, end = start + turn, out = [];
    const p0 = [cos(end), sin(end) - .9], c1 = [p0[0] - sin(end) * .4, p0[1] + cos(end) * .4], c2 = [0, .3], p3 = [0, .75];
    // The middle of the stroke, sampled finely and then walked in equal steps.
    const line = [];
    for (let i = 0; i <= 300; i++) { const a = start + turn * i / 300; line.push([cos(a), sin(a) - .9]); }
    for (let i = 1; i <= 100; i++) { const t = i / 100, u = 1 - t; line.push([0, 1].map(n => u ** 3 * p0[n] + 3 * u * u * t * c1[n] + 3 * u * t * t * c2[n] + t ** 3 * p3[n])); }
    for (let i = 1; i <= 40; i++) line.push([0, .75 + i * .0125]);
    const far = [0]; for (let i = 1; i < line.length; i++) far.push(far[i - 1] + hypot(line[i][0] - line[i - 1][0], line[i][1] - line[i - 1][1]));
    const steps = 36, gap = far[far.length - 1] / steps;
    for (let c = 0, j = 1; c <= steps; c++) {
      while (j < line.length - 1 && far[j] < c * gap) j++;
      const [x, y] = line[j], tx = line[j][0] - line[j - 1][0], ty = line[j][1] - line[j - 1][1], n = hypot(tx, ty);
      for (let s = 0; s < 4; s++) { const o = (s - 1.5) * gap; out.push({ x: cx + (x - ty / n * o) * k, y: cy + (y + tx / n * o) * k, r: gap * .4 * k }); }
    }
    out.push({ x: cx, y: cy + 1.83 * k, r: gap * .4 * k }); // The last one sits behind the point.
    return [{ x: cx, y: cy + 1.8 * k, r: k * .27 }, ...out];
  },
  drift: (p, i, t) => i ? [0, 0] : [0, -abs(sin(t * 1.4)) * p.r * .12]
};

/** Everything gathers round the question. */
const gather = {
  layout(w, h) {
    const R = min(w, h) * .5, out = [{ x: w / 2, y: h / 2, r: R * .72 }];
    for (let i = 0; i < N; i++) {
      const ring = i < 65 ? 0 : 1, n = ring ? 84 : 65, k = ring ? i - 65 : i, a = k / n * TAU, d = R * (ring ? .97 : .83);
      out.push({ x: w / 2 + cos(a) * d, y: h / 2 + sin(a) * d, r: R * (ring ? .026 : .022), a, d, ring });
    }
    return out;
  },
  drift(p, i, t) { if (!i) return [0, 0]; const a = p.a + t * (p.ring ? .05 : -.05); return [(cos(a) - cos(p.a)) * p.d, (sin(a) - sin(p.a)) * p.d]; }
};

export const figures = { framework, ions, worm, biofilm, distance, beams, gel, spikes, brains, scatter, bars, page, ask, gather };
