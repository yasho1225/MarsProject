import { useEffect, useRef } from 'react';
import { MOVE } from '../motion.js';

/* A photograph of Mars, relit in the browser. `sun` is the angle of the light in degrees:
   180 leaves the planet dark, 0 lights all of it. Without WebGL the still image stays. */
const FRAG = `precision highp float; uniform sampler2D map; uniform float sun, px; varying vec2 p;
void main(){ float r=length(p); if(r>1.) discard; float z=sqrt(1.-r*r);
vec3 l=vec3(-sin(sun)*.93,sin(sun)*.37,cos(sun)); float d=dot(vec3(p,z),l);
float k=pow(clamp((d+.06)/1.02,0.,1.),.8), rim=pow(1.-z,3.)*clamp(d+.25,0.,1.)*.45;
vec3 c=texture2D(map,vec2(p.x,-p.y)*.5+.5).rgb*k+vec3(1.,.42,.28)*rim+vec3(.05,.012,.014);
float a=clamp((1.-r)/px/1.5,0.,1.); gl_FragColor=vec4(c*a,a); }`;

export default function Planet({ api }) {
  const box = useRef(null), canvas = useRef(null);
  useEffect(() => {
    if (!matchMedia(MOVE).matches) return;
    const el = canvas.current, gl = el.getContext('webgl', { alpha: true, antialias: false });
    if (!gl) return;
    let gone = false, ready = false, uSun, uPx, queued = 0;
    const draw = () => { queued = 0; if (!ready || gone) return; gl.viewport(0, 0, el.width, el.height); gl.uniform1f(uSun, api.sun * Math.PI / 180); gl.uniform1f(uPx, 2 / el.width); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); };
    api.draw = () => { queued ||= requestAnimationFrame(draw); };
    const size = new ResizeObserver(() => { const s = Math.round(Math.min(1600, box.current.clientWidth * Math.min(devicePixelRatio, 2))); if (s && s !== el.width) { el.width = el.height = s; draw(); } });
    const lost = e => { e.preventDefault(); ready = false; box.current?.classList.remove('live'); };
    el.addEventListener('webglcontextlost', lost);
    const img = new Image(); img.src = 'img/mars-surface.webp';
    img.decode().then(() => {
      if (gone) return;
      const prog = gl.createProgram();
      [[gl.VERTEX_SHADER, 'attribute vec2 a; varying vec2 p; void main(){ p=a; gl_Position=vec4(a,0.,1.); }'], [gl.FRAGMENT_SHADER, FRAG]].forEach(([type, src]) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); gl.attachShader(prog, s); });
      gl.linkProgram(prog); if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return; gl.useProgram(prog);
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
      gl.enableVertexAttribArray(0); gl.bindAttribLocation(prog, 0, 'a'); gl.vertexAttribPointer(gl.getAttribLocation(prog, 'a'), 2, gl.FLOAT, false, 0, 0);
      gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img);
      for (const [k, v] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
      uSun = gl.getUniformLocation(prog, 'sun'); uPx = gl.getUniformLocation(prog, 'px'); ready = true; size.observe(box.current); draw(); box.current.classList.add('live');
    }).catch(() => {});
    return () => { gone = true; cancelAnimationFrame(queued); size.disconnect(); el.removeEventListener('webglcontextlost', lost); api.draw = () => {}; };
  }, []);
  return <div className="planet" ref={box} aria-hidden="true"><img src="img/mars-hero.webp" width="1200" height="1200" alt="" /><canvas ref={canvas} width="1" height="1" /></div>;
}
