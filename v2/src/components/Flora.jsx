/* Every plant on the site, drawn in code. A plant is a stem, some leaves and a bloom.
   Parts marked `sprout` scale from their own base, so grow() in motion.js can open them. */
const spin = (n, draw) => Array.from({ length: n }, (_, i) => <g key={i} transform={`rotate(${(i * 360 / n).toFixed(1)})`}>{draw(i)}</g>);
const n1 = v => Number(v.toFixed(1));

export const blooms = {
  daisy: ([a, b, c]) => <>{spin(17, i => <path fill={i % 3 ? a : b} d="M0 0C-9-18-8-48 0-56C8-48 9-18 0 0Z" />)}<circle r="15" fill={c} />{spin(9, () => <circle cy="-9" r="1.8" fill="#253122" opacity=".5" />)}</>,
  poppy: ([a, b, c]) => <>{spin(3, () => <path fill={b} d="M0 4C-52-8-54-66-14-68C-4-72 6-70 14-68C54-66 52-8 0 4Z" />)}<g transform="rotate(60)">{spin(3, () => <path fill={a} d="M0 4C-44-8-46-54-12-57C-4-60 6-59 12-57C46-54 44-8 0 4Z" />)}</g><circle r="11" fill={c} />{spin(15, i => <><path d="M0-10V-19" stroke={c} strokeWidth="1.6" /><circle cy={i % 2 ? -21 : -25} r="2.6" fill={c} /></>)}</>,
  tulip: ([a, b]) => <><path fill={b} d="M0 6C-42 2-46-46-32-82C-16-70-4-48 0-30C4-48 16-70 32-82C46-46 42 2 0 6Z" /><path fill={a} d="M0 6C-28-6-26-62 0-90C26-62 28-6 0 6Z" /></>
};
export const colors = {
  daisy: ['#ffffff', '#f1f7f8', '#f48067'], poppy: ['#f48067', '#e36f57', '#253122'],
  tulip: ['#f48067', '#e36f57']
};
export const leaf = 'M0 0C16-18 48-22 72-2C50 16 20 16 0 0Z';

/** x: where it stands; h: height; lean: how far the tip drifts sideways. */
export function Plant({ x = 0, base = 0, h = 300, lean = 0, kind = 'daisy', tint = kind, size = 1, leaves = 3, green = '#437742', width = 5, leafScale = 1, id }) {
  const p = [[x, base], [x, base - h * .4], [x + lean * .2, base - h * .7], [x + lean, base - h]];
  const at = t => [0, 1].map(k => (1 - t) ** 3 * p[0][k] + 3 * (1 - t) ** 2 * t * p[1][k] + 3 * (1 - t) * t * t * p[2][k] + t ** 3 * p[3][k]);
  return <g className="plant" id={id}>
    <path className="stem" pathLength="1000" d={`M${p[0]}C${p[1].map(n1)} ${p[2].map(n1)} ${p[3].map(n1)}`} fill="none" stroke={green} strokeWidth={width} strokeLinecap="round" />
    {Array.from({ length: leaves }, (_, i) => { const t = .16 + i * .6 / leaves, [lx, ly] = at(t), left = i % 2, s = (1.15 - t * .7) * Math.max(.55, Math.min(1.15, h / 330)) * leafScale; return <g key={i} transform={`translate(${n1(lx)} ${n1(ly)}) scale(${left ? -n1(s * 10) / 10 : n1(s * 10) / 10} ${n1(s * 10) / 10}) rotate(${-38 + i * 5})`}><g className="sprout"><path d={leaf} fill={i % 2 ? green : '#5f8f5e'} /><path d="M4-1C24-4 46-4 66-2" stroke="#253122" strokeWidth="1.2" fill="none" opacity=".35" /></g></g>; })}
    {size > 0 && <g transform={`translate(${n1(p[3][0])} ${n1(p[3][1])}) rotate(${n1(lean / 6)}) scale(${size})`}><g className="sprout bloom">{blooms[kind](colors[tint])}</g></g>}
  </g>;
}
