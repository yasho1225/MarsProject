import { useMemo } from 'react';
import { formats, forms, outputs, programs, speakers, type ProgramId } from '../../shared/content';
import { Link, useRouter } from '../../shared/router';
import { outlines, shares, work, workOf } from './bands';

function Plan({ id }: { id: ProgramId }) {
  const p = programs.find((x) => x.id === id)!;
  const d = useMemo(() => outlines(shares(id), 300, 1000, true), [id]);
  return (
    <section className="plan" aria-labelledby="plan-h">
      <h2 id="plan-h">The plan, week by week</h2>
      <div className="plan-grid">
        <svg viewBox="0 0 300 1000" preserveAspectRatio="none" aria-hidden="true">{work.map((w, i) => <path key={w.id} d={d[i]} fill={w.color} />)}</svg>
        <ol style={{ gridTemplateRows: `repeat(${p.weeks.length},1fr)` }}>
          {p.weeks.map((w) => (
            <li key={w.label}>
              <p className="plan-when">{w.label}{w.optional ? ', optional' : ''}</p>
              <div><h3>{w.title}</h3><p>{w.text}</p>
                <ul className="chips" aria-label="Kinds of work">{(Object.keys(w.work) as (keyof typeof w.work)[]).map((k) => { const c = workOf(k); return <li key={k}><i style={{ background: c.color }} />{c.name}</li>; })}</ul></div>
            </li>
          ))}
        </ol>
      </div>
      {p.extra && <p className="plan-extra">{p.extra}</p>}
    </section>
  );
}

export function Programs() {
  const { loc, go } = useRouter();
  const id = (programs.some((p) => p.id === loc.sub) ? loc.sub : 'fair') as ProgramId;
  const p = programs.find((x) => x.id === id)!;
  return (
    <>
      <section className="cmp">
        <h1 tabIndex={-1}>Three programs, side by side</h1>
        <div className="cmp-grid" role="group" aria-label="Choose a program to read">
          {programs.map((x) => (
            <button key={x.id} aria-pressed={x.id === id} onClick={() => go('programs', x.id)}>
              <span className="cmp-name">{x.name}</span><span>{x.line}</span><span className="cmp-meta">{x.weeks.length ? x.length : 'Ask about length when you apply'}</span>
            </button>
          ))}
        </div>
      </section>
      <section className="det" aria-live="polite">
        <div className="det-l"><h2>{p.name}</h2><p className="det-in">{p.intro}</p><div className="det-go"><a href={forms.student} className="go">Apply as a student</a></div></div>
        <div className="det-r"><h3>You learn</h3><ul>{p.learn.map((l) => <li key={l}>{l}</li>)}</ul></div>
      </section>
      {p.weeks.length > 0 && <Plan id={id} />}
      <section className="all">
        <h2>True of all three</h2>
        <dl>
          <div><dt>Format</dt><dd>{formats.map((f) => <p key={f.id}><b>{f.name}.</b> {f.line}</p>)}</dd></div>
          <div><dt>Place</dt><dd><p>Online, from home. You book sessions when they suit you.</p></dd></div>
          <div><dt>Hand in</dt><dd>{outputs.map((o) => <p key={o.name}><b>{o.name}.</b> {o.text}</p>)}</dd></div>
          <div><dt>Speakers</dt><dd><p>{speakers}</p></dd></div>
        </dl>
        <p><Link to="join" sub="student" className="in">What the student form asks</Link></p>
      </section>
    </>
  );
}
