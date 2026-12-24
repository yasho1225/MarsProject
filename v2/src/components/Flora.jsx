/* Every plant on the site, drawn in code. A plant is a stem, some leaves and a bloom.
   Parts marked `sprout` scale from their own base, so grow() in motion.js can open them. */
const spin = (n, draw) => Array.from({ length: n }, (_, i) => <g key={i} transform={`rotate(${(i * 360 / n).toFixed(1)})`}>{draw(i)}</g>);
const n1 = v => Number(v.toFixed(1));

export const blooms = {
  daisy: ([a, b, c]) => <>{spin(17, i => <path fill={i % 3 ? a : b} d="M0 0C-9-18-8-48 0-56C8-48 9-18 0 0Z" />)}<circle r="15" fill={c} />{spin(9, () => <circle cy="-9" r="1.8" fill="#253122" opacity=".5" />)}</>,
  poppy: ([a, b, c]) => <>{spin(3, () => <path fill={b} d="M0 4C-52-8-54-66-14-68C-4-72 6-70 14-68C54-66 52-8 0 4Z" />)}<g transform="rotate(60)">{spin(3, () => <path fill={a} d="M0 4C-44-8-46-54-12-57C-4-60 6-59 12-57C46-54 44-8 0 4Z" />)}</g><circle r="11" fill={c} />{spin(15, i => <><path d="M0-10V-19" stroke={c} strokeWidth="1.6" /><circle cy={i % 2 ? -21 : -25} r="2.6" fill={c} /></>)}</>,
  cosmos: ([a, b, c]) => <>{spin(8, i => <path fill={i % 2 ? a : b} d="M0 0C-17-16-23-46-15-59L-6-54 0-61 6-54 15-59C23-46 17-16 0 0Z" />)}<circle r="10" fill={c} />{spin(8, () => <circle cy="-11" r="2" fill={c} />)}</>,
  tulip: ([a, b]) => <><path fill={b} d="M0 6C-42 2-46-46-32-82C-16-70-4-48 0-30C4-48 16-70 32-82C46-46 42 2 0 6Z" /><path fill={a} d="M0 6C-28-6-26-62 0-90C26-62 28-6 0 6Z" /></>,
  allium: ([a, b]) => <>{Array.from({ length: 64 }, (_, i) => { const r = 62 * Math.sqrt((i + .5) / 64), t = i * 2.39996, x = n1(r * Math.cos(t)), y = n1(r * Math.sin(t)); return <g key={i}><path d={`M0 0L${x} ${y}`} stroke={b} strokeWidth="1" opacity=".55" /><circle cx={x} cy={y} r={i % 3 ? 4.6 : 6} fill={i % 3 ? a : b} /></g>; })}</>,
  lavender: ([a, b]) => <>{Array.from({ length: 11 }, (_, i) => { const y = 30 - i * 14, s = 1 - i * .06; return <g key={i} transform={`translate(0 ${y}) scale(${n1(s * 10) / 10})`}><ellipse cx="-9" rx="11" ry="6.5" transform="rotate(28)" fill={i % 2 ? a : b} /><ellipse cx="9" rx="11" ry="6.5" transform="rotate(-28)" fill={i % 2 ? b : a} /></g>; })}<ellipse cy="-126" rx="5" ry="8" fill={a} /></>
};
export const colors = {
  daisy: ['#ffffff', '#f1f7f8', '#f48067'], poppy: ['#f48067', '#e36f57', '#253122'], cosmos: ['#f48067', '#e36f57', '#253122'],
  tulip: ['#f48067', '#e36f57'], allium: ['#f48067', '#e36f57'], lavender: ['#ffffff', '#f1f7f8'], cornflower: ['#ffffff', '#f1f7f8', '#437742'], coral: ['#ffffff', '#f1f7f8', '#253122']
};
export const leaf = 'M0 0C16-18 48-22 72-2C50 16 20 16 0 0Z';

// How far each bloom reaches above and beside the tip of its stem.
const reach = { daisy: [58, 58], poppy: [70, 70], cosmos: [63, 63], tulip: [90, 42], allium: [70, 70], lavender: [136, 22] };

/** x: where it stands; h: height; lean: how far the tip drifts sideways. */
export function Plant({ x = 0, base = 0, h = 300, lean = 0, kind = 'daisy', tint = kind, size = 1, leaves = 3, green = '#437742', width = 5, leafScale = 1, id }) {
  const p = [[x, base], [x, base - h * .4], [x + lean * .2, base - h * .7], [x + lean, base - h]];
  const at = t => [0, 1].map(k => (1 - t) ** 3 * p[0][k] + 3 * (1 - t) ** 2 * t * p[1][k] + 3 * (1 - t) * t * t * p[2][k] + t ** 3 * p[3][k]);
  const [up, wide] = reach[kind];
  return <g className="plant" id={id} data-x={n1(x + lean)} data-top={n1(base - h - up * size)} data-wide={n1(Math.max(wide * size, 30))}>
    <path className="stem" pathLength="1000" d={`M${p[0]}C${p[1].map(n1)} ${p[2].map(n1)} ${p[3].map(n1)}`} fill="none" stroke={green} strokeWidth={width} strokeLinecap="round" />
    {Array.from({ length: leaves }, (_, i) => { const t = .16 + i * .6 / leaves, [lx, ly] = at(t), left = i % 2, s = (1.15 - t * .7) * Math.max(.55, Math.min(1.15, h / 330)) * leafScale; return <g key={i} transform={`translate(${n1(lx)} ${n1(ly)}) scale(${left ? -n1(s * 10) / 10 : n1(s * 10) / 10} ${n1(s * 10) / 10}) rotate(${-38 + i * 5})`}><g className="sprout"><path d={leaf} fill={i % 2 ? green : '#5f8f5e'} /><path d="M4-1C24-4 46-4 66-2" stroke="#253122" strokeWidth="1.2" fill="none" opacity=".35" /></g></g>; })}
    {size > 0 && <g transform={`translate(${n1(p[3][0])} ${n1(p[3][1])}) rotate(${n1(lean / 6)}) scale(${size})`}><g className="sprout bloom">{blooms[kind](colors[tint])}</g></g>}
  </g>;
}

const field = [
  [40, 500, -26, 'allium', 1.35], [128, 330, 16, 'poppy', 1.1], [205, 470, 24, 'cosmos', 1.25], [282, 250, -10, 'daisy', 1], [345, 370, 18, 'lavender', 1.15], [420, 205, -14, 'poppy', .95, 'coral'], [492, 285, 14, 'allium', .85], [560, 170, 8, 'cosmos', .8],
  [632, 225, -12, 'tulip', .8], [702, 130, 6, 'daisy', .72], [770, 185, -8, 'lavender', .75], [842, 120, 8, 'poppy', .7], [908, 200, 12, 'cosmos', .78, 'cornflower'], [975, 150, -6, 'tulip', .72], [1040, 240, 12, 'daisy', .9], [1108, 180, -10, 'allium', .72],
  [1176, 300, 14, 'poppy', 1], [1245, 215, -8, 'lavender', .95], [1318, 390, -22, 'cosmos', 1.15], [1392, 270, 12, 'tulip', 1.15], [1468, 480, -24, 'daisy', 1.35], [1560, 380, 10, 'allium', 1.25]
];
// The same garden, later on: it stands along the foot of the closing section, tallest at the right.
export const lateField = [
  [36, 150, -8, 'lavender', .8], [112, 205, 12, 'daisy', .85], [196, 120, -8, 'tulip', .75], [276, 185, 10, 'cosmos', .85, 'cornflower'], [352, 95, 6, 'daisy', .62], [430, 160, -10, 'allium', .8], [520, 225, 12, 'poppy', .95, 'coral'], [604, 130, -6, 'lavender', .72], [684, 190, 10, 'cosmos', .9], [764, 110, -8, 'tulip', .72], [846, 215, 14, 'daisy', .95],
  [930, 145, -8, 'poppy', .78], [1006, 240, 12, 'allium', .95], [1084, 165, -10, 'cosmos', .82, 'cornflower'], [1156, 280, -14, 'tulip', 1.05], [1232, 180, 10, 'daisy', .85], [1330, 318, 22, 'poppy', 1.7], [1424, 215, -8, 'lavender', .95], [1492, 300, 10, 'cosmos', 1.05], [1566, 170, -8, 'allium', .85]
];
// Three large flowers, one for each question on the programs page, cut off by the footer.
export const threeField = [[690, 268, -20, 'allium', 2.3], [1040, 200, 14, 'poppy', 2.4], [1370, 225, 18, 'tulip', 2.2]];
/** A meadow for the foot of a section. */
export const Meadow = ({ className = '', field: plants = field, fit = 'xMidYMax slice' }) => <svg className={`meadow ${className}`} viewBox="0 0 1600 640" preserveAspectRatio={fit} aria-hidden="true">
  <g className="grass">{Array.from({ length: 90 }, (_, i) => { const x = i * 18, h = 60 + (i * 37 % 70) + Math.abs(x - 800) * .09, d = (i * 53 % 50) - 25; return <path key={i} d={`M${x - 5} 640Q${x} ${n1(640 - h * .6)} ${x + d} ${n1(640 - h)}Q${x + 5} ${n1(640 - h * .5)} ${x + 6} 640Z`} fill={i % 3 ? '#437742' : '#7fa37e'} />; })}</g>
  {plants.map(([x, h, lean, kind, size, tint], i) => <Plant key={i} x={x} base={645} h={h} lean={lean} kind={kind} tint={tint} size={size} leaves={h > 260 ? 4 : 2} green={i % 3 ? '#437742' : '#345532'} width={h > 300 ? 6 : 4.5} />)}
</svg>;
