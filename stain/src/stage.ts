import wallsUrl from './assets/walls.webp';
import idsUrl from './assets/ids.webp';
import { packed } from './assets/cells';
import type { Stain } from './palettes';

/**
 * The specimen: a real micrograph (walls.webp) plus a map of which cell each pixel belongs to (ids.webp).
 * Every cell gets its own color, worked out here and handed to the shader as a small texture.
 * The micrograph shows one quarter of the stem, so it is always placed with the stem's center off screen.
 */
export type Look = 'full' | 'rim' | 'fall' | 'outline' | 'rings' | 'count';
export interface Shot { cx: number; cy: number; r: number; dir: number; look: Look; sweep?: boolean }
interface View { cx: number; cy: number; r: number; dir: number }
/** One placing of the specimen on the page, seen between two heights of the screen. */
export interface Layer { view: View; looks: { look: Look; weight: number; sweep: number }[]; top: number; bottom: number }

const SIDE = 64;
const TEX = 2048;
const RIM = 2000 / TEX;

const hex = (s: string) => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16));
const clamp = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const smooth = (v: number) => { const t = clamp(v); return t * t * (3 - 2 * t); };
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** How many cells each About figure stains, and where: along the arc (0 to 1) and out from the center (1 is the rim). */
const tallies = [{ many: 150, angle: 0.5, reach: 0.8 }, { many: 32, angle: 0.33, reach: 0.83 }, { many: 40, angle: 0.67, reach: 0.83 }];
const tallyTotal = tallies.reduce((sum, t) => sum + t.many, 0);
const group = (mark: number) => (mark < tallies[0].many ? 0 : mark < tallies[0].many + tallies[1].many ? 1 : 2);

const vertex = `#version 300 es
in vec2 p; void main(){ gl_Position = vec4(p, 0., 1.); }`;
const fragment = `#version 300 es
precision highp float; precision highp int;
uniform sampler2D walls, ids, cells; uniform vec2 center, rot; uniform float radius, height; uniform vec3 ink;
out vec4 o;
vec4 cell(ivec2 t){ ivec3 v = ivec3(texelFetch(ids, clamp(t, ivec2(0), ivec2(1023)), 0).rgb * 255. + .5); int id = v.r + v.g * 256; return texelFetch(cells, ivec2(id % 64, id / 64), 0); }
void main(){
  vec2 d = vec2(gl_FragCoord.x, height - gl_FragCoord.y) - center;
  vec2 q = abs(vec2(d.x * rot.x + d.y * rot.y, d.y * rot.x - d.x * rot.y)) / radius * ${RIM.toFixed(6)};
  float w = texture(walls, q).r;
  if (max(q.x, q.y) > .998) { o = vec4(0.); return; }
  vec2 g = q * 1024. - .5; ivec2 b = ivec2(floor(g)); vec2 f = fract(g);
  vec4 c = mix(mix(cell(b), cell(b + ivec2(1, 0)), f.x), mix(cell(b + ivec2(0, 1)), cell(b + ivec2(1)), f.x), f.y);
  o = vec4(mix(c.rgb, ink, smoothstep(.2, .85, w)) * c.a, c.a);
}`;

export class Stage {
  private gl: WebGL2RenderingContext;
  private u: Record<string, WebGLUniformLocation | null> = {};
  private n = 0;
  private x!: Float32Array; private y!: Float32Array; private sheath!: Float32Array; private order!: Float32Array;
  private rim!: Float32Array; private size!: Float32Array; private alpha!: Float32Array; private rnd!: Float32Array;
  private mark!: Int16Array; private hit!: Float64Array; private kept!: Uint8Array; private delay!: Float32Array; private delayMax = 0;
  private colors = new Uint8Array(SIDE * SIDE * 4);
  private from: Float32Array[] = []; private to: Float32Array[] = [];
  private tally = [[0, 0, 0], [0, 0, 0], [0, 0, 0]];
  private inkFrom = [0, 0, 0]; private inkTo = [0, 0, 0];
  private dyeAt = -1e9; private dyeTime = 1; private lastHit = -1e9;
  private w = 1; private h = 1; private dpr = 1;
  private raf = 0; private ready = false; private origin = { x: 0, y: 0 };
  /** 0 to 1: how far the first stain has soaked in. */
  soaked = 0;
  layers: Layer[] = [];

  constructor(readonly canvas: HTMLCanvasElement, private still: boolean) {
    const gl = canvas.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: 'low-power' });
    if (!gl) throw new Error('no webgl2');
    this.gl = gl;
    this.unpack();
    this.count();
    this.setup();
    canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); this.ready = false; });
    canvas.addEventListener('webglcontextrestored', () => { this.setup(); void this.load(); });
  }

  private unpack() {
    const raw = Uint8Array.from(atob(packed), c => c.charCodeAt(0));
    const n = (this.n = raw.length / 8);
    const f = () => new Float32Array(n);
    this.x = f(); this.y = f(); this.sheath = f(); this.order = f(); this.rim = f(); this.size = f(); this.alpha = f(); this.rnd = f(); this.delay = f();
    this.hit = new Float64Array(n).fill(-1e9); this.kept = new Uint8Array(n);
    let seed = 7;
    const random = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    for (let i = 0; i < n; i++) {
      const o = i * 8;
      this.x[i] = (raw[o] * 256 + raw[o + 1]) / 32 / TEX; this.y[i] = (raw[o + 2] * 256 + raw[o + 3]) / 32 / TEX;
      this.sheath[i] = raw[o + 4] / 255; this.order[i] = raw[o + 5] / 255; this.rim[i] = raw[o + 6] / 160; this.size[i] = raw[o + 7] / 2;
      this.rnd[i] = random();
      // Past the rim the outer tissue thins out into loose cells.
      const past = (this.rim[i] - 1.012) / 0.085;
      this.alpha[i] = past <= 0 || (random() > 0.25 + past * 0.9 && this.size[i] > 24) ? 1 : 0;
      // Cells cut by the edge of the photograph would show a flat side.
      if (Math.max(this.x[i], this.y[i]) * TEX + this.size[i] * 0.72 > TEX - 14) this.alpha[i] = 0;
    }
    this.alpha[0] = 0;
  }

  /** For the About page: exactly as many cells as the figures it gives, in three patches. */
  private count() {
    this.mark = new Int16Array(this.n).fill(-1);
    let total = 0;
    tallies.forEach(({ many, angle, reach }) => {
      const a = angle * Math.PI / 2, cx = Math.cos(a) * reach * RIM, cy = Math.sin(a) * reach * RIM;
      const near = [...this.x.keys()]
        .filter(i => this.alpha[i] && this.mark[i] < 0 && this.size[i] > 24 && this.rim[i] < 1)
        .map(i => [Math.hypot(this.x[i] - cx, this.y[i] - cy), i]).sort((p, q) => p[0] - q[0]).slice(0, many);
      near.forEach(([, i], k) => { this.mark[i] = total + k; });
      total += many;
    });
  }

  private setup() {
    const gl = this.gl;
    const program = gl.createProgram()!;
    for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, source); gl.compileShader(shader); gl.attachShader(program, shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program) ?? 'link');
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const p = gl.getAttribLocation(program, 'p');
    gl.enableVertexAttribArray(p); gl.vertexAttribPointer(p, 2, gl.FLOAT, false, 0, 0);
    for (const name of ['walls', 'ids', 'cells', 'center', 'rot', 'radius', 'height', 'ink']) this.u[name] = gl.getUniformLocation(program, name);
    gl.uniform1i(this.u.walls, 0); gl.uniform1i(this.u.ids, 1); gl.uniform1i(this.u.cells, 2);
    gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE);
    gl.activeTexture(gl.TEXTURE2);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    this.filter(gl.NEAREST, gl.NEAREST);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, SIDE, SIDE, 0, gl.RGBA, gl.UNSIGNED_BYTE, this.colors);
  }

  private filter(min: number, mag: number) {
    const gl = this.gl;
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, min); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, mag);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  }

  async load() {
    const gl = this.gl;
    const get = async (url: string) => { const i = new Image(); i.src = url; await i.decode(); return i; };
    const [walls, ids] = await Promise.all([get(wallsUrl), get(idsUrl)]);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, gl.RED, gl.UNSIGNED_BYTE, walls);
    gl.generateMipmap(gl.TEXTURE_2D); this.filter(gl.LINEAR_MIPMAP_LINEAR, gl.LINEAR);
    gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, ids); this.filter(gl.NEAREST, gl.NEAREST);
    this.ready = true;
    this.touch();
  }

  resize() {
    const box = this.canvas.getBoundingClientRect();
    this.w = box.width; this.h = box.height; this.dpr = Math.min(devicePixelRatio || 1, 2);
    this.canvas.width = Math.round(this.w * this.dpr); this.canvas.height = Math.round(this.h * this.dpr);
    this.touch();
  }
  get width() { return this.w; }
  get height() { return this.h; }

  /** Colors every cell takes when fully stained, and when still unstained. */
  private paint(s: Stain): Float32Array[] {
    const stained = new Float32Array(this.n * 3), plain = new Float32Array(this.n * 3), drop = new Float32Array(this.n * 3);
    const paper = hex(s.paper), sheath = hex(s.sheath), pith = s.pith.map(hex), core = hex(s.core), accent = hex(s.accent), dropped = hex(s.drop);
    for (let i = 0; i < this.n; i++) {
      const r = this.rnd[i];
      let c = pith[(r * 4) | 0];
      if (r * 40 % 1 < 0.035 && this.size[i] > 34) c = accent;
      if (this.size[i] < 18 && this.rim[i] < 0.9) c = core;
      if (this.rim[i] > 1.012) c = pith[2];
      const k = this.sheath[i];
      for (let j = 0; j < 3; j++) {
        stained[i * 3 + j] = lerp(c[j], sheath[j], k);
        plain[i * 3 + j] = lerp(paper[j], 255, 0.55) + (pith[2][j] - paper[j]) * 0.18;
        drop[i * 3 + j] = lerp(dropped[j], sheath[j], k);
      }
    }
    return [stained, plain, drop];
  }

  /** Restain the specimen. The new color travels outward from a point on the screen. */
  dye(s: Stain, instant = false, at?: { x: number; y: number }) {
    const now = performance.now();
    const next = this.paint(s);
    this.from = this.to.length ? this.to : next; this.to = next;
    this.tally = [s.sheath, '#4456bd', '#b5620c'].map(hex);
    this.inkFrom = this.inkTo.some(Boolean) ? this.inkTo : hex(s.ink); this.inkTo = hex(s.ink);
    this.origin = at ?? { x: this.w, y: this.h };
    const o = this.toCell(this.origin.x, this.origin.y);
    this.delayMax = 0;
    for (let i = 0; i < this.n; i++) {
      this.delay[i] = Math.hypot(this.x[i] - o.x, this.y[i] - o.y) * 750 + this.rnd[i] * 260;
      if (this.alpha[i] && this.delay[i] > this.delayMax) this.delayMax = this.delay[i];
    }
    this.dyeTime = this.delayMax + 420;
    this.dyeAt = instant || this.still ? -1e9 : now;
    this.touch();
  }

  private under(py: number) { return this.layers.find(l => py >= l.top && py < l.bottom)?.view ?? this.layers[0]?.view ?? { cx: 0, cy: 0, r: 1, dir: 0 }; }

  private toCell(px: number, py: number) {
    const v = this.under(py), a = ((v.dir - 45) * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a), dx = px - v.cx, dy = py - v.cy;
    return { x: (Math.abs(dx * c + dy * s) / v.r) * RIM, y: (Math.abs(dy * c - dx * s) / v.r) * RIM };
  }

  /** A drop of stain under the pointer. */
  drop(px: number, py: number, reach = 46) {
    if (!this.ready) return;
    const p = this.toCell(px, py), k = this.under(py).r / RIM, now = performance.now();
    let any = false;
    for (let i = 0; i < this.n; i++) {
      const d = Math.hypot(this.x[i] - p.x, this.y[i] - p.y) * k;
      if (d > reach * (0.55 + this.rnd[i] * 0.75) || !this.alpha[i]) continue;
      const since = now - this.hit[i];
      this.hit[i] = since < 5200 && since > 0 ? Math.max(this.hit[i], now - 420) : since <= 0 ? this.hit[i] : now + d * 5;
      this.kept[i] = 1; any = true;
    }
    if (any) { this.lastHit = now; this.touch(); }
  }

  touch() { if (!this.raf) this.raf = requestAnimationFrame(this.frame); }

  private frame = () => {
    this.raf = 0;
    if (!this.ready || !this.to.length) return;
    const now = performance.now(), dyeing = now - this.dyeAt < this.dyeTime, dropping = now - this.lastHit < 6200;
    const gl = this.gl, d = this.dpr, H = this.canvas.height, t = dyeing ? smooth((now - this.dyeAt) / this.dyeTime) : 1;
    gl.viewport(0, 0, this.canvas.width, this.canvas.height);
    gl.disable(gl.SCISSOR_TEST);
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.enable(gl.SCISSOR_TEST);
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.activeTexture(gl.TEXTURE2);
    gl.uniform1f(this.u.height, H);
    gl.uniform3f(this.u.ink, ...(this.inkTo.map((c, i) => lerp(this.inkFrom[i], c, t) / 255) as [number, number, number]));
    for (const { view: v, looks, top, bottom } of this.layers) {
      const y0 = Math.round(clamp(top / this.h) * H), y1 = Math.round(clamp(bottom / this.h) * H), a = ((v.dir - 45) * Math.PI) / 180;
      if (y1 <= y0) continue;
      this.mixCells(now, dyeing, looks);
      gl.scissor(0, H - y1, this.canvas.width, y1 - y0);
      gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, SIDE, SIDE, gl.RGBA, gl.UNSIGNED_BYTE, this.colors);
      gl.uniform2f(this.u.center, v.cx * d, v.cy * d); gl.uniform2f(this.u.rot, Math.cos(a), Math.sin(a));
      gl.uniform1f(this.u.radius, v.r * d);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
    if (dyeing || dropping) this.touch();
  };

  /** How much stain a cell holds in one look of the specimen. */
  private held(i: number, look: Look, sweep: number) {
    const s = this.sheath[i];
    if (look === 'outline') return 0;
    if (look === 'count') return this.mark[i] < 0 ? 0 : clamp(sweep * (tallyTotal + 1) - this.mark[i]);
    if (look === 'rings') return s > 0.25 || this.size[i] < 18 && this.rim[i] < 0.9 ? 1 : 0;
    if (look === 'rim' || look === 'fall') {
      const along = Math.atan2(this.y[i], this.x[i]) / (Math.PI / 2), angle = look === 'fall' ? 1 - along : along;
      const reach = lerp(0.02, 1.02, sweep) - this.rnd[i] * 0.035;
      return smooth((reach - angle) / 0.03);
    }
    return 1;
  }

  private mixCells(now: number, dyeing: boolean, looks: Layer['looks']) {
    const counting = looks.some(l => l.look === 'count');
    const [stainedA, plainA, dropA] = this.from, [stainedB, plainB, dropB] = this.to, out = this.colors;
    for (let i = 0; i < this.n; i++) {
      const o = i * 4;
      if (!this.alpha[i]) { out[o + 3] = 0; continue; }
      let held = 0;
      for (const l of looks) if (l.weight > 0.001) held += l.weight * this.held(i, l.look, l.sweep);
      const since = now - this.hit[i];
      // A cell that has been touched keeps its stain.
      held *= Math.max(smooth((this.soaked * 1.25 - this.order[i]) / 0.2), this.kept[i] ? smooth(since / 260) : 0);
      const t = dyeing ? smooth((now - this.dyeAt - this.delay[i]) / 420) : 1;
      const wet = since > 0 && since < 5600 ? smooth(since / 260) * (1 - smooth((since - 2600) / 2900)) : 0;
      for (let j = 0; j < 3; j++) {
        const k = i * 3 + j;
        const stained = counting && this.mark[i] >= 0 ? this.tally[group(this.mark[i])][j] : lerp(stainedA[k], stainedB[k], t), plain = lerp(plainA[k], plainB[k], t), drop = lerp(dropA[k], dropB[k], t);
        out[o + j] = lerp(lerp(plain, stained, held), drop, wet);
      }
      out[o + 3] = 255;
    }
  }

  destroy() { cancelAnimationFrame(this.raf); this.raf = -1; this.ready = false; }
}

export const mixView = (a: View, b: View, t: number): View => ({ cx: lerp(a.cx, b.cx, t), cy: lerp(a.cy, b.cy, t), r: lerp(a.r, b.r, t), dir: lerp(a.dir, b.dir, t) });
export { clamp, lerp, smooth };
