import { useEffect, useRef, useState } from 'react';
import { Pic } from '../../shared/Pic';
import { steps } from '../../shared/content';
import { photo, src, srcSet } from './photos';

/** The six steps of a project, all readable at once. One red line runs through them, from the first question to the finished paper. */
export function Steps() {
  const list = useRef<HTMLOListElement>(null), [seen, setSeen] = useState(false), p = photo.slabs;
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { rootMargin: '0px 0px -22% 0px' });
    io.observe(list.current!); return () => io.disconnect();
  }, []);
  return (
    <section className="steps" aria-labelledby="steps-h">
      <header className="wrap steps-top"><h2 id="steps-h">How a project works</h2><p className="lead">Six steps, from a first question to a finished paper. Your mentor is with you for all of them.</p></header>
      <figure className="steps-land"><Pic src={src('slabs')} srcSet={srcSet('slabs')} sizes="(max-width: 700px) 170vw, 100vw" alt={p.alt} width={1600} height={Math.round(1600 / p.ratio)} /><figcaption className="credit wrap">Gale crater, Mars. {p.credit.replace('JPL-Caltech', 'JPL\u2011Caltech')}</figcaption></figure>
      <ol ref={list} className={`wrap ${seen ? 'is-seen' : ''}`}>{steps.map((s, i) => <li key={s.name} style={{ '--i': i } as React.CSSProperties}><h3>{s.name}</h3><p>{s.line}</p></li>)}</ol>
    </section>
  );
}
