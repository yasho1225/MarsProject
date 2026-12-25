import { useEffect, useRef, useState } from 'react';
import { reduced } from '../../shared/smooth';
import { src, srcFor, srcSet, type Slide } from './slides';

/**
 * The signature of this site. Biologists stain tissue to see it, so images here take their colour the way a slide does:
 * dye spreads from the point of interest, pools at its edge, and settles. Without WebGL the plain photograph shows.
 */
const VERT = `#version 300 es
in vec2 p; out vec2 v; void main(){ v = p*.5+.5; gl_Position = vec4(p,0.,1.); }`;
const FRAG = `#version 300 es
precision highp float;
in vec2 v; out vec4 o;
uniform sampler2D a, b, drop;
uniform vec2 res, sa, sb, fa, fb, origin;
uniform float t, blur, zoom, raw;
float h(vec2 q){ return fract(sin(dot(q, vec2(127.1,311.7)))*43758.5453); }
float n(vec2 q){ vec2 i=floor(q), f=fract(q); f=f*f*(3.-2.*f);
  return mix(mix(h(i),h(i+vec2(1,0)),f.x), mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x), f.y); }
float fbm(vec2 q){ float s=0., k=.5; for(int i=0;i<5;i++){ s+=k*n(q); q=q*2.03+7.1; k*=.5; } return s; }
vec2 cover(vec2 uv, vec2 s, vec2 f){
  float r=res.x/res.y, m=s.x/s.y; vec2 k = r>m ? vec2(1., m/r) : vec2(r/m, 1.);
  k /= zoom; vec2 c = clamp(f, k*.5, 1.-k*.5); return c + (uv-.5)*k; }
vec3 unstained(vec3 c){ float l=dot(c, vec3(.3,.59,.11)); return mix(vec3(.925,.905,.93), vec3(.70,.67,.73), pow(1.-l,1.25)); }
void main(){
  vec2 uv = vec2(v.x, 1.-v.y);
  vec3 A = textureLod(a, cover(uv,sa,fa), blur).rgb, B = textureLod(b, cover(uv,sb,fb), blur).rgb;
  vec3 from = raw>.5 ? unstained(B) : A;
  vec2 q = (uv-origin)*vec2(res.x/res.y,1.);
  float f = fbm(uv*vec2(res.x/res.y,1.)*4.5);
  float d = length(q)*.8 + (f-.5)*.62;
  // The front must pass the farthest corner, however wide the image is.
  vec2 far = max(origin, 1.-origin)*vec2(res.x/res.y,1.);
  float front = t*(length(far)*.8+1.05)-.35;
  float m = smoothstep(front, front-.34, d);
  float rim = smoothstep(front-.02, front-.12, d)*smoothstep(front-.34, front-.12, d);
  vec3 c = mix(from, B, m);
  c = mix(c, c*c*vec3(1.02,.92,1.04), rim*.7*(1.-smoothstep(.8,1.,t)));
  float e = texture(drop, uv + (f-.5)*.05).r;
  c = mix(c, c*vec3(1.03,.66,.84), smoothstep(.04,.75,e)*.62);
  o = vec4(c,1.);
}`;

export interface StainProps {
  slide: Slide; alt: string; className?: string; intro?: boolean; pointer?: boolean; zoom?: number; focus?: [number, number]; from?: [number, number];
  /** 0 is sharp. Written by scroll code to pull focus. */
  blurRef?: { current: number; draw?: () => void };
  eager?: boolean;
  sizes?: string;
  /** Loaded in place of `slide` on upright phones, so only one of the two is ever fetched. */
  phone?: Slide;
}

export function Stain({ slide, alt, className = '', intro, pointer, zoom = 1, focus, from, blurRef, eager, phone, sizes = '(max-aspect-ratio: 16/9) 178vh, 100vw' }: StainProps) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const pic = useRef<HTMLImageElement>(null);
  const [live, setLive] = useState(false);
  const api = useRef<{ show: (s: Slide) => void } | null>(null);
  const first = useRef(slide);
  const opts = useRef({ zoom, focus, from });
  opts.current = { zoom, focus, from };

  useEffect(() => {
    const cv = canvas.current!;
    if (reduced()) return;
    const gl = cv.getContext('webgl2', { antialias: false, powerPreference: 'low-power' });
    if (!gl) return;
    const sh = (type: number, s: string) => { const x = gl.createShader(type)!; gl.shaderSource(x, s); gl.compileShader(x); return x; };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT)); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG)); gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const U = (n: string) => gl.getUniformLocation(prog, n);
    const u = Object.fromEntries(['a', 'b', 'drop', 'res', 'sa', 'sb', 'fa', 'fb', 'origin', 't', 'blur', 'zoom', 'raw'].map((n) => [n, U(n)]));
    gl.uniform1i(u.a, 0); gl.uniform1i(u.b, 1); gl.uniform1i(u.drop, 2);

    type Tex = { tex: WebGLTexture; w: number; h: number; s: Slide };
    const cache = new Map<string, Promise<Tex>>();
    const load = (s: Slide) => {
      let q = cache.get(s.file);
      if (!q) {
        const px = Math.max(cv.clientWidth, cv.clientHeight * 1.78) * Math.min(devicePixelRatio, 1.5) * opts.current.zoom;
        const shown = s === first.current && pic.current?.currentSrc;
        q = fetch(shown || srcFor(s, px)).then((r) => { if (!r.ok) throw new Error(String(r.status)); return r.blob(); }).then((b) => createImageBitmap(b)).then((im) => {
          const tex = gl.createTexture()!;
          gl.activeTexture(gl.TEXTURE3); gl.bindTexture(gl.TEXTURE_2D, tex);
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im);
          gl.generateMipmap(gl.TEXTURE_2D);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
          const out = { tex, w: im.width, h: im.height, s }; im.close(); return out;
        });
        q.catch(() => cache.delete(s.file));
        cache.set(s.file, q);
      }
      return q;
    };

    // Pointer dye: a small canvas the shader samples, so the trail costs almost nothing.
    const dye = document.createElement('canvas'); dye.width = 96; dye.height = 54;
    const dc = dye.getContext('2d')!; dc.fillStyle = '#000'; dc.fillRect(0, 0, 96, 54);
    const dt = gl.createTexture()!; gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, dt);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

    let A: Tex | null = null, B: Tex | null = null, t = 1, raw = 0, dur = 1, last = 0, frame = 0, wet = 0, seen = true, dead = false, want = first.current;
    const size = () => { const d = Math.min(devicePixelRatio, 1.5); const w = Math.round(cv.clientWidth * d), hh = Math.round(cv.clientHeight * d); if (cv.width !== w || cv.height !== hh) { cv.width = w; cv.height = hh; } };
    const draw = (now: number) => {
      frame = 0;
      if (dead || !B) return;
      const dtm = Math.min(now - (last || now), 50) / 1000; last = now;
      t = Math.min(1, t + dtm / dur);
      const e = 1 - Math.pow(1 - t, 2.2);
      size();
      gl.viewport(0, 0, cv.width, cv.height);
      const a = A ?? B, o = opts.current, fc = (x: Tex) => o.focus ?? [x.s.x, x.s.y];
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, a.tex);
      gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, B.tex);
      gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, dt);
      if (wet > 0) {
        wet -= dtm; dc.globalCompositeOperation = 'source-over'; dc.fillStyle = `rgba(0,0,0,${Math.min(1, 1.1 * dtm)})`; dc.fillRect(0, 0, 96, 54);
        if (wet <= 0) { dc.fillStyle = '#000'; dc.fillRect(0, 0, 96, 54); }
      }
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, dye);
      gl.uniform2f(u.res, cv.width, cv.height); gl.uniform2f(u.sa, a.w, a.h); gl.uniform2f(u.sb, B.w, B.h);
      gl.uniform2f(u.fa, fc(a)[0], fc(a)[1]); gl.uniform2f(u.fb, fc(B)[0], fc(B)[1]);
      const org = o.from ?? [0.5, 0.5]; gl.uniform2f(u.origin, org[0], org[1]);
      gl.uniform1f(u.t, e); gl.uniform1f(u.raw, raw); gl.uniform1f(u.zoom, o.zoom); gl.uniform1f(u.blur, blurRef?.current ?? 0);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if ((t < 1 || wet > 0) && seen) ask(); else last = 0;
    };
    const ask = () => { if (!frame && !dead) frame = requestAnimationFrame(draw); };
    if (blurRef) blurRef.draw = ask;
    api.current = {
      show: (s) => {
        want = s;
        load(s).then((x) => { if (dead || want !== s || B === x) return; A = B; B = x; raw = 0; t = 0; dur = 1.1; last = 0; ask(); }).catch(() => setLive(false));
      },
    };
    const begin = () => load(first.current).then((x) => {
      if (dead) return;
      if (!B) { B = x; if (intro) { raw = 1; t = 0; dur = 3.4; } }
      size(); draw(performance.now()); setLive(true);
      if (want !== first.current) api.current?.show(want);
    }).catch(() => {});
    // Images further down the page load as you come near them.
    const near = new IntersectionObserver(([x]) => { if (x.isIntersecting) { near.disconnect(); begin(); } }, { rootMargin: '700px' });
    if (eager) begin(); else near.observe(cv);

    const move = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const r = cv.getBoundingClientRect(), x = ((e.clientX - r.left) / r.width) * 96, y = ((e.clientY - r.top) / r.height) * 54;
      if (x < 0 || y < 0 || x > 96 || y > 54) return;
      const g = dc.createRadialGradient(x, y, 0, x, y, 9); g.addColorStop(0, 'rgba(255,255,255,.3)'); g.addColorStop(1, 'rgba(255,255,255,0)');
      dc.globalCompositeOperation = 'lighter'; dc.fillStyle = g; dc.fillRect(0, 0, 96, 54); wet = 4; ask();
    };
    const io = new IntersectionObserver(([x]) => { seen = x.isIntersecting; if (seen) ask(); });
    io.observe(cv);
    const ro = new ResizeObserver(ask); ro.observe(cv);
    if (pointer) addEventListener('pointermove', move, { passive: true });
    return () => {
      dead = true; cancelAnimationFrame(frame); io.disconnect(); near.disconnect(); ro.disconnect(); removeEventListener('pointermove', move);
      if (blurRef) blurRef.draw = undefined; api.current = null; gl.getExtension('WEBGL_lose_context')?.loseContext();
    };
  }, []);
  useEffect(() => { api.current?.show(slide); }, [slide]);

  const f = focus ?? [slide.x, slide.y];
  return (
    <div className={`stain ${live ? 'is-live' : ''} ${intro ? 'is-intro' : ''} ${className}`}>
      <picture>{phone && <source media="(max-width: 899px) and (orientation: portrait)" srcSet={srcSet(phone)} sizes="178vh" />}
      <img ref={pic} src={src(slide)} srcSet={srcSet(slide)} sizes={sizes} alt={alt} width={1700} height={960} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : undefined} style={{ objectPosition: `${f[0] * 100}% ${f[1] * 100}%` }} /></picture>
      <canvas key="c" ref={canvas} aria-hidden="true" />
    </div>
  );
}
