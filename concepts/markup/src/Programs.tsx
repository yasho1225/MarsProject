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
  const at = plan[id], latest = Math.max(...Object.values(at).filter((n) => n <= week)), has = (p: Part) => (at[p] ?? 99) <= week;
  const lead = (Object.keys(parts) as Part[]).find((p) => at[p] === latest && p !== 'title');
  const cls = (p: Part) => `pp pp-${p} ${has(p) ? 'is-in' : ''} ${at[p] === week ? 'is-new' : ''} ${at[p] === latest ? 'is-latest' : ''} ${p === lead ? 'is-lead' : ''}`;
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
    const read = () => { raf = 0; const line = innerWidth <= 860 ? 250 + (innerHeight - 250) * 0.5 : innerHeight * 0.47; let w = 1; [...list.current!.children].forEach((li, i) => { if (li.getBoundingClientRect().top < line) w = i + 1; }); setWeek(w); };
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

/** The three finished pieces, drawn as they look on a desk after the mentor has read them. */
const rows = (x: number, y: number, w: number, n: number, gap = 9) => Array.from({ length: n }, (_, i) => `M${x} ${y + i * gap}h${i === n - 1 ? w * 0.6 : w}`).join('');
const dots = [[0, 40], [16, 33], [32, 36], [48, 24], [64, 20], [80, 12], [96, 5]];
const Graph = ({ x, y, k = 1 }: { x: number; y: number; k?: number }) => <g transform={`translate(${x} ${y}) scale(${k})`}><path d="M-8 -4V50H106" />{dots.map(([a, b]) => <circle key={a} cx={a} cy={b} r="2.6" />)}</g>;
function Work({ kind }: { kind: string }) {
  const [el, ink] = useInk<HTMLSpanElement>(undefined, 0.2);
  return (
    <span ref={el} className={`work ${ink}`} aria-hidden="true"><svg viewBox="0 0 300 230">
      {kind === 'Abstract' && <><path className="sheet" d="M62 14H238V216H62Z" /><path className="heavy" d="M84 46h96" /><path d={rows(84, 74, 132, 10, 11)} /><path className="pen" d="M83 143C112 139 170 140 217 137M84 188c30-3 52-2 80-4" /></>}
      {kind === 'Research paper' && <><path className="sheet" d="M80 22H250V222H80Z" transform="rotate(4 160 120)" /><path className="sheet" d="M54 12H230V214H54Z" /><path className="heavy" d="M72 38h110" /><path d={rows(72, 58, 64, 16)} /><path d={rows(150, 58, 62, 4)} /><Graph x={158} y={106} k={0.52} /><path d={rows(150, 154, 62, 6)} /><path className="pen" d="M146 96C170 88 214 90 219 112C223 134 196 142 172 140C146 138 138 112 152 99" /></>}
      {kind === 'Symposium talk' && <><path className="sheet" d="M14 26H286V190H14Z" /><path className="heavy" d="M36 56h150" /><Graph x={48} y={86} k={1.45} /><path d={rows(222, 92, 44, 5, 13)} /><path className="pen" d="M202 82C190 82 188 90 194 98M206 78l-8 8 10 5" /></>}
    </svg></span>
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
          <dl>{p.id !== 'intro' && <div><dt>For you if</dt><dd>{p.forWhom}</dd></div>}{p.weeks.length > 0 && <div><dt>Length</dt><dd>{p.length}</dd></div>}{p.weeks.length > 0 && <div><dt>You learn</dt><dd>{p.learn.join(', ')}</dd></div>}</dl>
        </div>
      </section>
      {p.weeks.length ? <Schedule key={p.id} p={p} /> : <Reading p={p} />}
      {p.extra && <p className="prog-extra wrap">{p.extra}</p>}
      <section className="ways"><div className="wrap">
        <h2>Work alone with a mentor, or in a pod</h2>
        <div className="ways-in">{formats.map((f) => <div key={f.id}><h3>{f.name}</h3><p className="ways-line">{f.line}</p><ul>{f.points.map((x) => <li key={x}>{x}</li>)}</ul></div>)}</div>
      </div></section>
      <section className="finish wrap">
        <h2>What you can finish with</h2>
        <ul>{outputs.map((o) => <li key={o.name}><Work kind={o.name} /><b>{o.name}</b><span>{o.text}</span></li>)}</ul>
        <p className="finish-sp">{speakers}</p>
        <div className="acts"><a className="btn" href={forms.student}>Apply as a student</a><Link className="lk" to="join">What the form asks</Link></div>
      </section>
    </>
  );
}
