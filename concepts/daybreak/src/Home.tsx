import { useEffect, useRef, useState } from 'react';
import { brief, forms, mentors, programs, slug, steps } from '../../shared/content';
import { Link } from '../../shared/router';
import { Planet } from './Planet';
import { Wide } from './parts';

/** The six steps stand in one column. The one you are reading is bright, and the planet beside it gets lighter with each. */
function Steps() {
  const list = useRef<HTMLOListElement>(null), [now, setNow] = useState(0);
  useEffect(() => {
    let raf = 0;
    const read = () => { raf = 0; const line = innerHeight * (innerWidth <= 900 ? 0.66 : 0.58); let n = 0; [...list.current!.children].forEach((li, i) => { if (li.getBoundingClientRect().top < line) n = i; }); setNow(n); };
    const on = () => { raf ||= requestAnimationFrame(read); };
    read(); addEventListener('scroll', on, { passive: true }); addEventListener('resize', on);
    return () => { cancelAnimationFrame(raf); removeEventListener('scroll', on); removeEventListener('resize', on); };
  }, []);
  return <ol className="steps" ref={list}>{steps.map((s, i) => <li key={s.name} className={i === now ? 'is-now' : ''}><h3>{s.name}</h3><p>{s.line}</p></li>)}</ol>;
}

export function Home() {
  const hero = useRef<HTMLElement>(null), how = useRef<HTMLElement>(null);
  return (
    <>
      <div className="night">
        <div className="night-sky"><Planet hero={hero} steps={how} /></div>
        <section className="hero" ref={hero}>
          <h1 tabIndex={-1}>Do real research{' '}<br />in high school</h1>
          <div className="hero-say">
            <p>Project MARS gives you a free mentor who helps you do your own research project, start to finish.</p>
            <a className="btn" href={forms.student}>Apply as a student</a>
            <p className="hero-facts">Online. Grades 9 to 12. No experience needed.</p>
          </div>
        </section>
        <section className="what wrap" aria-labelledby="what-h">
          <h2 id="what-h">What Project MARS does</h2>
          <dl>{brief.map(([q, a]) => <div key={q}><dt>{q}</dt><dd>{a}</dd></div>)}</dl>
        </section>
        <section className="how wrap" aria-labelledby="how-h" ref={how}>
          <h2 id="how-h">How a project works</h2>
          <Steps />
        </section>
      </div>
      <section className="choose wrap" aria-labelledby="choose-h">
        <h2 id="choose-h">Choose one of three programs</h2>
        <ul>{programs.map((p) => <li key={p.id}><Link to="programs" sub={p.id}><h3>{p.short}</h3><p>{p.line}</p><p className="choose-w">{p.weeks.length ? p.length : 'For beginners'}</p></Link></li>)}</ul>
      </section>
      <section className="faces wrap" aria-labelledby="faces-h">
        <div><h2 id="faces-h">Your mentor has done research too</h2><p className="lead">You can ask for the mentor you want on the form. These are the nine people and what they work on.</p><Link className="lk" to="mentors">Read about the mentors</Link></div>
        <ul>{mentors.map((m) => <li key={m.name}><Link to="mentors" sub={slug(m.name)}><b>{m.name}</b><span>{m.topic}</span></Link></li>)}</ul>
      </section>
      <Wide id="dusk"><h2>Apply for a free mentor</h2><p className="acts"><a className="btn" href={forms.student}>Apply as a student</a><Link className="lk" to="join">Other ways to join</Link></p></Wide>
    </>
  );
}
