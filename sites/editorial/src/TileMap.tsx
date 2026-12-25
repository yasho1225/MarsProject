import { useState } from 'react';
import { ambassadors } from '../../shared/content';

/** Each state is one tile, so a small state reads as clearly as a large one. */
const grid = `
ON:8,0
AK:0,0 ME:11,0
VT:10,1 NH:11,1
WA:1,2 ID:2,2 MT:3,2 ND:4,2 MN:5,2 IL:6,2 WI:7,2 MI:8,2 NY:9,2 RI:10,2 MA:11,2
OR:1,3 NV:2,3 WY:3,3 SD:4,3 IA:5,3 IN:6,3 OH:7,3 PA:8,3 NJ:9,3 CT:10,3
CA:1,4 UT:2,4 CO:3,4 NE:4,4 MO:5,4 KY:6,4 WV:7,4 VA:8,4 MD:9,4 DE:10,4
AZ:2,5 NM:3,5 KS:4,5 AR:5,5 TN:6,5 NC:7,5 SC:8,5
OK:4,6 LA:5,6 MS:6,6 AL:7,6 GA:8,6
HI:0,7 TX:4,7 FL:9,7`.trim().split(/\s+/).map((t) => { const [c, p] = t.split(':'); const [x, y] = p.split(',').map(Number); return { c, x, y }; });

export function TileMap() {
  const [on, setOn] = useState('GA');
  const a = ambassadors.find((x) => x.code === on)!;
  return (
    <figure className="map">
      <div className="map-grid" role="group" aria-label="Ambassadors by place">
        {grid.map(({ c, x, y }) => {
          const h = ambassadors.find((z) => z.code === c), at = { gridColumn: x + 1, gridRow: y + 1 };
          return h
            ? <button key={c} style={at} className={`t t${h.people.length}`} aria-pressed={on === c} onClick={() => setOn(c)} onPointerEnter={(e) => e.pointerType === 'mouse' && setOn(c)}>{c}<span className="sr"> {h.place}, {h.people.length} {h.people.length === 1 ? 'ambassador' : 'ambassadors'}</span></button>
            : <span key={c} style={at} className="t" aria-hidden="true">{c}</span>;
        })}
      </div>
      <figcaption aria-live="polite"><b>{a.place}</b><span>{a.people.join(', ')}</span></figcaption>
      <p className="map-note">Tiles in color have an ambassador named on the team page.</p>
    </figure>
  );
}
