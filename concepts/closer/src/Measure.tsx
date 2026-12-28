import { useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { photo, src } from './photos';
import { first, stones, WIDTH_MM, type Pt } from './measure-data';
import { Shot } from './parts';

/**
 * The visitor does what the team did: measure stones. The scale comes from NASA's 1 cm bar for the same rock, but the
 * ground recedes, so every reading here is an estimate and says so.
 */
type Line = [Pt, Pt];
const TOO_SMALL = 1.5, TOO_BIG = 22;
const clamp = (v: number) => Math.min(1, Math.max(0, v));

export function Measure() {
  const box = useRef<HTMLDivElement>(null), before = useRef<Line>(first), drag = useRef<Pt | null>(null);
  const [line, setLine] = useState<Line>(first), [mine, setMine] = useState<number[]>([]), [pick, setPick] = useState(-1), [note, setNote] = useState('');
  const ratio = photo.pebbles.ratio;
  const size = (l: Line) => Math.hypot(l[1].x - l[0].x, (l[1].y - l[0].y) / ratio) * WIDTH_MM;
  const at = (e: PointerEvent): Pt => { const r = box.current!.getBoundingClientRect(); return { x: clamp((e.clientX - r.left) / r.width), y: clamp((e.clientY - r.top) / r.height) }; };
  const keep = (l: Line) => { setNote(''); setMine((m) => [...m, size(l)].slice(-30)); };
  const end = () => {
    if (!drag.current) return;
    drag.current = null;
    const mm = size(line);
    if (mm < TOO_SMALL) { setLine(before.current); setNote('Drag from one side of a pebble to the other.'); }
    else if (mm > TOO_BIG) { setLine(before.current); setNote('That is longer than any pebble here. Try a single stone.'); }
    else keep(line);
  };
  const next = () => { const i = (pick + 1) % stones.length; setPick(i); setLine(stones[i]); keep(stones[i]); };
  const nudge = (end: 0 | 1) => (e: KeyboardEvent) => {
    const step = e.shiftKey ? 0.02 : 0.004, d = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step * ratio], ArrowDown: [0, step * ratio] }[e.key];
    if (!d) return;
    e.preventDefault(); setNote('');
    setLine((l) => { const n: Line = [{ ...l[0] }, { ...l[1] }]; n[end] = { x: clamp(n[end].x + d[0]), y: clamp(n[end].y + d[1]) }; return n; });
  };
  const mm = size(line), label = `${mm < 9.95 ? mm.toFixed(1) : Math.round(mm)} mm`, mean = mine.reduce((a, b) => a + b, 0) / (mine.length || 1);
  const mid = (line[0].x + line[1].x) / 2, top = Math.min(line[0].y, line[1].y);
  return (
    <section className="measure" aria-labelledby="mea-h">
      <div className="measure-in">
        <div className="measure-say">
          <h2 id="mea-h">Measure one yourself</h2>
          <p className="lead">Drag across a pebble in the picture. Wind on Mars moves sand and dust, but not stones like these. Something stronger carried them, and wore them round on the way.</p>
          <p className="measure-read"><b>{label}</b><span role="status">{note || (mine.length ? `${mine.length} measured, ${mean.toFixed(1)} mm on average` : 'across the stone that is marked now')}</span></p>
          <button type="button" className="btn" onClick={next}>Measure one for me</button>
          <p className="small">The published study reports pebbles of 2 to 40 mm in this area, and a stream about 3 to 90 cm deep. Your sizes are estimates, scaled from NASA’s 1 cm bar for this rock. <span className="credit">Photo: {photo.pebbles.credit}</span></p>
        </div>
        <div className="measure-pic" ref={box} style={{ aspectRatio: ratio }}
          onPointerDown={(e) => { if (e.button || (e.target as HTMLElement).closest('button')) return; before.current = line; const p = at(e); drag.current = p; e.currentTarget.setPointerCapture(e.pointerId); }}
          onPointerMove={(e) => { if (drag.current) setLine([drag.current, at(e)]); }} onPointerUp={end} onPointerCancel={() => { drag.current = null; setLine(before.current); }}>
          <img src={src('pebbles')} alt={photo.pebbles.alt} loading="lazy" draggable={false} />
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">{['under', ''].map((c) => <line key={c} className={c} x1={line[0].x * 100} y1={line[0].y * 100} x2={line[1].x * 100} y2={line[1].y * 100} />)}</svg>
          {([0, 1] as const).map((i) => <button key={i} type="button" className="measure-end" aria-label={`${i ? 'Second' : 'First'} end of the line, ${label}. Use the arrow keys to move it.`} onKeyDown={nudge(i)} style={{ left: `${line[i].x * 100}%`, top: `${line[i].y * 100}%` }} />)}
          <span className="measure-tag" aria-hidden="true" style={{ left: `${mid * 100}%`, top: `${top * 100}%` }}>{label}</span>
        </div>
      </div>
      <div className="twins wrap"><Shot id="twins" sizes="(max-width: 1000px) 100vw, 60vw" /><div><h3>Then compare</h3><p className="lead">Left, gravel on Mars. Right, gravel from a stream on Earth. The match supports the idea that water shaped both.</p></div></div>
    </section>
  );
}
