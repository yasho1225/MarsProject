import { useEffect, useRef, useState } from 'react';
import { formats, forms, outputs, programs, speakers, type Program, type ProgramId } from '../../shared/content';
import { Link, useRouter } from '../../shared/router';
import { Hand, Mark, useInk } from './Pen';

/** Which parts of the paper exist after each published week. Taken from the week descriptions in shared/content.ts. */
type Part = 'title' | 'abstract' | 'intro' | 'methods' | 'results' | 'figure' | 'discussion';
const parts: Record<Part, [string, string]> = {
  title: ['Your question', ''],
  abstract: ['Abstract', 'Your whole project in one tight paragraph. You write it last, once you know what you found.'],
  intro: ['Introduction', 'What other people already know, which gap is left, and the question you will ask because of it.'],
  methods: ['Methods', 'What you change, what you keep the same, and how you collect data. Another student should be able to repeat it.'],
  results: ['Results', 'What you found, in numbers and in the right kind of graph. No opinions yet.'],
  figure: ['', 'Figure 1. The graph that shows your result best.'],
  discussion: ['Discussion', 'What the results mean, what could be wrong, and what you would test next.'],
};
const plan: Record<ProgramId, Partial<Record<Part, number>>> = {
  intro: {},
  fair: { title: 1, intro: 2, methods: 3, figure: 4, results: 5, discussion: 5, abstract: 6 },
  journal: { title: 2, methods: 2, figure: 3, intro: 4, results: 4, discussion: 4, abstract: 6 },
};
const notes: Record<ProgramId, Record<number, string>> = {
  intro: {},
  fair: { 1: 'Pick one idea.', 2: 'Forms first, then experiments.', 3: 'Start collecting.', 4: 'Is this the right graph?', 5: 'Now write it up.', 6: 'Nearly there. Fix the abstract.', 7: 'Practice saying it out loud.' },
  journal: { 1: 'Read three papers like this one.', 2: 'Which gap are you filling?', 3: 'Clear tables, please.', 4: 'Write all four sections.', 5: 'My last comments are in the margin.', 6: 'Submit it!', 7: 'Now present it.' },
};

function Paper({ id, week }: { id: ProgramId; week: number }) {
  const at = plan[id], latest = Math.max(...Object.values(at).filter((n) => n <= week)), has = (p: Part) => (at[p] ?? 99) <= week, cls = (p: Part) => `pp pp-${p} ${has(p) ? 'is-in' : ''} ${at[p] === week ? 'is-new' : ''} ${at[p] === latest ? 'is-latest' : ''}`;
  const block = (p: Part) => <div className={cls(p)}><h4>{parts[p][0]}</h4><p>{parts[p][1]}</p></div>;
  return (
    <div className={`paper ${id === 'journal' && week === 5 ? 'is-marked' : ''}`} aria-hidden="true">
      <div className={cls('title')}><h4>{parts.title[0]}</h4><p>Your name, and your mentor’s</p></div>
      {block('abstract')}
      <div className="paper-cols">
        <div>{block('intro')}{block('methods')}</div>
        <div>{block('results')}
          <div className={cls('figure')}><svg viewBox="0 0 200 104"><path className="ax" d="M12 4V92H196" />{[[30, 70], [52, 62], [74, 66], [96, 48], [118, 44], [140, 30], [162, 26], [184, 14]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="3.4" />)}<path className="fit" d="M22 76L190 14" /></svg><p>{parts.figure[1]}</p></div>
          {block('discussion')}</div>
      </div>
      <p className="paper-note" key={`${id}${week}`}><Hand>{notes[id][week]}</Hand></p>
    </div>
  );
}

function Schedule({ p }: { p: Program }) {
  const [week, setWeek] = useState(1), list = useRef<HTMLOListElement>(null);
  useEffect(() => {
    let raf = 0;
    const read = () => { raf = 0; const line = innerHeight * (innerWidth < 900 ? 0.72 : 0.5); let w = 1; [...list.current!.children].forEach((li, i) => { if (li.getBoundingClientRect().top < line) w = i + 1; }); setWeek(w); };
    const on = () => { raf ||= requestAnimationFrame(read); };
    read(); addEventListener('scroll', on, { passive: true }); addEventListener('resize', on);
    return () => { cancelAnimationFrame(raf); removeEventListener('scroll', on); removeEventListener('resize', on); };
  }, [p.id]);
  return (
    <section className="sched wrap" aria-labelledby="sched-h">
      <h2 id="sched-h">Week by week, a paper gets written</h2>
      <div className="sched-in">
        <Paper id={p.id} week={week} />
        <ol ref={list}>{p.weeks.map((w, i) => <li key={w.label} className={i + 1 === week ? 'is-now' : ''}><p className="sched-w">{w.label}{w.optional && ', optional'}</p><h3>{w.title}</h3><p>{w.text}</p></li>)}</ol>
      </div>
    </section>
  );
}

/** A short example study. Each line shows one of the skills the program teaches, in the published order. */
const passage = [
  'Does a short night change how many words students remember?',
  'Earlier studies of sleep and memory disagree.',
  'Read together, they leave one question open: is it different for teenagers?',
  'We gave 24 students the same test twice, after a normal night and after a short one.',
  'They remembered fewer words after the short night. One small group is a hint, not an answer.',
  'Every student, and a parent, agreed to take part.',
];
function Line({ text, skill }: { text: string; skill: string }) {
  const [el, ink] = useInk<HTMLLIElement>(undefined, 0.16);
  return <li ref={el} className={ink}><p>{text}</p><p className="read-n"><Mark kind="under" /><Hand>{skill}</Hand></p></li>;
}
function Reading({ p }: { p: Program }) {
  return (
    <section className="reading wrap" aria-labelledby="read-h">
      <h2 id="read-h">Take a study apart, one skill at a time</h2>
      <ol>{p.learn.map((l, i) => <Line key={l} text={passage[i]} skill={l} />)}</ol>
      <p className="reading-end">By the end you write a full literature review of your own.</p>
      <p className="fine">Example text, written for this page. It is not a real study.</p>
    </section>
  );
}

export function Programs() {
  const { loc } = useRouter();
  const p = programs.find((x) => x.id === loc.sub) ?? programs[0];
  return (
    <>
      <section className="prog wrap">
        <h1 tabIndex={-1} className="vh">Programs</h1>
        <nav className="prog-tabs" aria-label="Programs">{programs.map((x) => <Link key={x.id} to="programs" sub={x.id} aria-current={x.id === p.id ? 'true' : undefined}>{x.name}</Link>)}</nav>
        <div className="prog-body" key={p.id}>
          <p className="prog-lead">{p.intro}</p>
          <dl>{p.id !== 'intro' && <div><dt>For you if</dt><dd>{p.forWhom}</dd></div>}<div><dt>Length</dt><dd>{p.length}</dd></div>{p.weeks.length > 0 && <div><dt>You learn</dt><dd>{p.learn.join(', ')}</dd></div>}</dl>
        </div>
      </section>
      {p.weeks.length ? <Schedule key={p.id} p={p} /> : <Reading p={p} />}
      {p.extra && <p className="prog-extra wrap">{p.extra}</p>}
      <section className="ways"><div className="wrap">
        <h2>Work alone with a mentor, or in a pod</h2>
        <div className="ways-in">{formats.map((f) => <div key={f.id}><h3>{f.name}</h3><p className="ways-line">{f.line}</p><ul>{f.points.map((x) => <li key={x}>{x}</li>)}</ul></div>)}</div>
      </div></section>
      <section className="finish wrap">
        <h2>In every program you finish three things</h2>
        <ul>{outputs.map((o) => <li key={o.name}><b>{o.name}</b><span>{o.text}</span></li>)}</ul>
        <p className="finish-sp">{speakers}</p>
        <div className="acts"><a className="btn" href={forms.student}>Apply as a student</a><Link className="lk" to="join">What the form asks</Link></div>
      </section>
    </>
  );
}
