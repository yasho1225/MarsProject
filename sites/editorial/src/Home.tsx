import { useRef, useState } from 'react';
import { gsap } from 'gsap';
import { fields, figures, forms, formats, mentors, program, programs, roles, type FieldId, type ProgramId } from '../../shared/content';
import { Link } from '../../shared/router';
import { reduced } from '../../shared/smooth';
import { Bands, shares, useIso, work, workOf } from './bands';
import { Shift } from './Shift';
import { TileMap } from './TileMap';

const wants: Record<ProgramId, string> = { intro: 'learn how research works', fair: 'enter a science fair', journal: 'write a research paper' };
const short: Record<ProgramId, string> = { intro: 'Learn the basics', fair: 'Enter a fair', journal: 'Write a paper' };

function Sentence() {
  const [id, setId] = useState<ProgramId>('fair');
  const [wk, setWk] = useState(0);
  const slot = useRef<HTMLSpanElement>(null);
  const p = program(id);
  const pick = (next: ProgramId) => { setId(next); setWk(0); };
  const once = useRef(true);
  useIso(() => {
    if (reduced() || !slot.current) return;
    // The phrase is set wide, then settles to its working width.
    const el = slot.current, d = once.current ? 1.1 : 0.55; once.current = false;
    const tw = gsap.fromTo(el, { fontStretch: '125%', clipPath: 'inset(-5% 100% -12% 0)' }, { fontStretch: '75%', clipPath: 'inset(-5% -1% -12% 0)', duration: d, ease: 'power3.out', clearProps: 'all' });
    return () => { tw.kill(); };
  }, [id]);
  const rows = shares(id), week = p.weeks[wk];
  const labels = work.map((w, k) => {
    // Label each band where it is widest, and only where the name fits.
    let best = 0; rows.forEach((r, i) => { if (r[k] > rows[best][k] + 0.001) best = i; });
    const top = rows[best].slice(0, k).reduce((a, b) => a + b, 0);
    return { w, x: ((best + 0.5) / rows.length) * 100, y: (top + rows[best][k] / 2) * 100, on: rows[best][k] > 0.2 };
  });
  return (
    <section className="top">
      <div className="top-say">
        <h1 tabIndex={-1}>Project MARS pairs high school students with research mentors. It’s online, and <span className="nb">one-on-one</span> mentoring is free.</h1>
        <p className="top-big">I’m in high school and I want to <span ref={slot} className="slot">{wants[id]}.</span></p>
        <div className="top-row">
          <div role="group" aria-label="What do you want to do?" className="pick">
            {programs.map((x) => <button key={x.id} aria-pressed={x.id === id} onClick={() => pick(x.id)}>{short[x.id]}</button>)}
          </div>
          <div className="top-act"><Link to="programs" sub={id} className="go go-line">Read the plan</Link><a href={forms.student} className="go">Apply as a student</a></div>
        </div>
      </div>
      <div className="plot">
        <p className="plot-name"><b>{p.name}</b> {p.weeks.length ? p.length : 'The research process, in order. This course has no published week plan.'}</p>
        <div className="plot-box">
          <Bands id={id} />
          {labels.map((l) => l.on && <span key={l.w.id + id} className="plot-lab" style={{ left: `${l.x}%`, top: `${l.y}%`, color: l.w.ink }}>{l.w.name}</span>)}
          {week && <div className="plot-cur" style={{ left: `${(wk / p.weeks.length) * 100}%`, width: `${100 / p.weeks.length}%` }} aria-hidden="true" />}
        </div>
        {p.weeks.length > 0 && (
          <div className="plot-weeks" role="group" aria-label="Choose a week">
            {p.weeks.map((w, i) => <button key={w.label} aria-pressed={i === wk} onClick={() => setWk(i)} onPointerEnter={(e) => e.pointerType === 'mouse' && setWk(i)}><span className={i ? 'sr' : 'wk1'}>Week </span>{w.label.replace(/Weeks? /, '').replace(' and ', '–')}</button>)}
          </div>
        )}
        <p className="plot-text" aria-live="polite">{week ? <><b>{week.title}.</b> {week.text}{week.optional ? ' Optional.' : ''}</> : <><b>{p.forWhom}.</b> {p.line}</>}</p>
      </div>
    </section>
  );
}

function What() {
  const root = useRef<HTMLElement>(null);
  useIso(() => {
    if (reduced()) return;
    if (innerWidth < 900) return;
    const c = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.num').forEach((n) => gsap.fromTo(n, { fontStretch: '125%', letterSpacing: '0em' }, { fontStretch: '75%', letterSpacing: '-.045em', ease: 'none', scrollTrigger: { trigger: n, start: 'top 98%', end: 'top 45%', scrub: true } }));
    }, root);
    return () => c.revert();
  }, []);
  return (
    <section className="what" ref={root}>
      <div className="what-text">
        <h2>Run by students, for students</h2>
        <p>The Medical Association of Research and Science began with a group of high schoolers in Cumming, Georgia. They loved scientific inquiry, and set out to give other students the same start: a mentor, a method and a real project.</p>
        <p><Link to="about" className="in">How the organization works</Link></p>
      </div>
      <dl className="what-nums">{figures.map((f) => <div key={f.label}><dt>{f.label}</dt><dd className="num">{f.value}{f.value === 32 ? '' : '+'}</dd></div>)}</dl>
      <TileMap />
    </section>
  );
}

const seats = ['You', 'Student', 'Student', 'Student', 'Mentor'];
function Formats() {
  const [f, setF] = useState<'one' | 'pod'>('one');
  const fmt = formats.find((x) => x.id === f)!;
  // Five seats at one table. In a one-on-one the three middle seats close up and the other two widen to fill the room.
  return (
    <section className={`fmt fmt-${f}`}>
      <div className="fmt-side">
        <h2>Work alone with a mentor, or together in a pod</h2>
        <div role="group" aria-label="Mentoring format" className="pick">{formats.map((x) => <button key={x.id} aria-pressed={x.id === f} onClick={() => setF(x.id as 'one' | 'pod')}>{x.name}</button>)}</div>
        <div className="fmt-text" aria-live="polite"><p className="fmt-line">{fmt.line}</p><ul>{fmt.points.map((x) => <li key={x}>{x}</li>)}</ul></div>
      </div>
      <div className="table" role="img" aria-label={f === 'one' ? 'You and a mentor, sharing your project' : 'You, other students and a mentor, sharing one project'}>
        <div className="seats">{seats.map((n, i) => <div key={i} className={`seat ${i === 0 ? 'is-you' : i === 4 ? 'is-mentor' : 'is-more'}`}><span>{n}</span></div>)}</div>
        <p className="slab">{f === 'one' ? 'Your project' : 'One shared project'}</p>
      </div>
    </section>
  );
}

export const fieldColor: Record<FieldId, string> = { neuro: '#2a45b8', cancer: '#d03a24', molecular: '#1e6b52', equity: '#f2936b', environment: '#5b9fc9', physics: '#f6c445' };
const shortField: Record<FieldId, string> = { neuro: 'Neuroscience', cancer: 'Cancer', molecular: 'Molecular biology', equity: 'Public health', environment: 'Environment', physics: 'Physics and policy' };
export function Matrix() {
  const [f, setF] = useState<FieldId | null>(null);
  const body = useRef<HTMLTableSectionElement>(null);
  const tops = useRef(new Map<string, number>());
  const list = f ? [...mentors].sort((a, b) => Number(b.fields.includes(f)) - Number(a.fields.includes(f))) : mentors;
  const choose = (x: FieldId) => { body.current?.querySelectorAll('tr').forEach((r) => tops.current.set(r.dataset.k!, r.offsetTop)); setF(f === x ? null : x); };
  useIso(() => {
    // Rows travel to their new place, so you can follow who moved.
    if (reduced()) return;
    body.current?.querySelectorAll('tr').forEach((r) => { const was = tops.current.get(r.dataset.k!); if (was !== undefined && was !== r.offsetTop) gsap.fromTo(r, { y: was - r.offsetTop }, { y: 0, duration: 0.5, ease: 'power3.inOut', clearProps: 'transform' }); });
    tops.current.clear();
  }, [f]);
  return (
    <div className="mx-wrap">
      <table className={`mx ${f ? 'is-picked' : ''}`}>
        <caption className="sr">Mentors and the fields each one works in. Choose a field to bring its mentors to the top.</caption>
        <thead><tr><td />{fields.map((x) => <th key={x.id} scope="col" aria-sort={f === x.id ? 'descending' : undefined}><button aria-pressed={f === x.id} onClick={() => choose(x.id)}><span>{shortField[x.id]}</span></button></th>)}</tr></thead>
        <tbody ref={body}>
          {list.map((m) => (
            <tr key={m.name} data-k={m.name} className={f && !m.fields.includes(f) ? 'is-dim' : ''}>
              <th scope="row"><Link to="mentors" sub={m.name.split(' ')[0].toLowerCase()}>{m.name}</Link></th>
              {fields.map((x) => <td key={x.id} className={f === x.id ? 'is-col' : ''}>{m.fields.includes(x.id) ? <i><span className="sr">Yes</span></i> : <span className="sr">No</span>}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** On a phone the grid would be too tight to read, so a field opens its own short list. */
function FieldList() {
  const [f, setF] = useState<FieldId>('neuro');
  const list = mentors.filter((m) => m.fields.includes(f));
  return (
    <div className="fl">
      <div role="group" aria-label="Research fields" className="fl-pick">{fields.map((x) => <button key={x.id} aria-pressed={f === x.id} onClick={() => setF(x.id)}>{shortField[x.id]}</button>)}</div>
      <ul aria-live="polite">{list.map((m) => <li key={m.name}><Link to="mentors" sub={m.name.split(' ')[0].toLowerCase()}><b>{m.name}</b><span>{m.areas}</span></Link></li>)}</ul>
    </div>
  );
}

const path: [string, string, string][] = [
  ['Apply', 'Fill in the student form. It asks what you want to study, when you are free, and which mentor you would like.', 'ask'],
  ['Get matched', 'Project MARS pairs you with a mentor by availability. If yours is full, you can wait or start with someone else.', 'read'],
  ['Reply in 48 hours', 'Your mentor emails first. Answer within two days, or your place may go to someone else.', 'design'],
  ['Do the research', 'Meet online when it suits you both. Hear from guest speakers every month.', 'collect'],
  ['Hand in your work', 'Finish with an abstract, a research paper and a talk at the virtual symposium.', 'write'],
];
function Path() {
  const root = useRef<HTMLElement>(null);
  useIso(() => {
    const mm = gsap.matchMedia();
    mm.add('(min-width: 900px) and (prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo('.stp-bar', { scaleY: 0.12 }, { scaleY: 1, ease: 'power1.out', stagger: 0.16, scrollTrigger: { trigger: '.stp', start: 'top 82%', end: 'top 22%', scrub: 0.3 } });
    }, root);
    return () => mm.revert();
  }, []);
  return (
    <section className="pathway" ref={root}>
      <h2>From application to symposium</h2>
      <ol className="stp">
        {path.map(([t, d, w], i) => { const c = workOf(w as 'ask'); return (
          <li key={t} style={{ '--h': i + 1, '--c': c.color, '--k': c.ink } as React.CSSProperties}><div className="stp-text"><h3>{t}</h3><p>{d}</p></div><div className="stp-bar" aria-hidden="true" /></li>
        ); })}
      </ol>
    </section>
  );
}

const roleTint = ['#f6c445', '#f2936b', '#b5d6ec', '#1e6b52', '#2a45b8'];
function Index() {
  return (
    <section className="idx">
      <h2>Take part</h2>
      <ul>
        {roles.map((r, i) => (
          <li key={r.id}><Link to="join" sub={r.id} style={{ '--c': roleTint[i], '--k': i > 2 ? '#fff' : '#12161c' } as React.CSSProperties}><span className="idx-verb">{r.verb}</span><span className="idx-line">{r.line}</span></Link></li>
        ))}
      </ul>
    </section>
  );
}

function Turn() {
  const root = useRef<HTMLElement>(null);
  useIso(() => {
    if (reduced()) return;
    const c = gsap.context(() => {
      gsap.fromTo('.turn-big', { fontStretch: '75%' }, { fontStretch: '125%', ease: 'none', scrollTrigger: { trigger: root.current, start: 'top 85%', end: 'center 55%', scrub: true } });
    }, root);
    return () => c.revert();
  }, []);
  return (
    <section className="turn" ref={root}>
      <h2 className="turn-big">Your turn</h2>
      <div className="turn-row">
        <p>The student form asks what you want to study, when you are free and which mentor you would like. Read it first if you want to; nothing is sent until you press submit.</p>
        <div className="top-act"><a href={forms.student} className="go">Apply as a student</a><Link to="join" sub="student" className="go go-line">See what it asks</Link></div>
      </div>
    </section>
  );
}

export function Home() {
  return (
    <>
      <Sentence />
      <What />
      <Shift />
      <Formats />
      <section className="who"><div className="who-head"><h2>Nine mentors, six fields</h2><p>Pick a field to see who works in it. Open a name to read what they have studied.</p></div><Matrix /><FieldList /></section>
      <Path />
      <Index />
      <Turn />
    </>
  );
}
