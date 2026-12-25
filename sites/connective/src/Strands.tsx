import { useEffect, useRef, useState } from 'react';
import { reduced } from '../../shared/smooth';
import { slides, src, srcSet } from './slides';

/**
 * The signature of this site: a curtain of real collagen fibers that hangs over the page and parts around the words.
 * The slide is laid down with `multiply`, so its clear glass disappears and only the stained fibers remain.
 * Each fiber sways, moves aside for the pointer, and draws back as `open` grows. Without WebGL the same slide shows, still.
 */
const VERT = `#version 300 es
in vec2 p; out vec2 v; void main(){ v = p*.5+.5; gl_Position = vec4(p,0.,1.); }`;
const FRAG = `#version 300 es
precision highp float;
in vec2 v; out vec4 o;
uniform sampler2D tex; uniform vec2 res, size, hand; uniform float t, open, push, tall;
float h(float n){ return fract(sin(n*91.73)*43758.5453); }
float n1(float x){ float i=floor(x), f=fract(x); f=f*f*(3.-2.*f); return mix(h(i), h(i+1.), f); }
void main(){
  float asp = res.x/res.y;
  vec2 q = vec2(v.x, 1.-v.y);
  float side = q.x < .5 ? -1. : 1.;
  float edge = abs(q.x-.5)*2.;                       // 0 in the middle, 1 at the edges
  // Every fiber has its own slack, so the curtain never moves as one sheet.
  float slack = n1(q.x*34.) - .5;
  float sway = (sin(q.y*2.6 + t*.55 + q.x*9.) * .0055 + sin(q.y*6.1 - t*.38 + slack*7.) * .0028) * (.35 + q.y);
  vec2 d = (q - hand)*vec2(asp,1.);
  float near = exp(-dot(d,d)*13.) * push;
  float x = q.x + sway - sign(d.x)*near*.045;
  // Parting (only the mask closes during the entrance, so the slide never runs past its own edge): each half slides outward and bunches at the edge of the window.
  float shift = max(open, 0.)*(.62 + slack*.16);
  float u = side < 0. ? x + shift : x - shift;
  // The dense left of the slide hangs on the left, its looser right on the right.
  float k = asp / (size.x/size.y);
  vec2 uv;
  uv.y = (q.y - .5)/tall + .5;
  uv.x = side < 0. ? u*k/tall : 1. - (1.-u)*k/tall;
  vec3 c = texture(tex, uv).rgb;
  // The clearing in the middle has a frayed edge, one fiber at a time.
  float fray = (n1(q.x*70. + n1(q.y*3.)*2.) - .5)*.34 + (n1(q.y*2.3 + side*4.) - .5)*.22;
  // On a phone the words fill the width, so the fibers bow out around them and close again above and below.
  float bow = asp < 1. ? .06 + (.8 - asp*.65)*exp(-pow((q.y-.47)/.3, 4.)) : 0.;
  float clear = smoothstep(.3 + bow + open*.5, .74 + bow + open*.4, edge + fray*(1.-bow));
  c = mix(vec3(1.), c, clear);
  o = vec4(c, 1.);
}`;

export function Strands({ openRef, alt = '', className = '' }: { openRef?: { current: number; draw?: () => void }; alt?: string; className?: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const pic = useRef<HTMLImageElement>(null);
  const [live, setLive] = useState(false);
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
    const u = Object.fromEntries(['res', 'size', 'hand', 't', 'open', 'push', 'tall'].map((n) => [n, gl.getUniformLocation(prog, n)]));
    let dead = false, frame = 0, seen = true, start = 0, last = 0, push = 0, want = 0, w = 1, h = 1;
    const hand = [0.5, 0.5], aim = [0.5, 0.5];
    const draw = (now: number) => {
      frame = 0;
      if (dead) return;
      if (!start) start = now;
      const dt = Math.min(now - (last || now), 50) / 1000; last = now;
      const ease = 1 - Math.exp(-dt * 5);
      hand[0] += (aim[0] - hand[0]) * ease; hand[1] += (aim[1] - hand[1]) * ease; push += (want - push) * ease; want *= Math.exp(-dt * 0.7);
      const d = Math.min(devicePixelRatio, 1.5), W = Math.round(cv.clientWidth * d), H = Math.round(cv.clientHeight * d);
      if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
      // Entrance: the curtain is nearly drawn at first, then opens around the headline.
      const k = Math.min(1, (now - start) / 2600), e = 1 - Math.pow(1 - k, 3);
      gl.viewport(0, 0, W, H);
      gl.uniform2f(u.res, W, H); gl.uniform2f(u.size, w, h); gl.uniform2f(u.hand, hand[0], hand[1]);
      gl.uniform1f(u.t, (now - start) / 1000); gl.uniform1f(u.push, push); gl.uniform1f(u.tall, W < H ? 1.05 : 1.2);
      gl.uniform1f(u.open, (1 - e) * -0.34 + (openRef?.current ?? 0));
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (seen && !document.hidden) frame = requestAnimationFrame(draw); else last = 0;
    };
    const ask = () => { if (!frame && !dead) frame = requestAnimationFrame(draw); };
    const move = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const r = cv.getBoundingClientRect(); aim[0] = (e.clientX - r.left) / r.width; aim[1] = (e.clientY - r.top) / r.height; want = 1;
    };
    const io = new IntersectionObserver(([x]) => { seen = x.isIntersecting; if (seen && live0) ask(); });
    let live0 = false;
    fetch(pic.current?.currentSrc || src(slides.collagen)).then((r) => { if (!r.ok) throw new Error(String(r.status)); return r.blob(); }).then((b) => createImageBitmap(b)).then((im) => {
      if (dead) return;
      w = im.width; h = im.height;
      gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im); gl.generateMipmap(gl.TEXTURE_2D); im.close();
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.MIRRORED_REPEAT); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.MIRRORED_REPEAT);
      live0 = true; draw(performance.now()); setLive(true);
    }).catch(() => {});
    io.observe(cv);
    const wake = () => { if (!document.hidden && seen && live0) ask(); };
    document.addEventListener('visibilitychange', wake);
    addEventListener('pointermove', move, { passive: true });
    return () => { dead = true; cancelAnimationFrame(frame); io.disconnect(); removeEventListener('pointermove', move); document.removeEventListener('visibilitychange', wake); gl.getExtension('WEBGL_lose_context')?.loseContext(); };
  }, []);
  const s = slides.collagen;
  return (
    <div className={`strands ${live ? 'is-live' : ''} ${className}`} role={alt ? 'img' : undefined} aria-label={alt || undefined}>
      <img ref={pic} className="strands-l" src={src(s)} srcSet={srcSet(s)} sizes="(max-width: 899px) 178vh, 100vw" alt="" width={2600} height={1466} fetchPriority="high" />
      <img className="strands-r" src={src(s)} srcSet={srcSet(s)} sizes="(max-width: 899px) 178vh, 100vw" alt="" width={2600} height={1466} />
      <canvas ref={canvas} aria-hidden="true" />
    </div>
  );
}
