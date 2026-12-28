import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { fields, forms, mentorsIn, programs } from '../../shared/content';
import { Link } from '../../shared/router';
import { reduced } from '../../shared/smooth';
import { Dive } from './Dive';
import { Measure, result } from './Measure';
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
        <h1 tabIndex={-1}><span>Look closer</span></h1>
        <img className="hero-front" src={src('heroland')} srcSet={srcSet('heroland')} sizes="(max-aspect-ratio: 3/2) 190vh, 100vw" alt="" fetchPriority="high" />
      </div>
      <div className="hero-say">
        <p>Project MARS gives high school students a mentor and helps them finish a real research project.</p>
        <div className="hero-act"><a className="btn is-light" href={forms.student} {...ext}>Apply as a student</a><span>Free one-on-one mentoring, all online</span></div>
      </div>
      <p className="credit hero-credit">Mount Sharp, Mars. Photo: {p.credit}</p>
    </section>
  );
}

export function Home() {
  const [found, setFound] = useState<[number, number] | null>(null);
  useEffect(() => setFound(result()), []);
  useEffect(() => { const id = setTimeout(() => ScrollTrigger.refresh(), 300); return () => clearTimeout(id); }, []);
  return (
    <>
      <Hero />
      <section className="why wrap">
        <h2>MARS stands for the Medical Association of Research and Science.</h2>
        <p className="lead">We are not a space agency. We borrow the planet because it shows how research works. You start far away, with a question, and keep looking closer until you have something you can measure.</p>
      </section>
      <Dive />
      <Measure onResult={(n, mean) => setFound([n, mean])} />
      <section className="yours">
        <div className="wrap">
          <h2>Now bring your own question</h2>
          <p className="lead yours-found">{found ? `You measured ${found[0]} ${found[0] === 1 ? 'pebble' : 'pebbles'}${found[0] > 1 ? ' and got' : ':'} ${found[1].toFixed(1)} mm${found[0] > 1 ? ' on average' : ''}. ` : ''}In a program you ask the question, collect the data and write the paper. A mentor helps at every step.</p>
          <ul className="yours-list">{programs.map((p) => <li key={p.id}><Link to="programs" sub={p.id}><span className="yours-n">{p.name}</span><span className="yours-l">{p.line}</span><span className="yours-w">{p.weeks.length ? p.length : p.forWhom}</span></Link></li>)}</ul>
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
        <div className="last-say"><h2>What do you want to find out?</h2><p><a className="btn is-light" href={forms.student} {...ext}>Apply as a student</a><Link className="lk" to="join">Other ways to join</Link></p></div>
      </section>
    </>
  );
}
