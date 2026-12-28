import { useEffect, useRef, useState, type ReactNode } from 'react';
import { reduced } from '../../shared/smooth';

/**
 * The mentor's pen. Every mark is a drawn shape with uneven pressure, shown left to right as a hand would make it.
 * Marks are in the page from the start. They only hide for a moment when they are about to be drawn.
 */
const shapes: Record<string, [string, string]> = {
  strike: ['0 0 100 24', 'M0 15.2C14 12 33 9.6 52 7.9C70 6.3 86 4.6 100 1.6C99 4 97 5.4 94 6.6C78 10.8 60 11.4 43 13.3C27 15.1 12 17.4 1.6 20C.4 18.6 0 17 0 15.2Z'],
  under: ['0 0 200 14', 'M1 7.6C38 3.6 92 2 199 4.4C180 5.6 150 5.7 122 6.6C96 7.5 78 8.8 66 11.2C84 9.6 116 9.1 142 9.8C108 10.6 70 11 44 13.6C52 10.4 62 8 74 6.7C50 7.4 22 8.8 2 10.4Z'],
  caret: ['0 0 40 34', 'M1 31.6C7 22 13.4 11.4 19.6 .6C20.4 .2 21.2 .6 21.8 1.6C26 12.6 32 22.6 39 32C36.8 32.8 35 32 33.4 30.2C28 22.8 23.6 15 20.4 7C15.6 15.8 10.4 24 5 32.4C3.2 33.4 1.8 33 1 31.6Z'],
  loop: ['0 0 200 80', 'M30 17C70 -1 150 -3 184 20C207 38 190 66 140 74C90 82 24 78 8 54C-4 32 26 12 76 6C104 2.6 134 4 150 9C120 7 84 8 58 14C24 22 6 38 14 52C26 71 92 76 138 69C184 61 198 40 178 25C150 6 78 6 32 21C30 20.6 29.4 18 30 17Z'],
};
export function Mark({ kind, className = '' }: { kind: keyof typeof shapes; className?: string }) {
  const [box, d] = shapes[kind];
  return <svg className={`mark mark-${kind} ${className}`} viewBox={box} preserveAspectRatio="none" aria-hidden="true"><path d={d} /></svg>;
}

/** Text the mentor crossed out. Screen readers get the corrected sentence from the parent instead. */
export const Cut = ({ children }: { children: ReactNode }) => <span className="cut">{children}<Mark kind="strike" /></span>;
export const Hand = ({ children, className = '' }: { children: ReactNode; className?: string }) => <span className={`hand ${className}`}>{children}</span>;

/** Adds `is-inked` once the block is well inside the screen, so its marks are drawn while you look at them. */
export function useInk<T extends HTMLElement>(key?: unknown, at = 0.3) {
  const el = useRef<T>(null), [ink, setInk] = useState<'' | 'is-dry' | 'is-inked'>('');
  useEffect(() => {
    if (reduced()) return;
    const n = el.current!, r = n.getBoundingClientRect();
    if (r.bottom < 0) return;
    setInk('is-dry');
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting || e.boundingClientRect.top < 0) { io.disconnect(); setInk('is-inked'); } }, { rootMargin: `0px 0px -${at * 100}% 0px` });
    const id = setTimeout(() => io.observe(n), 60);
    return () => { clearTimeout(id); io.disconnect(); };
  }, [key, at]);
  return [el, ink] as const;
}
