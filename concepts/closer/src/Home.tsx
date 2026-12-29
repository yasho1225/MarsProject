import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { brief, fields, forms, mentorsIn, programs } from '../../shared/content';
import { Link } from '../../shared/router';
import { reduced } from '../../shared/smooth';
import { Stack } from './Stack';
import { Shot } from './parts';
import { photo, src, srcSet } from './photos';

const ext = { target: '_blank', rel: 'noreferrer' };

/** The headline stands in the sky, behind the mountain. Scrolling walks toward it: near ground moves more than far ground. */
function Hero() {
  const el = useRef<HTMLElement>(null);
  useEffect(() => {
    if (reduced()) return;
    const ctx = gsap.context(() => {
      gsap.timeline({ scrollTrigger: { trigger: el.current, start: 'top top', end: 'bottom top', scrub: true }, defaults: { ease: 'none' } })
        .to('.hero-scene', { scale: 1.16 }, 0).to('.hero h1 span', { yPercent: 46 }, 0);
    }, el);
    return () => ctx.revert();
  }, []);
  const p = photo.hero;
  return (
    <section className="hero" ref={el}>
      <div className="hero-scene">
        <img className="hero-back" src={src('hero')} srcSet={srcSet('hero')} sizes="(max-aspect-ratio: 3/2) 190vh, 100vw" alt={p.alt} fetchPriority="high" />
        <h1 tabIndex={-1}><span>Research mentors{' '}<br />for high schoolers</span></h1>
        <img className="hero-front" src={src('heroland')} srcSet={srcSet('heroland')} sizes="(max-aspect-ratio: 3/2) 190vh, 100vw" alt="" fetchPriority="high" />
      </div>
      <div className="hero-say">
        <p>Project MARS matches you with a mentor who helps you do your own research project, from first question to finished paper.</p>
        <div className="hero-act"><a className="btn is-light" href={forms.student} {...ext}>Apply as a student</a><span>Free one-on-one mentoring. Online. Grades&nbsp;9&nbsp;to&nbsp;12.</span></div>
      </div>
      <p className="credit hero-credit">Mount Sharp, Mars. Photo: {p.credit}</p>
    </section>
  );
}

export function Home() {
  useEffect(() => { const id = setTimeout(() => ScrollTrigger.refresh(), 300); return () => clearTimeout(id); }, []);
  return (
    <>
      <Hero />
      <section className="why wrap">
        <h2>What Project MARS does</h2>
        <dl className="brief">{brief.map(([q, a]) => <div key={q}><dt>{q}</dt><dd>{a}</dd></div>)}</dl>
        <p className="aside">MARS stands for the Medical Association of Research and Science. We are not a space agency.</p>
      </section>
      <Stack />
      <section className="yours">
        <div className="wrap">
          <h2>Choose a program</h2>
          <p className="lead yours-lead">All three are taught online by mentors. If research is new to you, start with the introduction.</p>
          <ul className="yours-list">{programs.map((p) => <li key={p.id}><Link to="programs" sub={p.id}><span className="yours-n">{p.name}</span><span className="yours-l">{p.line}</span><span className="yours-w">{p.weeks.length ? p.length : 'For beginners'}</span></Link></li>)}</ul>
        </div>
      </section>
      <section className="who wrap">
        <h2>Work with a mentor who has done research</h2>
        <div>
          <p className="lead">Pick a field to see who works in it. You meet online, at times that fit around school, and one-on-one mentoring is free.</p>
          <ul className="who-list">{fields.map((f) => <li key={f.id}><Link to="mentors" sub={f.id}>{f.name}</Link><span>{mentorsIn(f.id).map((m) => m.name.split(' ')[0]).join(', ')}</span></li>)}</ul>
        </div>
      </section>
      <section className="last">
        <Shot id="sunset" caption="Sunset in Gale crater. Fine dust turns the light near the Sun blue." />
        <div className="last-say"><h2>Apply for a free mentor</h2><p><a className="btn is-light" href={forms.student} {...ext}>Apply as a student</a><Link className="lk" to="join">Other ways to join</Link></p></div>
      </section>
    </>
  );
}
