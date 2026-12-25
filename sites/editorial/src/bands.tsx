import { useEffect, useLayoutEffect, useMemo, useRef } from 'react';
import { gsap } from 'gsap';
import { program, type ProgramId, type Work } from '../../shared/content';
import { reduced } from '../../shared/smooth';

export const useIso = typeof window === 'undefined' ? useEffect : useLayoutEffect;
/** The visual language of this site: six kinds of research work, one colour each, everywhere they appear. */
export const work: { id: Work; name: string; color: string; ink: string }[] = [
  { id: 'ask', name: 'Ask', color: '#f6c445', ink: '#12161c' },
  { id: 'read', name: 'Read', color: '#f2936b', ink: '#12161c' },
  { id: 'design', name: 'Design', color: '#d03a24', ink: '#fff' },
  { id: 'collect', name: 'Collect', color: '#1e6b52', ink: '#fff' },
  { id: 'write', name: 'Write', color: '#2a45b8', ink: '#fff' },
  { id: 'present', name: 'Present', color: '#b5d6ec', ink: '#12161c' },
];
export const workOf = (id: Work) => work.find((w) => w.id === id)!;

/** Share of each kind of work per week, straight from the published schedule. */
export function shares(id: ProgramId): number[][] {
  const { weeks } = program(id);
  // The introductory course has no published schedule, so its drawing shows the order of the process, not time.
  if (!weeks.length) return Array.from({ length: 7 }, (_, x) => work.map((_, i) => { const d = Math.abs(i - (x / 6) * 5); return Math.max(0, 1 - d * 0.72); })).map(norm);
  return weeks.map((w) => norm(work.map((k) => w.work[k.id] ?? 0)));
}
const norm = (r: number[]) => { const s = r.reduce((a, b) => a + b, 0) || 1; return r.map((v) => v / s); };

/** Stacked band outlines. Points sit at week centres and are joined with level-tangent curves, so no share is ever overshot. */
export function outlines(rows: number[][], W: number, H: number, vertical = false) {
  const n = rows.length, long = vertical ? H : W, wide = vertical ? W : H;
  const at = rows.map((_, i) => ((i + 0.5) / n) * long);
  const cum = rows.map((r) => { let s = 0; return [0, ...r.map((v) => (s += v) * wide)]; });
  const P = (l: number, w: number) => (vertical ? `${w.toFixed(1)},${l.toFixed(1)}` : `${l.toFixed(1)},${w.toFixed(1)}`);
  const line = (k: number) => {
    let d = P(0, cum[0][k]) + `L${P(at[0], cum[0][k])}`;
    for (let i = 1; i < n; i++) { const m = (at[i - 1] + at[i]) / 2; d += `C${P(m, cum[i - 1][k])} ${P(m, cum[i][k])} ${P(at[i], cum[i][k])}`; }
    return d + `L${P(long, cum[n - 1][k])}`;
  };
  // Each band is drawn from its own top edge to the far side, so later bands cover it and no hairline gaps show.
  return work.map((_, k) => `M${line(k)}L${P(long, wide)}L${P(0, wide)}Z`);
}
export function resample(rows: number[][], n: number) {
  return Array.from({ length: n }, (_, i) => {
    const x = n === 1 ? 0 : (i / (n - 1)) * (rows.length - 1), a = Math.floor(x), b = Math.min(rows.length - 1, a + 1), f = x - a;
    return rows[a].map((v, k) => v + (rows[b][k] - v) * f);
  });
}

/** Horizontal bands that pour from one program into the next, left to right. */
export function Bands({ id, W = 1200, H = 420, children }: { id: ProgramId; W?: number; H?: number; children?: React.ReactNode }) {
  const root = useRef<SVGSVGElement>(null);
  const N = 7;
  const target = useMemo(() => resample(shares(id), N), [id]);
  const now = useRef(target);
  const first = useRef(true);
  useIso(() => {
    const paths = [...root.current!.querySelectorAll('path')];
    const draw = (r: number[][]) => outlines(r, W, H).forEach((d, i) => paths[i].setAttribute('d', d));
    if (reduced()) { now.current = target; draw(target); return; }
    const from = first.current ? target.map((_, i) => work.map((_, k) => (k === i % 6 ? 1 : 0))) : now.current;
    first.current = false;
    const s = { t: 0 };
    const tw = gsap.to(s, { t: 1, duration: 1.25, ease: 'none', onUpdate: () => {
      now.current = target.map((row, i) => { const l = gsap.utils.clamp(0, 1, s.t * 1.7 - (i / N) * 0.7), e = l < 0.5 ? 8 * l ** 4 : 1 - (-2 * l + 2) ** 4 / 2; return row.map((v, k) => from[i][k] + (v - from[i][k]) * e); });
      draw(now.current);
    } });
    return () => { tw.kill(); };
  }, [target]);
  const init = useMemo(() => outlines(target, W, H), []);
  return <svg ref={root} className="bands" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden="true">{work.map((w, i) => <path key={w.id} d={init[i]} fill={w.color} />)}{children}</svg>;
}
