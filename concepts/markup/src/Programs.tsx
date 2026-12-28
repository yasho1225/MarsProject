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
    const read = () => { raf = 0; const line = innerWidth <= 860 ? 250 + (innerHeight - 250) * 0.42 : innerHeight * 0.55; let w = 1; list.current!.querySelectorAll('h3').forEach((h, i) => { if (h.getBoundingClientRect().top < line) w = i + 1; }); setWeek(w); };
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
const abstract = ['We asked whether one short night', 'changes how many words students', 'remember. 24 students took the', 'same test twice. After the short', 'night they remembered fewer.', 'This proves that sleep matters.'];
function Work({ kind }: { kind: string }) {
  const [el, ink] = useInk<HTMLSpanElement>(undefined, 0.2);
  return (
    <span ref={el} className={`work ${ink}`} aria-hidden="true"><svg viewBox="0 0 300 236">
      {kind === 'Abstract' && <><path className="sheet" d="M24 8H264V228H24Z" /><text className="t-head" x="42" y="38">Abstract</text>{abstract.map((l, i) => <text key={l} x="42" y={66 + i * 21}>{l}</text>)}<path className="pen" d="M69 169C80 166 92 166 107 164" /><text className="t-pen" x="62" y="198">suggests</text></>}
      {kind === 'Research paper' && <><path className="sheet" d="M80 12H270V226H80Z" transform="rotate(4 170 120)" /><path className="sheet" d="M24 8H244V228H24Z" /><text className="t-head" x="42" y="36">Sleep and memory</text><path d={rows(42, 56, 84, 17)} /><path d={rows(142, 56, 84, 4)} /><Graph x={152} y={104} k={0.7} /><path d={rows(142, 172, 84, 5)} /><path className="pen" d="M137 96C168 88 230 90 235 118C239 146 200 152 170 150C136 147 128 116 146 99" /><text className="t-pen" x="112" y="222">Label the axes.</text></>}
      {kind === 'Symposium talk' && <><path className="sheet" d="M4 30H296V206H4Z" /><text className="t-head" x="24" y="62">One short night, fewer words</text><Graph x={36} y={92} k={1.5} /><path className="pen" d="M212 108C204 106 198 106 190 109M196 101l-7 8 10 5" /><text className="t-pen" x="214" y="116">Start here.</text></>}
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
        <h2>What you can finish with</h2><p className="fine">Example pages, drawn for this site.</p>
        <ul>{outputs.map((o) => <li key={o.name}><Work kind={o.name} /><b>{o.name}</b><span>{o.text}</span></li>)}</ul>
        <p className="finish-sp">{speakers}</p>
        <div className="acts"><a className="btn" href={forms.student}>Apply as a student</a><Link className="lk" to="join">What the form asks</Link></div>
      </section>
    </>
  );
}
