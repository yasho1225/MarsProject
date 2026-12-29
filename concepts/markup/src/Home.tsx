import { useState } from 'react';
import { figures as nums, forms, programs, type ProgramId } from '../../shared/content';
import { Link } from '../../shared/router';
import { scrollToEl } from '../../shared/smooth';
import { figure, figures } from './figures';
import { Cut, Hand, Mark, useInk } from './Pen';
import { Exhibit, Plate } from './Plate';

function Hero({ onPick }: { onPick: (id: string) => void }) {
  const [el, ink] = useInk<HTMLElement>(undefined, 0);
  return (
    <section className={`hero ${ink}`} ref={el}>
      <h1 tabIndex={-1}>
        <span className="vh">High school students can do real research, with a mentor.</span>
        <span className="hero-line" aria-hidden="true">High school students{' '}<br className="wide" /><span className="nb">can<span className="hero-t">’t<Mark kind="strike" className="t1" /><Mark kind="strike" className="t2" /></span></span> do real research<span className="hero-dot"><Mark kind="caret" /><Hand className="hero-note">with a mentor</Hand>.</span></span>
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

/** What the project does, in general terms. Text in braces is what the mentor crosses out; what is left is true. */
const truths = [
  { text: 'Research is {not} for beginners.', note: 'No experience needed.' },
  { text: 'You take part {in a lab} from anywhere.', note: 'It’s all online.' },
  { text: 'You work {alone} with a mentor.', note: 'One-on-one is free.' },
];
function Truth({ text, note, n }: { text: string; note: string; n: number }) {
  const [el, ink] = useInk<HTMLLIElement>(undefined, 0.1);
  const [a, cut, b] = text.split(/[{}]/);
  return (
    <li ref={el} className={`truth truth-${n} ${ink}`}>
      <p className="truth-q"><span className="vh">{a.trim()}{b}</span><span aria-hidden="true">{a}<Cut>{cut}</Cut>{b}</span></p>
      <p className="truth-n"><Hand>{note}</Hand></p>
    </li>
  );
}
function Mission() {
  return (
    <section className="mission" aria-labelledby="mission-h">
      <div className="wrap">
        <header className="mission-head">
          <h2 id="mission-h">Research should be open to every high school student.</h2>
          <p>Many students want to try research but don’t have a lab or know a researcher. We give them a mentor, teach them how research works, and help them finish a project of their own.</p>
        </header>
        <ol className="truths">{truths.map((d, i) => <Truth key={d.text} {...d} n={i + 1} />)}</ol>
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
        <header><h2 id="lab-h">Learn from people who have done it</h2><p>Nine mentors, nine fields. These figures are live models of what they study.</p></header>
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
        <p>MARS stands for the Medical Association of Research and Science. It is not part of any school or university.</p>
        <p>So far: {nums[0].value}+ student researchers, {nums[1].value}+ recruitment hubs and {nums[2].value} states reached.</p>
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
  const [id, setId] = useState('neuron');
  return (
    <>
      <Hero onPick={(x) => { setId(x); const s = document.getElementById('figures'); if (s) scrollToEl(s, -70); }} />
      <Mission />
      <Contents />
      <Lab id={id} setId={setId} />
      <Who />
      <Someday />
    </>
  );
}
