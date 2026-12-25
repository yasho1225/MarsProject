import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Runner, setFrame, frames } from './Runner';
import { weeks } from './content';

/** The deer runs through the weeks as you scroll. Pick one and it goes there and stays. */
export function Weeks() {
  const [kind, setKind] = useState<'fair' | 'journal'>('fair');
  const [week, setWeek] = useState(0);
  const track = useRef<HTMLDivElement>(null);
  const at = useRef({ x: 0 });
  const [picked, setPicked] = useState(false);

  useEffect(() => {
    if (picked || !document.documentElement.classList.contains('motion')) return;
    const st = ScrollTrigger.create({
      trigger: track.current, start: 'center 72%', end: 'center 14%',
      onUpdate: s => setWeek(Math.min(6, Math.floor(s.progress * 7)))
    });
    return () => st.kill();
  }, [picked]);

  useEffect(() => {
    const el = track.current!;
    const deer = el.querySelector('.runner') as SVGElement;
    const place = () => gsap.set(deer, { xPercent: -50, x: ((week + 0.5) / 7) * el.clientWidth });
    const to = week + 0.5;
    if (!document.documentElement.classList.contains('motion') || at.current.x === 0) { at.current.x = to; place(); }
    else {
      const from = at.current.x, dist = Math.abs(to - from);
      deer.style.scale = to < from ? '-1 1' : '1 1';
      gsap.to(at.current, {
        x: to, duration: Math.min(0.45 + dist * 0.16, 1.2), ease: 'power2.inOut', overwrite: true,
        onUpdate: () => {
          gsap.set(deer, { xPercent: -50, x: (at.current.x / 7) * el.clientWidth });
          setFrame(deer, Math.abs(at.current.x - from) * (frames(deer) / Math.max(1, 1.6)));
        }
      });
    }
    addEventListener('resize', place);
    return () => removeEventListener('resize', place);
  }, [week]);

  const [title, body] = weeks[kind][week];
  return (
    <section className="weeks" aria-labelledby="weeks-h">
      <div className="top">
        <h2 id="weeks-h">What you do each week</h2>
        <div className="kinds" role="group" aria-label="Program">
          <button type="button" aria-pressed={kind === 'fair'} onClick={() => setKind('fair')}>Science Fair</button>
          <button type="button" aria-pressed={kind === 'journal'} onClick={() => setKind('journal')}>High School Journals</button>
        </div>
      </div>
      <div className="line" ref={track}>
        <Runner name="deer" frame={0} />
        <div className="ticks" role="group" aria-label="Week">
          {weeks[kind].map(([t], i) => (
            <button type="button" key={i} aria-pressed={week === i} aria-label={`Week ${i + 1}: ${t}`} onClick={() => { setPicked(true); setWeek(i); }}><span className="wk">Week </span>{i + 1}</button>
          ))}
        </div>
      </div>
      <div className="now" aria-live={picked ? 'polite' : 'off'}>
        <h3>{title}</h3>
        <p>{body}</p>
      </div>
    </section>
  );
}
