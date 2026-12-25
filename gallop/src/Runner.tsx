import { animals, type Animal } from './animals';

/** One animal, drawn as a single path. Its feet stand on the bottom edge of the box. */
export function Runner({ name, frame = 0, className = '' }: { name: Animal; frame?: number; className?: string }) {
  return (
    <svg className={`runner ${className}`} data-animal={name} viewBox="-230 -300 460 300" preserveAspectRatio="xMidYMax meet" aria-hidden="true" focusable="false">
      <path fillRule="evenodd" d={animals[name][frame]} />
    </svg>
  );
}

const shown = new WeakMap<Element, number>();
/** Show a frame by number. Any whole or fractional number works; it wraps around. */
export function setFrame(svg: Element, frame: number) {
  if (!Number.isFinite(frame)) return; // not on screen
  const set = animals[(svg as SVGElement).dataset.animal as Animal];
  const i = ((Math.floor(frame) % set.length) + set.length) % set.length;
  if (shown.get(svg) === i) return;
  shown.set(svg, i);
  svg.firstElementChild!.setAttribute('d', set[i]);
}
export const frames = (svg: Element) => animals[(svg as SVGElement).dataset.animal as Animal].length;
