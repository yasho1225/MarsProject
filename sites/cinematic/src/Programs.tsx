import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { formats, forms, outputs, programs, speakers, type ProgramId } from '../../shared/content';
import { Link, useRouter } from '../../shared/router';
import { reduced } from '../../shared/smooth';
import { useIso } from './Home';
import { slides, src, srcSet } from './slides';

const art = { intro: slides.pineWhole, fair: slides.pineCambium, journal: slides.pineCork };

function Tray({ id }: { id: ProgramId }) {
  const p = programs.find((x) => x.id === id)!;
  const box = useRef<HTMLOListElement>(null);
  const [ends, setEnds] = useState([true, false]);
  const read = () => { const b = box.current; if (b) setEnds([b.scrollLeft < 8, b.scrollLeft + b.clientWidth > b.scrollWidth - 8]); };
  useEffect(() => { box.current?.scrollTo({ left: 0 }); read(); }, [id]);
  useIso(() => {
    if (reduced()) return;
    const c = gsap.context(() => { gsap.from('.wk', { x: 140, rotate: 1.6, duration: 0.8, stagger: 0.05, ease: 'power3.out', scrollTrigger: { trigger: box.current, start: 'top 85%' } }); }, box);
    return () => c.revert();
  }, [id]);
  const move = (d: number) => box.current?.scrollBy({ left: d * (box.current.querySelector('li')!.clientWidth + 14), behavior: reduced() ? 'auto' : 'smooth' });
  return (
    <section className="tray" aria-labelledby="tray-h">
      <div className="tray-head"><h2 id="tray-h">Week by week</h2>
        <div><button className="step" disabled={ends[0]} onClick={() => move(-1)}>Earlier</button><button className="step" disabled={ends[1]} onClick={() => move(1)}>Later</button></div></div>
      <ol ref={box} onScroll={read} tabIndex={0} aria-label={`${p.name} schedule, scrolls sideways`}>
        {p.weeks.map((w) => (
          <li key={w.label} className={`wk ${w.optional ? 'is-opt' : ''}`}><p className="wk-tag">{w.label}{w.optional && <span>Optional</span>}</p><div><h3>{w.title}</h3><p>{w.text}</p></div></li>
        ))}
      </ol>
      {p.extra && <p className="tray-extra">{p.extra}</p>}
    </section>
  );
}

export function Programs() {
  const { loc, go } = useRouter();
  const id = (programs.some((p) => p.id === loc.sub) ? loc.sub : 'intro') as ProgramId;
  const p = programs.find((x) => x.id === id)!;
  return (
    <>
      <section className={`ph ph-${id}`}>
        <div className="ph-text">
          <h1 tabIndex={-1}>Programs</h1>
          <div className="ph-tabs" role="group" aria-label="Choose a program">
            {programs.map((x) => <button key={x.id} aria-pressed={x.id === id} onClick={() => go('programs', x.id)}>{x.name}</button>)}
          </div>
        </div>
        <div className="ph-lens" aria-hidden="true">{programs.map((x) => <img key={x.id} className={x.id === id ? 'is-on' : ''} src={src(art[x.id])} srcSet={srcSet(art[x.id])} sizes="(max-width: 899px) 132vw, 68vw" alt="" width={1500} height={846} style={{ objectPosition: `${art[x.id].x * 100}% 50%` }} />)}</div>
      </section>
      <section className="pi" key={id} aria-live="polite">
        <p className="lead">{p.intro}</p>
        <div className="pi-facts">
          <dl><div><dt>Best if</dt><dd>{p.forWhom}</dd></div><div><dt>Length</dt><dd>{p.weeks.length ? p.length : 'Ask when you apply. No fixed length is published.'}</dd></div><div><dt>Where</dt><dd>Online, from home</dd></div></dl>
          <div><h2>What you practice</h2><ul className="pi-learn">{p.learn.map((l) => <li key={l}>{l}</li>)}</ul></div>
        </div>
      </section>
      {p.weeks.length > 0 && <Tray id={id} key={'t' + id} />}
      <section className="same">
        <h2>The same in every program</h2>
        <div className="same-grid">
          <div className="same-fmt">
            {formats.map((f) => <div key={f.id}><h3>{f.name}</h3><p>{f.line}</p><ul>{f.points.map((x) => <li key={x}>{x}</li>)}</ul></div>)}
          </div>
          <div className="same-side">
            <h3>What you hand in</h3><ul>{outputs.map((o) => <li key={o.name}><b>{o.name}</b> {o.text}</li>)}</ul>
            <h3>Guest speakers</h3><p>{speakers}</p>
          </div>
        </div>
        <div className="acts"><a className="btn btn-dye" href={forms.student}>Apply as a student</a><Link to="join" sub="student" className="btn btn-line">See what the form asks</Link></div>
      </section>
    </>
  );
}
