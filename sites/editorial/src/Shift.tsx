import { useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { program } from '../../shared/content';
import { Link } from '../../shared/router';
import { reduced } from '../../shared/smooth';
import { shares, useIso, work } from './bands';

const p = program('journal');
const rows = shares('journal');

/**
 * One program, one screen per week. The whole room is divided by the kinds of work that week holds,
 * and scrolling to the next week hands the space from one kind to another. With reduced motion it is a plain schedule.
 */
export function Shift() {
  const root = useRef<HTMLElement>(null);
  const [wk, setWk] = useState(0);
  const first = useRef(true);
  useIso(() => {
    if (reduced()) return;
    const n = rows.length, read = (s: ScrollTrigger) => setWk(Math.min(n - 1, Math.floor(s.progress * n)));
    const st = ScrollTrigger.create({ trigger: root.current, start: 'top 60px', end: 'bottom bottom', onUpdate: read, onRefresh: read });
    return () => st.kill();
  }, []);
  useIso(() => {
    // Scroll chooses the week; the room then rearranges itself in full, so it never rests between two weeks.
    const go = !first.current; first.current = false;
    if (reduced() || !go) return;
    const bars = [...root.current!.querySelectorAll<HTMLElement>('.sh-bar')];
    const tw = bars.map((b, k) => gsap.to(b, { flexGrow: rows[wk][k], '--w': rows[wk][k], duration: 0.6, ease: 'power3.inOut', overwrite: true }));
    return () => { tw.forEach((t) => t.kill()); };
  }, [wk]);
  const w = p.weeks[wk];
  return (
    <section className="sh" ref={root} aria-labelledby="sh-h" style={{ '--n': rows.length } as React.CSSProperties}>
      <div className="sh-stage">
        <div className="sh-side">
          <h2 id="sh-h">Write a paper, one week at a time</h2>
          <div className="sh-now" aria-hidden="true" key={wk}>
            <p className="sh-wk">{w.label}</p>
            <p className="sh-t">{w.title}</p><p>{w.text}{w.optional ? ' Optional.' : ''}</p>
          </div>
          <Link to="programs" sub="journal" className="in">Open the full Journal Research plan</Link>
        </div>
        <div className="sh-room" aria-hidden="true">
          {work.map((x, k) => <div key={x.id} className="sh-bar" style={{ background: x.color, color: x.ink, flexGrow: rows[0][k], '--w': rows[0][k] } as React.CSSProperties}><b>{x.name}</b></div>)}
        </div>
      </div>
      <ol className="sh-list">{p.weeks.map((x) => <li key={x.label}><b>{x.label}. {x.title}.</b> {x.text}{x.optional ? ' Optional.' : ''}</li>)}</ol>
    </section>
  );
}
