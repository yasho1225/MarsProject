import { Pic } from '../../shared/Pic';
import type { ReactNode } from 'react';
import { photo, src, srcSet, type PhotoId } from './photos';

/** A photograph that fills its section, with its credit. */
export function Back({ id, eager }: { id: PhotoId; eager?: boolean }) {
  const p = photo[id], Img = eager ? 'img' : Pic;
  return <><Img className="back" src={src(id)} srcSet={srcSet(id)} sizes="(max-width: 800px) 200vw, 100vw" alt={p.alt} /><p className="credit">{p.what}. Photo: {p.credit}</p></>;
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
