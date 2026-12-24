import { topics } from '../content.js';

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
  [46, 470, -20, 'allium', 1.4], [150, 300, 14, 'cosmos', 1.15], [262, 420, 18, 'daisy', 1.3], [356, 215, -10, 'tulip', .95], [440, 330, 12, 'lavender', 1.1], [530, 165, 8, 'daisy', .8],
  [640, 225, -12, 'poppy', .95, 'coral'], [742, 130, 6, 'cosmos', .72], [850, 190, -8, 'tulip', .85], [950, 125, 10, 'allium', .75],
  [1048, 245, 12, 'daisy', 1], [1150, 330, -12, 'cosmos', 1.15, 'cornflower'], [1262, 235, 10, 'tulip', 1.05], [1352, 400, -14, 'lavender', 1.15], [1496, 335, 20, 'poppy', 2.5]
];
// Garden markers, pushed in among the flowers: x, tilt. Choosing one plants its question at the foot of the big plant.
const tags = [[352, -4], [1190, -3], [892, 3]];
// The end of a page: the same meadow seen from the other side.
export const lateField = field.map(([x, h, lean, kind, size, tint]) => [1600 - x, h, -lean, kind, size, tint]);
/** One poppy, large enough to hold words in its center. */
export const Petals = () => <svg viewBox="-100 -100 200 200" aria-hidden="true">
  {[0, 120, 240].map(r => <g key={r} transform={`rotate(${r})`}><path className="petal" d="M0 4C-74-12-78-92-20-97C-6-101 8-98 20-97C78-92 74-12 0 4Z" fill="#e36f57" /></g>)}
  {[60, 180, 300].map(r => <g key={r} transform={`rotate(${r})`}><path className="petal" d="M0 4C-66-12-68-82-17-86C-6-89 9-88 17-86C68-82 66-12 0 4Z" fill="#f48067" /></g>)}
  {spin(36, i => <><path d="M0-38V-46" stroke="#253122" strokeWidth=".9" /><circle cy={i % 2 ? -47 : -50.5} r="1.6" fill="#253122" /></>)}
  <circle r="41" fill="#253122" />
</svg>;
/** A strip of grass along the ground. */
export const Turf = () => <svg className="turf" viewBox="0 0 1600 60" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
  {Array.from({ length: 156 }, (_, i) => { const x = Math.round(i * 10.4 - 8), h = 22 + (i * 37 % 26), d = (i * 53 % 22) - 11; return <path key={i} d={`M${x - 4} 61Q${x} ${n1(60 - h * .6)} ${x + d} ${60 - h}Q${x + 4} ${60 - h * .5} ${x + 5} 61Z`} fill={i % 3 ? '#437742' : '#7fa37e'} />; })}
</svg>;
/** A meadow for the foot of a section. onPlant: with the garden markers, called with the one chosen. */
export const Meadow = ({ className = '', field: plants = field, fit = 'xMidYMax slice', onPlant }) => <svg className={`meadow ${className}`} viewBox="0 0 1600 640" preserveAspectRatio={fit} aria-hidden={onPlant ? undefined : true}>
  <g className="grass" aria-hidden="true">{Array.from({ length: 90 }, (_, i) => { const x = i * 18, h = 60 + (i * 37 % 70) + Math.abs(x - 800) * .09, d = (i * 53 % 50) - 25; return <path key={i} d={`M${x - 5} 640Q${x} ${n1(640 - h * .6)} ${x + d} ${n1(640 - h)}Q${x + 5} ${n1(640 - h * .5)} ${x + 6} 640Z`} fill={i % 3 ? '#437742' : '#7fa37e'} />; })}</g>
  {plants.map(([x, h, lean, kind, size, tint], i) => <Plant key={i} x={x} base={645} h={h} lean={lean} kind={kind} tint={tint} size={size} leaves={h > 260 ? 4 : 2} green={i % 3 ? '#437742' : '#345532'} width={h > 300 ? 6 : 4.5} />)}
  {onPlant && <g className="tags">{topics.map(({ name }, i) => { const [x, tilt] = tags[i], w = name.length * 12.4 + 34; return <a key={name} href="#start" onClick={() => onPlant(i)} aria-label={`${name}: plant this question`} transform={`translate(${x} 640) rotate(${tilt})`}><rect x={-w / 2} y="-124" width={w} height="130" fill="transparent" /><path d="M-7 10V-60H7V10Z" fill="#253122" /><path className="tag-face" d={`M${-w / 2} -104H${w / 2}V-58H${-w / 2}Z`} fill="#253122" /><text y="-73" textAnchor="middle" fontSize="23" fontWeight="600" fill="#f1f7f8">{name}</text></a>; })}</g>}
</svg>;
