import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { Shot } from './parts';
import { photo, src, srcSet } from './photos';
import { grain, stones, WIDTH_MM } from './measure-data';

/**
 * The visitor does what the team did: measure stones. The picture's scale comes from NASA's own 5 cm bar, but
 * the ground recedes, so every reading here is an estimate and says so.
 */
interface Pt { x: number; y: number }
export function Measure() {
  const box = useRef<HTMLDivElement>(null), start = useRef<Pt | null>(null);
  const [line, setLine] = useState<[Pt, Pt]>(grain), [mine, setMine] = useState<number[]>([]), [drag, setDrag] = useState(false), [pick, setPick] = useState(-1);
  const ratio = photo.pebbles.ratio;
  const mm = Math.hypot((line[1].x - line[0].x), (line[1].y - line[0].y) / ratio) * WIDTH_MM;
  const at = (e: PointerEvent): Pt => { const r = box.current!.getBoundingClientRect(); return { x: Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)), y: Math.min(1, Math.max(0, (e.clientY - r.top) / r.height)) }; };
  const end = () => { if (!drag) return; setDrag(false); start.current = null; if (mm >= 1) setMine((m) => [...m, mm].slice(-24)); };
  const next = () => { const i = (pick + 1) % stones.length, s = stones[i]; setPick(i); setLine(s); setMine((m) => [...m, Math.hypot(s[1].x - s[0].x, (s[1].y - s[0].y) / ratio) * WIDTH_MM].slice(-24)); };
  const mean = mine.length ? mine.reduce((a, b) => a + b, 0) / mine.length : 0;
  const mid = { x: (line[0].x + line[1].x) / 2, y: Math.min(line[0].y, line[1].y) };
  const label = `${mm < 10 ? mm.toFixed(1) : Math.round(mm)} mm`;
  useEffect(() => { const up = () => setDrag(false); addEventListener('blur', up); return () => removeEventListener('blur', up); }, []);
  return (
    <section className="measure" aria-labelledby="mea-h">
      <div className="measure-say wrap">
        <h2 id="mea-h">Measure one yourself</h2>
        <div><p className="lead">Drag across a pebble. Wind on Mars can push sand, but not stones this size. So something heavier carried them here and rounded them on the way: water.</p>
          <p className="measure-read" role="status"><b>{label}</b><span>{mine.length ? `${mine.length} measured, average ${mean.toFixed(1)} mm` : 'across this gray pebble'}</span></p>
          <button type="button" className="btn" onClick={next}>Measure one for me</button>
        </div>
      </div>
      <div className="measure-pic" ref={box}
        onPointerDown={(e) => { if (e.button) return; const p = at(e); start.current = p; e.currentTarget.setPointerCapture(e.pointerId); setDrag(true); setLine([p, p]); }}
        onPointerMove={(e) => { if (drag && start.current) setLine([start.current, at(e)]); }} onPointerUp={end} onPointerCancel={() => { setDrag(false); start.current = null; }}>
        <img src={src('pebbles')} srcSet={srcSet('pebbles')} sizes="100vw" alt={photo.pebbles.alt} loading="lazy" draggable={false} style={{ aspectRatio: ratio }} />
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><line className="under" x1={line[0].x * 100} y1={line[0].y * 100} x2={line[1].x * 100} y2={line[1].y * 100} /><line x1={line[0].x * 100} y1={line[0].y * 100} x2={line[1].x * 100} y2={line[1].y * 100} /></svg>
        {line.map((p, i) => <i key={i} className="measure-end" style={{ left: `${p.x * 100}%`, top: `${p.y * 100}%` }} />)}
        <span className="measure-tag" aria-hidden="true" style={{ left: `${mid.x * 100}%`, top: `${mid.y * 100}%` }}>{label}</span>
      </div>
      <p className="measure-foot wrap">The published study reports pebbles from 2 to 40 mm, and a stream between ankle and hip deep. Your sizes are estimates, scaled from the 5 cm bar NASA put on this picture. <span className="credit">Photo: {photo.pebbles.credit}</span></p>
      <div className="twins wrap"><Shot id="twins" sizes="(max-width: 1000px) 100vw, 60vw" /><div><h3>Then compare</h3><p className="lead">Left, gravel in a rock on Mars. Right, gravel from a stream on Earth. One clue is interesting. Two that agree are evidence.</p></div></div>
    </section>
  );
}
