import { useState } from 'react';
import { brief, figures as nums, forms, programs, type ProgramId } from '../../shared/content';
import { Link } from '../../shared/router';
import { scrollToEl } from '../../shared/smooth';
import { figure, figures } from './figures';
import { Hand, Mark, useInk } from './Pen';
import { Exhibit, Plate } from './Plate';

function Hero({ onPick }: { onPick: (id: string) => void }) {
  const [el, ink] = useInk<HTMLElement>(undefined, 0);
  return (
    <section className={`hero ${ink}`} ref={el}>
      <h1 tabIndex={-1}>We help high school <br className="wide" />students do research <br className="wide" />with a <span className="penned">free mentor<Mark kind="under" /></span>.</h1>
      <div className="hero-deck">
        <p>Project MARS matches you with a mentor who helps you do your own project, from first question to finished paper. It’s all online, and you don’t need any experience.</p>
        <div className="acts"><a className="btn" href={forms.student}>Apply as a student</a><Link className="lk" to="programs">See the three programs</Link></div>
      </div>
      <div className="strip">
        <p id="strip-h">What our mentors have worked on</p>
        <ul aria-labelledby="strip-h">{figures.map((f) => <li key={f.id}><button onClick={() => onPick(f.id)}><Plate mini fig={f} value={f.control?.start ?? 0} label="" /><span>{f.field}</span></button></li>)}</ul>
      </div>
    </section>
  );
}

function Mission() {
  const [el, ink] = useInk<HTMLElement>(undefined, 0.25);
  return (
    <section className={`mission ${ink}`} aria-labelledby="mission-h" ref={el}>
      <div className="wrap">
        <h2 id="mission-h">What Project MARS does</h2>
        <dl>{brief.map(([q, a]) => <div key={q}><dt><Hand>{q}</Hand></dt><dd>{a}</dd></div>)}</dl>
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

function Apply() {
  const [el, ink] = useInk<HTMLElement>(undefined, 0.35);
  return (
    <section ref={el} className={`someday ${ink}`} aria-labelledby="some-h">
      <div className="wrap">
        <h2 id="some-h">Apply for a <span className="penned">free mentor<Mark kind="under" /></span>.</h2>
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
      <Apply />
    </>
  );
}
