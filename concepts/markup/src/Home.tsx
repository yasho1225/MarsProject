import { useState } from 'react';
import { figures as nums, forms, programs, type ProgramId } from '../../shared/content';
import { Link } from '../../shared/router';
import { scrollToEl } from '../../shared/smooth';
import { topics } from './drafts';
import { figure, figures } from './figures';
import { Cut, Hand, Mark, useInk } from './Pen';
import { Exhibit, Plate } from './Plate';

function Hero({ onPick }: { onPick: (id: string) => void }) {
  const [el, ink] = useInk<HTMLElement>(undefined, 0);
  return (
    <section className={`hero ${ink}`} ref={el}>
      <h1 tabIndex={-1}>
        <span className="vh">High school students can do real research, with a mentor.</span>
        <span className="hero-line" aria-hidden="true">High school students{' '}<br className="wide" /><span className="nb">can<span className="hero-t">’t<Mark kind="strike" className="t1" /><Mark kind="strike" className="t2" /></span></span> do real research<span className="hero-dot">.</span><Hand className="hero-note"><Mark kind="caret" />with a mentor</Hand></span>
      </h1>
      <div className="hero-deck">
        <p>Project MARS pairs high school students with research mentors, online. One-on-one mentoring is free, and you don’t need any experience.</p>
        <div className="acts"><a className="btn" href={forms.student}>Apply as a student</a><Link className="lk" to="programs">See the three programs</Link></div>
      </div>
      <div className="strip">
        <p id="strip-h">What our mentors have worked on</p>
        <ul aria-labelledby="strip-h">{figures.map((f) => <li key={f.id}><button onClick={() => onPick(f.id)}><Plate mini fig={f} value={f.control?.start ?? 0} label="" /><span>{f.field}</span></button></li>)}</ul>
      </div>
    </section>
  );
}

function Draft({ text, note, n }: { text: string; note: string; n: number }) {
  const [el, ink] = useInk<HTMLLIElement>(text, 0.28);
  const [a, cut, b] = text.split(/[{}]/);
  return (
    <li ref={el} className={`draft draft-${n} ${ink}`}>
      <p className="draft-q">{a}{cut && <Cut>{cut}</Cut>}{b}</p>
      <p className="draft-n"><span className="vh">{n === 3 ? 'Mentor: ' : 'The mentor asks: '}</span><Hand>{note}</Hand></p>
    </li>
  );
}
function Drafts() {
  const [t, setT] = useState(0);
  return (
    <section className="drafts" aria-labelledby="drafts-h">
      <div className="wrap">
        <header className="drafts-head">
          <h2 id="drafts-h">Bring a rough question. A mentor helps you sharpen it.</h2>
          <div className="picks" role="group" aria-label="Choose an example question">{topics.map((x, i) => <button key={x.id} aria-pressed={i === t} onClick={() => setT(i)}>{x.name}</button>)}</div>
        </header>
        <ol className="draft-list" key={t} aria-live="polite">{topics[t].drafts.map((d, i) => <Draft key={d.text} {...d} n={i + 1} />)}</ol>
        <p className="fine">Example questions, written for this page.</p>
      </div>
    </section>
  );
}

const when: Record<ProgramId, string> = { intro: 'New to research', fair: '6 to 8 weeks', journal: '6 to 8 weeks' };
function Contents() {
  return (
    <section className="toc wrap" aria-labelledby="toc-h">
      <h2 id="toc-h">Three programs</h2>
      <ul>{programs.map((p) => (
        <li key={p.id}><Link to="programs" sub={p.id}>
          <span className="toc-row"><b>{p.name}</b><i aria-hidden="true" /><span>{when[p.id]}</span></span>
          <span className="toc-line">{p.line}</span>
          <Mark kind="under" />
        </Link></li>))}</ul>
    </section>
  );
}

function Lab({ id, setId }: { id: string; setId: (s: string) => void }) {
  const f = figure(id);
  return (
    <section className="lab" id="figures" aria-labelledby="lab-h">
      <div className="wrap lab-in">
        <header><h2 id="lab-h">Learn from people who have done it</h2><p>Nine mentors, nine fields. These figures are live models of what they study. Try them.</p></header>
        <div className="lab-list" role="group" aria-label="Choose a mentor">{figures.map((x) => <button key={x.id} aria-pressed={x.id === id} onClick={() => setId(x.id)}><b>{x.mentor}</b><span>{x.field}</span></button>)}</div>
        <Exhibit key={id} fig={f}><figcaption><h3>{f.title}</h3><p>{f.text}</p><Link className="lk" to="mentors" sub={f.id}>About {f.mentor.split(' ')[0]}</Link></figcaption></Exhibit>
      </div>
    </section>
  );
}

function Who() {
  return (
    <section className="who wrap" aria-labelledby="who-h">
      <h2 id="who-h" className="who-big">Project MARS was started by high school students in Cumming, Georgia, and students still run it.</h2>
      <div className="who-side">
        <p>MARS stands for the Medical Association of Research and Science. It exists to open up research to students who don’t have a lab, a contact or a head start.</p>
        <p>So far it counts {nums[0].value}+ student researchers, {nums[1].value}+ recruitment hubs and {nums[2].value} states reached.</p>
        <Link className="lk" to="about">Who runs it</Link>
      </div>
    </section>
  );
}

function Someday() {
  const [el, ink] = useInk<HTMLElement>(undefined, 0.35);
  return (
    <section ref={el} className={`someday ${ink}`} aria-labelledby="some-h">
      <div className="wrap">
        <h2 id="some-h"><span className="vh">This year I’ll do research.</span><span aria-hidden="true"><span className="some-cut"><Hand>This year</Hand><Cut>Someday</Cut></span> I’ll do research.</span></h2>
        <div className="someday-row">
          <div className="acts"><a className="btn" href={forms.student}>Apply as a student</a><a className="btn is-line" href={forms.mentor}>Become a mentor</a></div>
          <p>The student form asks for your grade, your interests and the hours you are free. <Link className="in" to="join">See everything it asks</Link>, or find out how to <Link className="in" to="join" sub="chapter">start a chapter</Link>.</p>
        </div>
      </div>
    </section>
  );
}

export function Home() {
  const [id, setId] = useState('worm');
  return (
    <>
      <Hero onPick={(x) => { setId(x); const s = document.getElementById('figures'); if (s) scrollToEl(s, -70); }} />
      <Drafts />
      <Contents />
      <Lab id={id} setId={setId} />
      <Who />
      <Someday />
    </>
  );
}
