import { useEffect, useRef } from 'react';
import { reduced } from '../../shared/smooth';

/**
 * Mars, drawn in the browser from two public USGS maps: the Viking color mosaic and the MOLA elevation map.
 * It is one still object. Scrolling moves it aside and lets the Sun come round it, so each step of a project lights
 * more of the planet. It only draws when something changed, so it costs nothing while you read.
 */
const LON0 = -180, SPAN = 230;
const vert = '#version 300 es\nin vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
const frag = `#version 300 es
precision highp float;
uniform vec2 c; uniform float r, lon, h; uniform vec3 sun; uniform sampler2D map, high; out vec4 o;
const float PI = 3.14159265, LAT = -.12;
vec2 at(vec3 q) { return vec2((degrees(atan(q.x, q.z)) + lon - (${LON0}.)) / ${SPAN}., .5 - asin(clamp(q.y, -1., 1.)) / PI); }
void main() {
  vec2 p = (vec2(gl_FragCoord.x, h - gl_FragCoord.y) - c) / r; p.y = -p.y;
  float d = length(p), px = 1.5 / r; vec3 col = vec3(0.);
  vec3 dusk = vec3(.62, .74, .86), dust = vec3(.95, .72, .52);
  if (d < 1. + px) {
    vec3 n = vec3(p, sqrt(max(0., 1. - min(d * d, 1.))));
    float cl = cos(LAT), sl = sin(LAT);
    vec3 q = vec3(n.x, n.y * cl + n.z * sl, n.z * cl - n.y * sl);
    vec2 uv = at(q); vec2 e = vec2(1.6 / 654., 1.6 / 512.);
    vec2 dx = dFdx(uv), dy = dFdy(uv); dx.x = clamp(dx.x, -.01, .01); dy.x = clamp(dy.x, -.01, .01);
    vec3 t = textureGrad(map, uv, dx, dy).rgb; t *= t;
    float gx = texture(high, uv + vec2(e.x, 0.)).r - texture(high, uv - vec2(e.x, 0.)).r, gy = texture(high, uv - vec2(0., e.y)).r - texture(high, uv + vec2(0., e.y)).r;
    vec3 east = normalize(vec3(q.z, 0., -q.x) + 1e-5), north = cross(q, east);
    vec3 b = normalize(q - (east * gx + north * gy) * 2.6);
    vec3 m = vec3(b.x, b.y * cl - b.z * sl, b.z * cl + b.y * sl);
    float flat_ = dot(n, sun), l = max(0., dot(m, sun)) * smoothstep(-.06, .12, flat_);
    vec3 light = mix(vec3(1.25, .78, .5), vec3(1.12, 1.04, .96), smoothstep(0., .45, flat_));
    col = t * light * pow(l, .82) * 1.95;
    float edge = pow(1. - n.z, 3.2) * smoothstep(-.12, .5, flat_);
    col = mix(col, dust * .85, edge * .55) + dusk * pow(1. - n.z, 7.) * smoothstep(-.2, .25, flat_) * .5;
    col *= 1. - smoothstep(1. - px, 1. + px, d);
  }
  if (d > 1. - px && d < 1.4) {
    float a = max(0., d - 1.), s = (1. - smoothstep(.25, .4, a)) * smoothstep(-.32, .5, dot(vec3(p / d, 0.), sun));
    col += (dusk * exp(-a * 70.) * .75 + dust * exp(-a * 16.) * .16) * s * smoothstep(1. - px, 1. + px, d);
  }
  col = max(col, vec3(1e-5)); col = pow(col / (1. + col * .22), vec3(1. / 2.2));
  col = max(col, vec3(.0393, .0353, .0432));
  col += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - .5) / 255.;
  o = vec4(col, 1.);
}`;

interface Pose { x: number; y: number; r: number; lon: number; side: [number, number]; turn: number }
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const ease = (t: number) => t * t * (3 - 2 * t);
/** `turn` is the angle between you and the Sun as seen from the planet, in degrees: 120 is a thin edge of light, 20 is full day. */
const poses = (W: number, H: number): { rise: Pose; aside: Pose; day: Pose } => {
  const phone = W <= 900 && (H > 600 || W < 641), R = phone ? Math.max(W * 1.25, H * 0.62) : Math.max(W * 0.72, H * 0.95), s = phone ? H * 0.34 : Math.min(H * 0.42, W * 0.235);
  const rise: Pose = { x: W * 0.5, y: H * (phone ? (H < 600 ? 0.49 : 0.47) : H <= 520 ? 0.74 : H <= 600 ? 0.62 : 0.52) + R, r: R, lon: -98, side: [-0.2, 0.98], turn: 141 };
  const aside: Pose = phone ? { x: W * 0.5, y: H * 0.19, r: H * 0.155, lon: -80, side: [-0.8, 0.6], turn: 132 } : { x: W - s * 1.02 - W * 0.03, y: H * 0.5, r: s, lon: -84, side: [-0.86, 0.5], turn: 136 };
  return { rise, aside, day: { ...aside, lon: -64, turn: 22 } };
};

export function Planet({ hero, steps }: { hero: React.RefObject<HTMLElement | null>; steps: React.RefObject<HTMLElement | null> }) {
  const cv = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = cv.current!, gl = c.getContext('webgl2', { antialias: false, powerPreference: 'low-power' });
    if (!gl) { c.parentElement!.classList.add('no-planet'); return; }
    const make = (type: number, s: string) => { const x = gl.createShader(type)!; gl.shaderSource(x, s); gl.compileShader(x); return x; };
    const pr = gl.createProgram()!; gl.attachShader(pr, make(gl.VERTEX_SHADER, vert)); gl.attachShader(pr, make(gl.FRAGMENT_SHADER, frag)); gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { c.parentElement!.classList.add('no-planet'); return; }
    gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const u = Object.fromEntries(['c', 'r', 'lon', 'h', 'sun', 'map', 'high'].map((n) => [n, gl.getUniformLocation(pr, n)]));
    gl.uniform1i(u.map, 0); gl.uniform1i(u.high, 1);
    let raf = 0, dead = false, ready = 0, W = 0, H = 0, D = 1, shown = '';
    const texture = (unit: number, file: string) => {
      const im = new Image();
      im.onload = () => im.decode().catch(() => {}).then(() => {
        if (dead) return;
        gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im); gl.generateMipmap(gl.TEXTURE_2D);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        const f = gl.getExtension('EXT_texture_filter_anisotropic'); if (f) gl.texParameterf(gl.TEXTURE_2D, f.TEXTURE_MAX_ANISOTROPY_EXT, 4);
        if (++ready === 2) { shown = ''; draw(); c.classList.add('is-up'); }
      });
      im.src = `${import.meta.env.BASE_URL}mars/${file}.webp`;
    };
    texture(0, innerWidth * Math.min(devicePixelRatio, 1.5) > 1000 ? 'map-3400' : 'map-1800'); texture(1, 'height');
    const draw = () => { raf ||= requestAnimationFrame(paint); };
    const calm = reduced();
    function paint() {
      raf = 0; if (dead || ready < 2 || !W) return;
      const s = steps.current!.getBoundingClientRect(), { rise, aside, day } = poses(W, H), phone = W <= 900 && (H > 600 || W < 641);
      const past = Math.max(0, -hero.current!.getBoundingClientRect().top), strip = phone && s.top < H * 0.42;
      c.classList.toggle('is-strip', strip);
      let q: Pose;
      const go = (a: Pose, b: Pose, t: number): Pose => ({ x: mix(a.x, b.x, t), y: mix(a.y, b.y, t), r: mix(a.r, b.r, t), lon: mix(a.lon, b.lon, t), turn: mix(a.turn, b.turn, t), side: [mix(a.side[0], b.side[0], t), mix(a.side[1], b.side[1], t)] });
      // Leaving the first screen, the planet shrinks and rises before it moves aside, so it clears the text coming up.
      const leave = (a: Pose, b: Pose, t: number) => { const f = ease(1 - (1 - t) ** 2); return { ...go(a, b, ease(t)), r: mix(a.r, b.r, f), y: mix(a.y, b.y, f) }; };
      hero.current!.style.setProperty('--gone', Math.max(0, Math.min(1, (past - H * 0.06) / (H * 0.22))).toFixed(3));
      const lit = calm ? 0.35 : Math.min(1, Math.max(0, (H * 0.55 - s.top) / (s.height - H * 0.35)));
      if (strip) q = go(aside, day, lit);
      else if (phone) q = calm ? rise : { ...rise, y: rise.y + past * 0.55, turn: 141 - Math.min(1, past / H) * 8 };
      else q = lit > 0 && past > H * (calm ? 0.4 : 0.62) ? go(aside, day, lit) : leave(rise, aside, Math.min(1, past / (H * 0.62)));
      const key = [q.x, q.y, q.r, q.lon, q.turn, W, H].map((v) => v.toFixed(2)).join(); if (key === shown) return; shown = key;
      const t = (q.turn * Math.PI) / 180, n = Math.hypot(...q.side), sn = Math.sin(t);
      gl!.uniform2f(u.c, q.x * D, q.y * D); gl!.uniform1f(u.r, q.r * D); gl!.uniform1f(u.lon, q.lon); gl!.uniform1f(u.h, c.height);
      gl!.uniform3f(u.sun, (q.side[0] / n) * sn, (q.side[1] / n) * sn, Math.cos(t));
      gl!.drawArrays(gl!.TRIANGLES, 0, 3);
    }
    const size = () => { D = Math.min(devicePixelRatio || 1, 1.5); W = c.clientWidth; H = c.clientHeight; c.width = Math.round(W * D); c.height = Math.round(H * D); gl.viewport(0, 0, c.width, c.height); shown = ''; paint(); draw(); };
    const ro = new ResizeObserver(size); ro.observe(c); size();
    addEventListener('scroll', draw, { passive: true });
    return () => { dead = true; cancelAnimationFrame(raf); ro.disconnect(); removeEventListener('scroll', draw); gl.getExtension('WEBGL_lose_context')?.loseContext(); };
  }, [hero, steps]);
  return <canvas ref={cv} className="planet" role="img" aria-label="The planet Mars, with sunlight coming over its edge" />;
}
