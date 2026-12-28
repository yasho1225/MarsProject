import { useId, type ReactNode } from 'react';
import { Pic } from '../../shared/Pic';
import { photo, src, srcSet, type PhotoId } from './photos';

/** A photograph with its caption. The credit is always on the page, next to the picture. */
export function Shot({ id, sizes = '100vw', caption, className = '', eager }: { id: PhotoId; sizes?: string; caption?: ReactNode; className?: string; eager?: boolean }) {
  const p = photo[id], Img = eager ? 'img' : Pic;
  return (
    <figure className={`shot ${className}`}>
      <Img src={src(id)} srcSet={srcSet(id)} sizes={sizes} alt={p.alt} width={1600} height={Math.round(1600 / p.ratio)} style={{ aspectRatio: p.ratio }} />
      <figcaption>{caption && <span>{caption} </span>}<span className="credit">Photo: {p.credit}</span></figcaption>
    </figure>
  );
}

/** One layer in a stack. The whole strip is the button, and the layer grows to show what is inside it. */
export function Layer({ open, onToggle, head, children, id }: { open: boolean; onToggle: () => void; head: ReactNode; children: ReactNode; id?: string }) {
  const auto = useId(), panel = `${auto}p`;
  return (
    <li className={`layer ${open ? 'is-open' : ''}`} id={id}>
      <h3><button type="button" aria-expanded={open} aria-controls={panel} onClick={onToggle}>{head}<svg className="layer-x" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12H21" /><path className="v" d="M12 3V21" /></svg></button></h3>
      <div className="layer-body" id={panel} inert={!open}><div>{children}</div></div>
    </li>
  );
}
