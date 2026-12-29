import { useEffect, useRef, useState } from 'react';
import { steps } from '../../shared/content';

/**
 * Six layers of rock, one for each step of a project. Each comes to rest on the last and leaves its name showing,
 * so at the end the whole project stands on one screen for a moment. The movement is plain page scrolling with sticky layers;
 * a name is as large as the part of its layer that you can see.
 */
export function Stack() {
  const list = useRef<HTMLOListElement>(null), [top, setTop] = useState(0);
  useEffect(() => {
    let raf = 0;
    const lis = [...list.current!.children] as HTMLElement[], calm = matchMedia('(prefers-reduced-motion: reduce), (max-height: 600px) and (min-width: 641px)').matches;
    const read = () => {
      raf = 0; if (calm) return;
      const strip = parseFloat(getComputedStyle(lis[1]).top), tops = lis.map((li) => li.getBoundingClientRect().top), most = innerWidth <= 1000 ? 2.1 : 3; let n = 0;
      lis.forEach((li, i) => {
        const open = (tops[i + 1] ?? innerHeight * 2) - tops[i], k = Math.min(most, Math.max(1, 1 + (open / strip - 1) * 0.62));
        (li.firstElementChild as HTMLElement).style.scale = k.toFixed(3); if (tops[i] <= strip * i + 90) n = i;
      });
      setTop(n);
    };
    const on = () => { raf ||= requestAnimationFrame(read); };
    read(); addEventListener('scroll', on, { passive: true }); addEventListener('resize', on);
    return () => { cancelAnimationFrame(raf); removeEventListener('scroll', on); removeEventListener('resize', on); };
  }, []);
  return (
    <section className="stack" aria-labelledby="stack-h">
      <header className="wrap stack-top"><h2 id="stack-h">How a project works</h2><p className="lead">Six steps, from a first question to a finished paper. Your mentor is with you for all of them.</p></header>
      <ol ref={list}>{steps.map((s, i) => <li key={s.name} className={`wrap ${i < top ? 'is-under' : ''}`} style={{ '--i': i } as React.CSSProperties}><h3>{s.name}</h3><p>{s.line}</p></li>)}</ol>
    </section>
  );
}
