import * as THREE from 'three';
import { gsap } from 'gsap';
import { STICKER, layOnGlobe, makeHalf, makeKit, makeLight, makeOrange, makePeel, makeSegmentGeometry, makeSticker } from './fruit';

/**
 * One canvas for the whole page. It never decides where things go: every fruit sits on a `[data-spot]` box
 * that the stylesheet lays out, so moving the box moves the fruit. The scroll only writes to `S`.
 */

export const COUNT = 9;
const TAU = Math.PI * 2;
const VIEW = 0.3 * Math.PI;          // where the cut faces while peeling: front, a little to the right
const STICK = { az: 0.2 * Math.PI, polar: 1.257 };
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const smooth = (x: number) => { const t = clamp(x); return t * t * (3 - 2 * t); };

/** The stylesheet stacks the scenes under this same condition. */
export const narrow = () => !short() && matchMedia('(max-width: 800px), (max-width: 1100px) and (orientation: portrait)').matches;

/** A phone on its side: the programs' line sits higher, to leave room for the words under it. */
const short = () => matchMedia('(max-height: 560px) and (min-width: 560px) and (orientation: landscape)').matches;

export type Label = { bg: string; fg: string; big: string; small?: string; foot?: string };

export function printSticker(canvas: HTMLCanvasElement, l: Label) {
  const c = canvas.getContext('2d')!, W = canvas.width, H = canvas.height;
  c.clearRect(0, 0, W, H);
  c.fillStyle = l.bg; c.beginPath(); c.ellipse(W / 2, H / 2, W / 2 - 6, H / 2 - 6, 0, 0, TAU); c.fill();
  c.strokeStyle = l.fg; c.lineWidth = 7; c.beginPath(); c.ellipse(W / 2, H / 2, W / 2 - 38, H / 2 - 38, 0, 0, TAU); c.stroke();
  c.fillStyle = l.fg; c.textAlign = 'center'; c.textBaseline = 'middle';
  const font = (s: number, w = 700) => { c.font = `${w} ${s}px "Familjen Grotesk", sans-serif`; };
  if (l.small) {
    font(92, 600); c.fillText(l.small, W / 2, 178);
    font(262); c.letterSpacing = '-8px'; c.fillText(l.big, W / 2 - 4, H / 2 + 20); c.letterSpacing = '0px';
    font(74, 600); c.fillText(l.foot ?? '', W / 2, H - 172);
    return;
  }
  // A question: the largest size at which it fits inside the oval.
  for (let s = 150; s >= 50; s -= 4) {
    font(s, 650);
    const words = l.big.split(/\s+/), lines: string[] = []; let line = '', ok = true;
    const room = (y: number) => 2 * (W / 2 - 92) * Math.sqrt(Math.max(0, 1 - ((Math.abs(y) + s * 0.42) / (H / 2 - 70)) ** 2));
    for (const w of words) { const next = line ? `${line} ${w}` : w; if (line && c.measureText(next).width > W * 0.72) { lines.push(line); line = w; } else line = next; }
    lines.push(line);
    const top = -((lines.length - 1) / 2) * s * 1.02;
    lines.forEach((t, i) => { if (c.measureText(t).width > room(top + i * s * 1.02)) ok = false; });
    if (ok || s <= 52) { lines.forEach((t, i) => c.fillText(t, W / 2, H / 2 + top + i * s * 1.02)); return; }
  }
}

function shadowTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 256;
  const x = c.getContext('2d')!, g = x.createRadialGradient(128, 128, 0, 128, 128, 128);
  g.addColorStop(0, 'rgba(120,28,40,.62)'); g.addColorStop(0.35, 'rgba(130,32,48,.36)'); g.addColorStop(0.7, 'rgba(140,40,60,.09)'); g.addColorStop(1, 'rgba(140,40,60,0)');
  x.fillStyle = g; x.fillRect(0, 0, 256, 256);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

type Hooks = {
  names?: (points: { x: number; y: number; side: number }[], shown: number) => void;
  anchor?: (x: number, y: number) => void;
};

export type Stage = ReturnType<typeof createStage>;

export function createStage(canvas: HTMLCanvasElement, base: string, reduced: boolean, onReady: () => void) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.autoClear = false;
  renderer.toneMappingExposure = 1.06;
  const scene = new THREE.Scene();
  scene.environment = makeLight(renderer);
  const FOV = 24, TALL = 10;
  const camera = new THREE.PerspectiveCamera(FOV, 1, 1, 60);
  camera.position.z = TALL / 2 / Math.tan((FOV / 2) * Math.PI / 180);

  const S = { roll: reduced ? 1 : 0, how: 0, peel: 0, fall: 0, gather: 0, open: 0, depth: 0, dive: 0, enter: 0, end: 0, drag: 0, endDrag: 0, look: 0, pick: 0 };
  const hooks: Hooks = {};
  let ready = false;
  const kit = makeKit(base, () => { ready = true; last = ''; onReady(); });

  /* The first orange: whole, then peeled, then in segments. */
  const A = new THREE.Group(), A2 = new THREE.Group();
  A2.rotation.order = 'XYZ'; A.add(A2); scene.add(A);
  const whole = makeOrange(kit);
  const peel = makePeel(kit), skin = new THREE.Group();
  const brand = makeSticker(), stem = whole.top;
  skin.add(peel.mesh, brand.mesh, stem);
  const inside = new THREE.Group(), wedges: THREE.Mesh[] = [], pulled = new Float32Array(COUNT);
  for (let i = 0; i < COUNT; i++) {
    const m = new THREE.Mesh(makeSegmentGeometry(COUNT, i), kit.flesh);
    m.rotation.order = 'YXZ'; m.rotation.y = Math.PI / 2 - (i / COUNT) * TAU; wedges.push(m); inside.add(m);
  }
  A2.add(whole.ball, skin, inside);

  const lay = brand.mesh.geometry.attributes.position as THREE.BufferAttribute;
  const flat = Float32Array.from(lay.array as Float32Array);
  let peeled = -1;
  const setPeel = (p: number) => {
    if (p === peeled) return; peeled = p;
    peel.set(p);
    for (let i = 0; i < lay.count; i++) {
      const az = STICK.az - flat[i * 3] * STICKER.w / Math.sin(STICK.polar), pol = STICK.polar - flat[i * 3 + 1] * STICKER.h;
      const [t, v] = peel.locate(az, pol); peel.place(t, v);
      lay.setXYZ(i, peel.P.x + peel.N.x * 0.006, peel.P.y + peel.N.y * 0.006, peel.P.z + peel.N.z * 0.006);
    }
    lay.needsUpdate = true; brand.mesh.geometry.computeVertexNormals();
    peel.place(0.1, 0.5);
    stem.position.copy(peel.P).addScaledVector(peel.N, -0.012);
    stem.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), peel.N);
  };

  /* The cut orange. */
  const B = new THREE.Group(), B2 = makeHalf(kit); B.add(B2); scene.add(B);

  /* The orange at the end, with the visitor's question on it. */
  const C = new THREE.Group(), C2 = new THREE.Group(), last1 = makeOrange(kit), ask = makeSticker();
  layOnGlobe(ask); last1.ball.rotation.y = 2.4; C2.add(last1.group, ask.mesh); C.add(C2); scene.add(C);

  const shade = shadowTexture();
  const makeShadow = () => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: shade, transparent: true, depthWrite: false, toneMapped: false }));
    m.renderOrder = -1; scene.add(m); return m;
  };
  const shA = makeShadow(), shC = makeShadow();

  let W = 1, H = 1, last = '';
  const spots = new Map<string, HTMLElement>();
  const spot = (name: string) => {
    let el = spots.get(name);
    if (!el) { el = document.querySelector<HTMLElement>(`[data-spot="${name}"]`)!; spots.set(name, el); }
    const r = el.getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top + r.height / 2, r: Math.min(r.width, r.height) / 2, top: r.top, left: r.left, w: r.width, h: r.height };
  };
  const wx = (x: number) => (x - W / 2) * TALL / H, wy = (y: number) => (H / 2 - y) * TALL / H, wr = (r: number) => r * TALL / H;

  const resize = () => {
    W = document.documentElement.clientWidth; H = canvas.clientHeight || innerHeight;
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, W < 700 ? 2 : 1.75));
    renderer.setSize(W, H, false);
    camera.aspect = W / H; camera.updateProjectionMatrix(); last = '';
  };

  const v3 = new THREE.Vector3(), back = new THREE.Quaternion();
  const frame = (_t: number, ms = 16) => {
    if (!ready || document.hidden) return;
    const h = spot('hero'), w = spot('how'), m = spot('mentors'), p = spot('programs'), e = spot('end'), q = spot('curl');
    let settling = false;
    const ease = reduced ? 1 : 1 - Math.exp(-ms / 110);
    for (let i = 0; i < COUNT; i++) {
      const goal = i === S.pick ? smooth((S.open - 0.6) / 0.4) : 0, d = goal - pulled[i];
      if (Math.abs(d) > 0.001) { pulled[i] += d * ease; settling = true; } else pulled[i] = goal;
    }
    const key = [h.y, w.y, m.y, p.top, e.y, q.y, W, H, ...Object.values(S).filter(n => typeof n === 'number')].map(n => n.toFixed(4)).join();
    if (key === last && !settling) return;
    last = key;

    /* first orange */
    const inA = S.gather < 1 || m.y + m.h > -200;
    A.visible = inA;
    if (inA) {
      const g = smooth(S.gather);
      let x = mix(h.x, w.x, S.how), y = mix(h.y, w.y, S.how), r = mix(h.r, w.r, S.how);
      // Before it is peeled the fruit stands larger, level with the steps.
      const before = (1 - smooth(S.peel * 2.2)) * S.how * (narrow() ? 0.5 : 1);
      y += w.r * 0.75 * before; r *= 1 + 0.38 * before;
      x = mix(x, m.x, g); y = mix(y, m.y, S.gather); r = mix(r, m.r / 1.75, g);
      const away = (1 - S.roll) * (h.x + h.r * 1.3);
      A.position.set(wx(x - away), wy(y), 0);
      A.scale.setScalar(wr(r));
      A.rotation.z = away / Math.max(1, r) + mix(-0.13, -0.06, S.how) * (1 - g);
      A2.rotation.x = mix(mix(0.26, 0.4, S.how), Math.PI / 2 * 0.93, g);
      A2.rotation.y = mix(S.peel * peel.spin - VIEW, peel.spin, g) + (S.drag + S.look) * (1 - S.how) + (reduced ? 0 : TAU * smooth(S.how * 1.1));
      const cut = S.peel > 0.002;
      whole.ball.visible = !cut; peel.mesh.visible = cut && S.fall < 1; inside.visible = cut;
      setPeel(cut ? S.peel : 0);
      skin.visible = S.fall < 1;
      // The empty peel drops down and to the left, away from the words that are arriving.
      skin.position.set(-4.4 * S.fall, -8 * S.fall * S.fall, -1.5 * S.fall).applyQuaternion(back.copy(A2.quaternion).invert());
      skin.rotation.y = -S.fall * 1.6;
      for (let i = 0; i < COUNT; i++) {
        const a = wedges[i].rotation.y, out = S.open * 0.46 + pulled[i] * 0.2;
        wedges[i].rotation.z = -0.62 * S.open; // each piece leans back, like a flower opening
        wedges[i].position.set(Math.cos(a) * out, pulled[i] * 0.25 - 0.3 * S.open, -Math.sin(a) * out);
        wedges[i].morphTargetInfluences![0] = smooth(S.open * 1.6) * 0.65;
        wedges[i].scale.setScalar(1 + pulled[i] * 0.12);
      }
      const lift = 1 - S.how * 2.2;
      shA.visible = lift > 0;
      shA.position.set(wx(x - away), wy(y + r * 0.985), -wr(r) * 0.2); shA.scale.set(wr(r) * 2.5, wr(r) * 0.5, 1);
      (shA.material as THREE.MeshBasicMaterial).opacity = clamp(lift);
      if (hooks.names) {
        A.updateMatrixWorld(true);
        hooks.names(wedges.map((wd, i) => {
          const a = wd.rotation.y;
          v3.set(Math.cos(a) * (1.74 + pulled[i] * 0.14), 0, -Math.sin(a) * (1.74 + pulled[i] * 0.14)); A2.localToWorld(v3); v3.project(camera);
          return { x: (v3.x + 1) / 2 * W - m.left, y: (1 - v3.y) / 2 * H - m.top, side: Math.cos(a) };
        }), smooth((S.open - 0.5) / 0.4));
      }
    } else {
      shA.visible = false;
      // Further down, the peel lies beside the questions and turns as it goes by.
      A.visible = q.y - q.r * 2 < H && q.y + q.r * 5 > 0;
      if (A.visible) {
        whole.ball.visible = inside.visible = false; peel.mesh.visible = skin.visible = true;
        setPeel(1); skin.position.set(0, 0, 0); skin.rotation.y = 0;
        A.position.set(wx(q.x), wy(q.y), 0); A.scale.setScalar(wr(q.r)); A.rotation.z = -0.1;
        A2.rotation.set(0.42, peel.spin - VIEW + (reduced ? 0 : (q.y / H - 0.45) * 2.6), 0);
      }
    }

    /* cut orange */
    B.visible = p.top < H && p.top + p.h > 0;
    if (B.visible) {
      const tall = narrow(), d = S.depth;
      const R = tall ? Math.min(p.w * 0.62, p.h * 0.285) : Math.min(p.h * 0.62, W * 0.42);
      const seg = (a: number[]) => d < 1 ? mix(a[0], a[1], d) : mix(a[1], a[2], d - 1);
      const depth = seg([0.975, 0.56, 0.02]);
      const turn = seg([0.42, 0.14, 0]);
      let ax: number, ay: number, cx: number, cy: number;
      if (tall) { ax = p.left + p.w * 0.5; ay = p.top + p.h * seg([0.45, 0.4, 0.25]); cx = ax; cy = ay - R * depth; }
      else { ax = p.left + p.w * seg([0.5, 0.56, 0.735]); ay = p.top + p.h * (short() ? 0.32 : 0.5); cx = ax + R * depth * Math.cos(turn); cy = ay; }
      // On the way out you go through the flesh, and the next section is the same orange.
      const k = S.dive * S.dive * (3 - 2 * S.dive), big = Math.max(W, H) * 1.7, Rk = R * Math.pow(big / R, k);
      cx = mix(cx, p.left + p.w * 0.5 + Rk * 0.32, k); cy = mix(cy, p.top + p.h * 0.5 + Rk * 0.32, k);
      B.position.set(wx(cx), wy(cy), 0); B.scale.setScalar(wr(Rk));
      B.rotation.set(tall ? -turn : 0, tall ? 0 : turn, 0);
      B2.rotation.z = 0.3 - d * 0.42 - S.enter * 0.5;
      hooks.anchor?.(ax - p.left, ay - p.top);
    }

    /* last orange */
    C.visible = shC.visible = e.y - e.r < H * 1.2 && e.y + e.r > 0;
    if (C.visible) {
      const off = (1 - smooth(S.end)) * e.r * 1.9;
      C.position.set(wx(e.x - off), wy(e.y), 0); C.scale.setScalar(wr(e.r));
      C.rotation.z = off / e.r + 0.06;
      C2.rotation.x = 0.16; C2.rotation.y = S.endDrag;
      shC.position.set(wx(e.x - off), wy(e.y + e.r * 0.985), -wr(e.r) * 0.2); shC.scale.set(wr(e.r) * 2.5, wr(e.r) * 0.5, 1);
    }
    // The cut face grows past its own section on the way out, so it is drawn alone, clipped to that section.
    const cut = B.visible; B.visible = false;
    renderer.setScissorTest(false); renderer.clear(); renderer.render(scene, camera);
    if (cut) {
      const show = [A.visible, C.visible, shA.visible, shC.visible];
      A.visible = C.visible = shA.visible = shC.visible = false; B.visible = true;
      const top = Math.max(0, p.top), bottom = Math.min(H, p.top + p.h);
      if (bottom > top) { renderer.setScissorTest(true); renderer.setScissor(0, H - bottom, W, bottom - top); renderer.render(scene, camera); renderer.setScissorTest(false); }
      [A.visible, C.visible, shA.visible, shC.visible] = show;
    }
  };

  const print = (which: 'brand' | 'ask', l: Label) => { const s = which === 'brand' ? brand : ask; printSticker(s.canvas, l); s.texture.needsUpdate = true; last = ''; };
  resize();
  gsap.ticker.add(frame);
  addEventListener('resize', resize);
  return {
    S, hooks, print,
    redraw: () => { last = ''; },
    dispose: () => { gsap.ticker.remove(frame); removeEventListener('resize', resize); renderer.dispose(); }
  };
}
