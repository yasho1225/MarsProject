import { useEffect, useRef } from 'react';
import { forms, mentors } from '../../shared/content';
import { Link, useRouter } from '../../shared/router';
import { scrollToTop } from '../../shared/smooth';
import { figures } from './figures';
import { Hand } from './Pen';
import { Exhibit, Plate } from './Plate';

/** Wide figures get the full width. The rest swap sides from one mentor to the next. */
const full = ['neuron', 'ions', 'worm'];

export function Mentors() {
  const { loc } = useRouter();
  const i = figures.findIndex((f) => f.id === loc.sub), f = figures[i];
  const was = useRef(loc.sub), back = useRef(0);
  useEffect(() => {
    if (was.current === loc.sub) return;
    if (!was.current) back.current = scrollY;
    if (loc.sub) { scrollToTop(); document.querySelector<HTMLElement>('main h1')?.focus({ preventScroll: true }); }
    else { const id = was.current; const el = document.getElementById(`m-${id}`); el?.scrollIntoView({ block: 'center', behavior: 'instant' }); el?.focus({ preventScroll: true }); }
    was.current = loc.sub;
  }, [loc.sub]);
  if (f) {
    const m = mentors.find((x) => x.name === f.mentor)!, prev = figures[(i + 8) % 9], next = figures[(i + 1) % 9];
    return (
      <article className={`one wrap ${full.includes(f.id) ? 'is-full' : i % 2 ? 'is-flip' : ''}`} key={f.id}>
        <Link className="lk one-back" to="mentors">All nine mentors</Link>
        <header><h1 tabIndex={-1}>{m.name}</h1>{m.note && <p>{m.note}</p>}</header>
        <Exhibit fig={f}><figcaption><h2>{f.title}</h2><p>{f.text}</p></figcaption></Exhibit>
        <div className="one-bio"><p>{m.bio}</p><h2><Hand>Ask {m.name.split(' ')[0]} about</Hand></h2><p>{m.areas}</p><a className="btn" href={forms.student}>Apply and name {m.name.split(' ')[0]}</a><p className="fine">You can name a preferred mentor on the form. Placement depends on who is available.</p></div>
        <nav className="one-nav" aria-label="Other mentors"><Link to="mentors" sub={prev.id}><span>Previous</span>{prev.mentor}</Link><Link to="mentors" sub={next.id}><span>Next</span>{next.mentor}</Link></nav>
      </article>
    );
  }
  return (
    <>
      <section className="ment wrap">
        <h1 tabIndex={-1}>Nine mentors <Hand>and what they study</Hand></h1>
        <p>They are students and researchers who have been through it themselves. Pick a figure to meet the person behind it.</p>
      </section>
      <ul className="plates wrap">{figures.map((x) => (
        <li key={x.id} className={`pl pl-${x.id}`}><Link to="mentors" sub={x.id} id={`m-${x.id}`}>
          <Plate fig={x} mini={false} value={x.control?.start ?? 0} label="" />
          <span className="pl-name">{x.mentor}</span><span className="pl-field">{x.field}</span>
        </Link></li>))}</ul>
      <section className="be wrap"><h2>Done research yourself?</h2><p>Mentors give two hours a month for each student or pod. High school, undergraduate and graduate students and professors are all welcome.</p><div className="acts"><a className="btn" href={forms.mentor}>Become a mentor</a><Link className="lk" to="join" sub="mentor">What the form asks</Link></div></section>
    </>
  );
}
