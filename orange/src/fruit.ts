import * as THREE from 'three';

/** Everything the fruit is made of. One unit is the radius of a whole orange. */

const load = (base: string, onReady: () => void) => {
  const manager = new THREE.LoadingManager(onReady);
  const loader = new THREE.TextureLoader(manager);
  return (name: string, color = true) => {
    const t = loader.load(`${base}tex/${name}`);
    t.colorSpace = color ? THREE.SRGBColorSpace : THREE.NoColorSpace;
    t.anisotropy = 8;
    return t;
  };
};

export type Kit = ReturnType<typeof makeKit>;

export function makeKit(base: string, onReady: () => void) {
  const tex = load(base, onReady);
  const rindMap = tex('rind.webp');
  const rindNormal = tex('rind-n.webp', false);
  rindMap.wrapS = rindNormal.wrapS = THREE.RepeatWrapping;
  const rind = new THREE.MeshPhysicalMaterial({
    map: rindMap, normalMap: rindNormal, normalScale: new THREE.Vector2(0.75, 0.75),
    roughness: 0.46, clearcoat: 0.28, clearcoatRoughness: 0.42
  });
  const pith = new THREE.MeshStandardMaterial({ color: 0xffeccb, roughness: 0.95, side: THREE.DoubleSide });
  const segmentMap = tex('segment.webp');
  const flesh = new THREE.MeshPhysicalMaterial({
    map: segmentMap, bumpMap: segmentMap, bumpScale: 1.4, roughness: 0.68, clearcoat: 0.12, clearcoatRoughness: 0.4,
    emissive: 0xffffff, emissiveMap: segmentMap, emissiveIntensity: 0.42, envMapIntensity: 0.5, specularIntensity: 0.5
  });
  const slice = tex('slice.webp');
  return { rind, pith, flesh, slice, globe: new THREE.SphereGeometry(1, 96, 64) };
}

const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const smooth = (x: number) => { const t = clamp(x); return t * t * (3 - 2 * t); };

/* ------------------------------------------------------------ whole orange */

function calyx() {
  const s = new THREE.Shape();
  const n = 120;
  for (let i = 0; i <= n; i++) {
    const a = (i / n) * Math.PI * 2;
    const r = 0.062 + 0.045 * Math.pow(Math.abs(Math.cos(a * 2.5)), 1.6);
    s[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r);
  }
  const g = new THREE.ExtrudeGeometry(s, { depth: 0.012, bevelEnabled: true, bevelSize: 0.008, bevelThickness: 0.008, bevelSegments: 3, curveSegments: 4 });
  g.rotateX(-Math.PI / 2);
  const p = g.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < p.count; i++) p.setY(i, p.getY(i) - (p.getX(i) ** 2 + p.getZ(i) ** 2) * 0.9);
  g.computeVertexNormals();
  const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: 0x6f7f35, roughness: 0.9 }));
  m.position.y = 0.985;
  const nub = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.036, 0.03, 20), new THREE.MeshStandardMaterial({ color: 0xa08a52, roughness: 1 }));
  nub.position.y = 0.018;
  m.add(nub);
  return m;
}

export function makeOrange(kit: Kit) {
  const g = new THREE.Group();
  const ball = new THREE.Mesh(kit.globe, kit.rind);
  ball.scale.set(1, 0.965, 1);
  const top = calyx();
  top.position.y = 0.95;
  g.add(ball, top);
  return { group: g, ball, top };
}

/* ----------------------------------------------------------------- sticker */

export const STICKER = { w: 0.64, h: 0.45 };

/** The paper fruit label: a canvas to print on and a sheet to stick somewhere. */
export function makeSticker() {
  const canvas = document.createElement('canvas');
  canvas.width = 1024; canvas.height = 720;
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace; texture.anisotropy = 8;
  const geometry = new THREE.PlaneGeometry(1, 1, 36, 24);
  const mesh = new THREE.Mesh(geometry, new THREE.MeshStandardMaterial({ map: texture, transparent: true, roughness: 0.6, envMapIntensity: 0.9, polygonOffset: true, polygonOffsetFactor: -2 }));
  mesh.frustumCulled = false;
  return { mesh, canvas, texture };
}

/** Lays the label on a whole orange, facing +z. */
export function layOnGlobe(sticker: ReturnType<typeof makeSticker>) {
  const p = sticker.mesh.geometry.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < p.count; i++) {
    const lon = p.getX(i) * STICKER.w, la = p.getY(i) * STICKER.h, r = 1.005;
    p.setXYZ(i, Math.sin(lon) * Math.cos(la) * r, Math.sin(la) * r * 0.968, Math.cos(lon) * Math.cos(la) * r);
  }
  sticker.mesh.geometry.computeVertexNormals();
}

/* -------------------------------------------------------------------- peel */

const TURNS = 4;
const STEPS = 460;
const ACROSS = 8;
const THICK = 0.055;

/**
 * The rind cut as one long spiral. `set(p)` peels it from the stem down: what is still on the fruit stays
 * exactly on the sphere, what has come off keeps its length and hangs in a loose coil below the cut.
 */
export function makePeel(kit: Kit) {
  const spin = (TURNS + 1) * Math.PI * 2;
  const row = Math.PI / TURNS;
  const lat = (t: number, v: number) => clamp((t * (TURNS + 1) - 1 + v) * row, 0.0001, Math.PI - 0.0001);
  const cols = (ACROSS + 1) * 2 + 4;
  const count = (STEPS + 1) * cols;
  const pos = new Float32Array(count * 3), nor = new Float32Array(count * 3), uv = new Float32Array(count * 2);
  const outer: number[] = [], inner: number[] = [];
  const len = new Float32Array(STEPS + 1);
  for (let i = 0; i <= STEPS; i++) {
    const t = i / STEPS;
    if (i) len[i] = len[i - 1] + Math.max(Math.sin((lat(t, 0) + lat(t, 1)) / 2), 0.08) * spin / STEPS;
    for (let j = 0; j < cols; j++) {
      const v = j <= ACROSS ? j / ACROSS : 0;
      const k = (i * cols + j) * 2;
      uv[k] = (t * spin) / (Math.PI * 2); uv[k + 1] = 1 - lat(t, v) / Math.PI;
    }
  }
  const strip = (list: number[], from: number, n: number, flip: boolean) => {
    for (let i = 0; i < STEPS; i++) for (let j = from; j < from + n; j++) {
      const a = i * cols + j, b = a + 1, c = a + cols, d = c + 1;
      if (flip) list.push(a, b, c, b, d, c); else list.push(a, c, b, b, c, d);
    }
  };
  strip(outer, 0, ACROSS, false);
  strip(inner, ACROSS + 1, ACROSS, true);
  strip(inner, (ACROSS + 1) * 2, 1, false);
  strip(inner, (ACROSS + 1) * 2 + 2, 1, true);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3).setUsage(THREE.DynamicDrawUsage));
  g.setAttribute('normal', new THREE.BufferAttribute(nor, 3).setUsage(THREE.DynamicDrawUsage));
  g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  g.setIndex([...outer, ...inner]);
  g.addGroup(0, outer.length, 0); g.addGroup(outer.length, inner.length, 1);
  const mesh = new THREE.Mesh(g, [kit.rind, kit.pith]);
  mesh.frustumCulled = false;

  // Where the ribbon is at every step along its length, rebuilt on each `set`.
  const fPhi = new Float32Array(STEPS + 1), fR = new Float32Array(STEPS + 1), fY = new Float32Array(STEPS + 1), fD = new Float32Array(STEPS + 1);
  const RH = 1.3, SLOPE = 0.125;
  const on = new THREE.Vector3(), off = new THREE.Vector3(), n1 = new THREE.Vector3(), n2 = new THREE.Vector3(), b = new THREE.Vector3();
  const lenAt = (t: number) => { const x = clamp(t) * STEPS, i = Math.min(STEPS - 1, Math.floor(x)); return len[i] + (len[i + 1] - len[i]) * (x - i); };
  const P = new THREE.Vector3(), N = new THREE.Vector3();

  /** Puts the point (t along, v across) of the rind into P and its outward normal into N. */
  const place = (t: number, v: number) => {
    const x = clamp(t) * STEPS, i = Math.min(STEPS - 1, Math.floor(x)), f = x - i;
    const mix = (a: Float32Array) => a[i] + (a[i + 1] - a[i]) * f;
    const d = mix(fD), a0 = lat(t, 0), a1 = lat(t, 1), half = (a1 - a0) / 2, az = t * spin;
    const la = a0 + (a1 - a0) * v, sl = Math.sin(la), cl = Math.cos(la);
    n1.set(sl * Math.cos(az), cl, sl * Math.sin(az));
    on.set(n1.x, n1.y * 0.965, n1.z);
    const w = smooth(d / 1.15);
    if (w <= 0) { P.copy(on); N.copy(n1); return 0; }
    const phi = mix(fPhi), r = mix(fR), y = mix(fY), cos = Math.cos(phi), sin = Math.sin(phi), tilt = 0.16 * smooth(d / 2);
    const u = (v - 0.5) * 2 * half, bend = u * 0.75, sag = -(u * u) * 0.36;
    b.set(cos * tilt, -1, sin * tilt).normalize();
    n2.set(cos * Math.cos(bend), -Math.sin(bend) + tilt, sin * Math.cos(bend)).normalize();
    off.set(cos * (r + sag), y, sin * (r + sag)).addScaledVector(b, u);
    P.lerpVectors(on, off, w); N.lerpVectors(n1, n2, w).normalize();
    return w;
  };

  const set = (p: number) => {
    const cutLen = lenAt(p), cutLat = (lat(p, 0) + lat(p, 1)) / 2;
    const r0 = Math.sin(cutLat);
    let phi = p * spin, y = Math.cos(cutLat) * 0.965, d = 0;
    // Walk back along the peel from the cut towards the stem end.
    for (let i = STEPS; i >= 0; i--) {
      if (len[i] >= cutLen) { fD[i] = 0; fPhi[i] = (i / STEPS) * spin; fR[i] = r0; fY[i] = y; continue; }
      const nd = cutLen - len[i], step = nd - d; d = nd;
      const r = r0 + (RH - r0) * smooth(d / 2.1);
      y -= step * SLOPE * smooth(d / 1.6);
      phi -= step / Math.max(r, 0.2);
      fD[i] = d; fPhi[i] = phi; fR[i] = r; fY[i] = y;
    }
    const J = ACROSS + 1;
    for (let i = 0; i <= STEPS; i++) for (let j = 0; j < cols; j++) {
      const e = j - J * 2, edge = e < 0 ? 0 : e < 2 ? -1 : 1;
      const inside = e < 0 ? j >= J : e % 2 === 1;
      const w = place(i / STEPS, e < 0 ? (j % J) / ACROSS : edge < 0 ? 0 : 1);
      if (inside) P.addScaledVector(N, -THICK);
      if (edge) { if (w > 0) N.copy(b).multiplyScalar(edge); else N.set(0, -edge, 0); } else if (inside) N.negate();
      const k = (i * cols + j) * 3;
      pos[k] = P.x; pos[k + 1] = P.y; pos[k + 2] = P.z;
      nor[k] = N.x; nor[k + 1] = N.y; nor[k + 2] = N.z;
    }
    g.attributes.position.needsUpdate = true; g.attributes.normal.needsUpdate = true;
  };

  /** Rind coordinates for a spot given as azimuth (kept within one turn) and polar angle. */
  const locate = (az: number, polar: number) => {
    for (let k = 0; k <= TURNS; k++) {
      const t = (az + k * Math.PI * 2) / spin, v = polar / row + 1 - t * (TURNS + 1);
      if (v >= -0.001 && v <= 1.001) return [t, clamp(v)] as const;
    }
    return [0, 0] as const;
  };
  return { mesh, set, place, locate, P, N, spin };
}

/* ---------------------------------------------------------------- segments */

/** One plump wedge. Its thin edge sits on the fruit's axis (y) and it bulges towards +x. */
export function makeSegmentGeometry(count: number, seed: number) {
  // In the whole fruit the pieces fill their share of the circle. Once apart, each one plumps into a rounder shape.
  const g = segment(count, seed, false), loose = segment(count, seed, true);
  g.morphAttributes.position = [loose.attributes.position as THREE.BufferAttribute];
  g.morphAttributes.normal = [loose.attributes.normal as THREE.BufferAttribute];
  return g;
}

function segment(count: number, seed: number, loose: boolean) {
  const A = 40, B = 48, R = 0.93, half = Math.PI / count - 0.012;
  const wob = (a: number, k: number) => Math.sin(a * k + seed * 1.7) * 0.5 + Math.sin(a * k * 2.3 + seed * 4.1) * 0.3;
  // Outline of the wedge at the equator, with softened corners.
  let ring: [number, number][] = [[0.05, 0]];
  const add = (x: number, z: number) => ring.push([x, z]);
  for (let i = 1; i <= 8; i++) { const q = i / 9; add(0.05 + (R * Math.cos(half) - 0.05) * q, Math.sin(half) * R * q * (1 + 0.10 * Math.sin(q * Math.PI))); }
  for (let i = 0; i <= 10; i++) { const a = half * (1 - i / 5); add(R * Math.cos(a), R * Math.sin(a)); }
  for (let i = 8; i >= 1; i--) { const q = i / 9; add(0.05 + (R * Math.cos(half) - 0.05) * q, -Math.sin(half) * R * q * (1 + 0.10 * Math.sin(q * Math.PI))); }
  if (loose) {
    const wide = Math.sin(half) * R * 0.98, at = (u: number) => 0.05 + (R - 0.05) * u;
    ring = [[0.05, 0]];
    const side = (i: number) => { const q = i / 9; return [at(0.7 * q), wide * Math.pow(Math.sin(q * Math.PI / 2), 0.85)] as const; };
    for (let i = 1; i <= 8; i++) add(...side(i));
    for (let i = 0; i <= 10; i++) { const f = Math.PI * i / 10; add(at(0.7 + 0.3 * Math.sin(f)), wide * Math.cos(f)); }
    for (let i = 8; i >= 1; i--) { const [x, z] = side(i); add(x, -z); }
  }
  for (let k = 0; k < 3; k++) { const o: [number, number][] = [ring[0]]; for (let i = 0; i < ring.length; i++) { const p = ring[i], q = ring[(i + 1) % ring.length]; if (i) o.push([p[0] * 0.75 + q[0] * 0.25, p[1] * 0.75 + q[1] * 0.25]); if (i < ring.length - 1) o.push([p[0] * 0.25 + q[0] * 0.75, p[1] * 0.25 + q[1] * 0.75]); } ring = o; }
  ring.push(ring[0]);
  const L = [0]; for (let i = 1; i < ring.length; i++) L.push(L[i - 1] + Math.hypot(ring[i][0] - ring[i - 1][0], ring[i][1] - ring[i - 1][1]));
  const total = L[L.length - 1];
  const section = (b: number): [number, number] => {
    const s = clamp(b) * total; let i = 1; while (i < L.length - 1 && L[i] < s) i++;
    const f = (s - L[i - 1]) / Math.max(1e-6, L[i] - L[i - 1]);
    return [ring[i - 1][0] + (ring[i][0] - ring[i - 1][0]) * f, ring[i - 1][1] + (ring[i][1] - ring[i - 1][1]) * f];
  };
  const S = (a: number, b: number, out: THREE.Vector3) => {
    const th = a * Math.PI, s = Math.pow(Math.max(0, Math.sin(th)), loose ? 0.86 : 0.78), [x, z] = section(b);
    const puff = 1 + 0.012 * wob(th, 5) + 0.008 * wob(b * 9 + th, 7);
    return out.set(0.05 + (x - 0.05) * s * puff, Math.cos(th) * 0.87 * (1 - 0.05 * (x / R) * Math.abs(Math.cos(th))), z * s * puff);
  };
  const pos: number[] = [], nor: number[] = [], uv: number[] = [], idx: number[] = [];
  const p = new THREE.Vector3(), a1 = new THREE.Vector3(), a2 = new THREE.Vector3(), b1 = new THREE.Vector3(), b2 = new THREE.Vector3();
  for (let i = 0; i <= A; i++) for (let j = 0; j <= B; j++) {
    const a = i / A, b = j / B, e = 0.012;
    S(a, b, p); S(Math.min(1, a + e), b, a2); S(Math.max(0, a - e), b, a1); S(a, Math.min(1, b + e), b2); S(a, Math.max(0, b - e), b1);
    a2.sub(a1); b2.sub(b1); b2.cross(a2).normalize();
    if (i < 1) b2.set(0, 1, 0); if (i === A) b2.set(0, -1, 0);
    pos.push(p.x, p.y, p.z); nor.push(b2.x, b2.y, b2.z); uv.push(b, 1 - a);
    if (i < A && j < B) { const k = i * (B + 1) + j; idx.push(k, k + B + 1, k + 1, k + 1, k + B + 1, k + B + 2); }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  return g;
}

/* -------------------------------------------------------------- cut orange */

/** Half an orange, cut face towards the camera. The face is a photograph and brings its own light. */
export function makeHalf(kit: Kit) {
  const g = new THREE.Group();
  const face = new THREE.Mesh(new THREE.PlaneGeometry(2.03, 2.03), new THREE.MeshBasicMaterial({ map: kit.slice, transparent: true, toneMapped: false }));
  const skin = kit.rind.clone(); skin.color.set(0xffe6a8); skin.normalScale.multiplyScalar(0.5);
  const back = new THREE.Mesh(new THREE.SphereGeometry(0.998, 80, 40, 0, Math.PI), skin);
  // The photographed fruit isn't a perfect circle. This closes the gap between it and the round peel.
  const fill = new THREE.Mesh(new THREE.CircleGeometry(1.002, 96), new THREE.MeshBasicMaterial({ color: 0xf5861f, toneMapped: false })); fill.position.z = -0.003;
  const uv = back.geometry.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setX(i, uv.getX(i) / 2);
  back.rotation.y = Math.PI;
  back.position.z = 0.012;
  g.add(back, fill, face);
  return g;
}

/* ------------------------------------------------------------------ light */

/** Window light from the upper left, a wide sky above and a low pink bounce. Baked into an environment once. */
export function makeLight(renderer: THREE.WebGLRenderer) {
  const s = new THREE.Scene();
  const panel = (w: number, h: number, x: number, y: number, z: number, color: number, power: number) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(power), side: THREE.DoubleSide }));
    m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m);
  };
  s.background = new THREE.Color(0xd9c4c2).multiplyScalar(0.62);
  panel(7, 7, -6, 6, 6, 0xffffff, 7);
  panel(12, 8, 0, 9, 0, 0xfff6ee, 2.2);
  panel(3, 9, 8, 1, 3, 0xffe9e0, 1.6);
  panel(14, 10, 0, -8, 0, 0xffb9a0, 0.55);
  const pm = new THREE.PMREMGenerator(renderer);
  const env = pm.fromScene(s, 0.035).texture;
  pm.dispose();
  return env;
}
