import { Pic } from '../../shared/Pic';
import type { ReactNode } from 'react';
import { photo, src, srcSet, type PhotoId } from './photos';

/** A page opening: a real photograph across the window with the title on it. */
export function Opening({ id, title, children }: { id: PhotoId; title: string; children?: ReactNode }) {
  const p = photo[id];
  return (
    <section className={`opening is-${id}`}>
      <img src={src(id)} srcSet={srcSet(id)} sizes="100vw" alt={p.alt} fetchPriority="high" />
      <div className="wrap"><h1 tabIndex={-1}>{title}</h1>{children}</div>
      <p className="credit">{p.what}. Photo: {p.credit}</p>
    </section>
  );
}
export function Wide({ id, children }: { id: PhotoId; children: ReactNode }) {
  const p = photo[id];
  return (
    <section className={`wide is-${id}`}>
      <Pic src={src(id)} srcSet={srcSet(id)} sizes="(max-width: 800px) 200vw, 100vw" alt={p.alt} />
      <div className="wrap">{children}</div>
      <p className="credit">{p.what}. Colors added by NASA. Photo: {p.credit}</p>
    </section>
  );
}
