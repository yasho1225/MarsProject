import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { fields, figures, forms, mentorsIn, outputs, programs, role, roles, type FieldId, type RoleId } from '../../shared/content';
import { Pic } from '../../shared/Pic';
import ScrollReveal from '../../shared/reactbits/ScrollReveal';
import { Link } from '../../shared/router';
import { lenis, reduced } from '../../shared/smooth';
import { Strands } from './Strands';
import { near, pic, slides, type Slide } from './slides';

export const useIso = typeof window === 'undefined' ? useEffect : useLayoutEffect;
const MOTION = '(prefers-reduced-motion: no-preference)';

function Hero() {
  const root = useRef<HTMLElement>(null);
  const open = useRef(0) as { current: number };
  useIso(() => {
    if (reduced()) return;
    const c = gsap.context(() => {
      gsap.from('.hero h1 span', { yPercent: 28, opacity: 0, duration: 1.5, stagger: 0.16, delay: 0.25, ease: 'power3.out' });
      gsap.from('.hero-in > :not(h1)', { opacity: 0, duration: 1.1, delay: 0.85, stagger: 0.12, ease: 'power1.out' });
      const st = { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true };
      gsap.to(open, { current: 0.62, ease: 'power1.in', scrollTrigger: st });
      gsap.to('.near-l', { xPercent: -70, ease: 'none', scrollTrigger: st });
      gsap.to('.near-r', { xPercent: 70, ease: 'none', scrollTrigger: st });
      gsap.to('.hero-in', { yPercent: 22, ease: 'none', scrollTrigger: st });
    }, root);
    return () => c.revert();
  }, []);
  return (
    <section className="hero" ref={root}>
      <Strands openRef={open} alt="Collagen fibers under a microscope, stained coral red, hanging like a curtain that opens in the middle" />
      <div className="hero-in">
        <h1 tabIndex={-1}><span>Real research,</span> <span>with a mentor</span> <span>beside you.</span></h1>
        <p>Project MARS, the Medical Association of Research and Science, pairs high school students with research mentors. It’s online, you need no experience, and <span className="nb">one-on-one</span> mentoring is free.</p>
        <div className="acts"><a className="btn btn-red" href={forms.student}>Apply as a student</a><Link className="btn btn-line" to="join">Other ways to join</Link></div>
      </div>
      <i className="near near-l" style={{ backgroundImage: `url(${near})` }} aria-hidden="true" />
      <i className="near near-r" style={{ backgroundImage: `url(${near})` }} aria-hidden="true" />
    </section>
  );
}

/** Cartilage bridges two bones. Here it bridges a student and a mentor, and is drawn from one foot to the other. */
function Bridge() {
  const root = useRef<HTMLElement>(null);
  useIso(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION, () => {
      const st = { trigger: root.current, start: 'top 70%', end: 'bottom bottom', scrub: 0.3 };
      const tl = gsap.timeline({ scrollTrigger: st, defaults: { ease: 'none' } });
      tl.fromTo('.arch', { '--a': innerWidth < 900 ? '70deg' : '20deg' }, { '--a': '186deg', duration: 6 })
        .from('.foot-b', { opacity: 0, y: 14, duration: 0.8 }, 5)
        .to({}, { duration: 1.2 });
    }, root);
    return () => mm.revert();
  }, []);
  return (
    <section className="bridge" ref={root}>
      <div className="bridge-stage">
        <div className="arch"><Pic {...pic(slides.arch, '(max-width: 899px) 100vw, 92vw')} alt="A curved band of cartilage, standing like a bridge" height={1028} /></div>
        <p className="foot-a">A student with a question</p>
        <p className="foot-b">A mentor who has done research</p>
        <div className="bridge-say">
          <ScrollReveal baseOpacity={0.45} baseRotation={0} enableBlur={false} stagger={0.05} wordAnimationEnd="center 60%">
            Connective tissue holds a body together. Project MARS does that for students and research.
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

function Origin() {
  return (
    <section className="origin">
      <p className="origin-a">A group of high schoolers in Cumming, Georgia loved scientific inquiry and wanted their peers to have the same chance. Students still run every part of it.</p>
      <ul aria-label="Project MARS in numbers, as published by the organization">
        {figures.map((f) => <li key={f.label}><strong>{f.value}{f.value === 32 ? '' : '+'}</strong> {f.label}</li>)}
      </ul>
      <Link to="about" className="lnk">About the organization</Link>
    </section>
  );
}

const land: { s: Slide; note: string }[] = [
  { s: slides.growth, note: 'Cartilage, still growing' },
  { s: slides.muscle, note: 'Muscle, built for work' },
  { s: slides.waves, note: 'Fibers, laid down line by line' },
];
/** One long landscape. Scrolling walks sideways through it, and each program stands in its own country. */
function Walk() {
  const root = useRef<HTMLElement>(null);
  const [on, setOn] = useState(0);
  const st = useRef<ScrollTrigger | null>(null);
  useIso(() => {
    const mm = gsap.matchMedia();
    mm.add(`(min-width: 900px) and (min-height: 560px) and ${MOTION}`, () => {
      const el = root.current!;
      el.classList.add('is-walk');
      const tl = gsap.timeline({ defaults: { ease: 'none' } });
      tl.to('.walk-track', { xPercent: -200 / 3, duration: 1 }, 0);
      gsap.utils.toArray<HTMLElement>('.land').forEach((l, i) => {
        // Hills move slower than the words in front of them.
        tl.fromTo(l.querySelector('img'), { xPercent: -8 - i * 5 }, { xPercent: 12 - i * 5, duration: 1 }, 0);
      });
      st.current = ScrollTrigger.create({ trigger: el, start: 'top top', end: 'bottom bottom', scrub: 0.5, animation: tl, onUpdate: (s) => setOn(Math.round(s.progress * 2)) });
      return () => { el.classList.remove('is-walk'); st.current = null; };
    }, root);
    mm.add(`(max-width: 899px) and ${MOTION}`, () => {
      gsap.utils.toArray<HTMLElement>('.land').forEach((l) => gsap.fromTo(l.querySelector('img'), { scale: 1.3, yPercent: -6 }, { scale: 1, yPercent: 4, ease: 'none', scrollTrigger: { trigger: l, start: 'top bottom', end: 'bottom top', scrub: true } }));
    }, root);
    return () => mm.revert();
  }, []);
  const jump = (i: number) => {
    const s = st.current; if (!s) return;
    const y = s.start + ((s.end - s.start) * i) / 2;
    if (lenis) lenis.scrollTo(y, { duration: 1.4 }); else scrollTo(0, y);
  };
  return (
    <section className="walk" ref={root} aria-labelledby="walk-h">
      <div className="walk-stage">
        <h2 id="walk-h">Three programs</h2>
        <div className="walk-track">
          {programs.map((p, i) => (
            <article key={p.id} className={`land land-${p.id}`} onFocus={(e) => e.target.matches(':focus-visible') && jump(i)}>
              <Pic {...pic(land[i].s, '(max-width: 899px) 178vw, 115vw')} alt="" />
              <div className="land-in">
                <h3>{p.name}</h3>
                <p className="land-line">{p.line}</p>
                <p>{p.forWhom}. {p.weeks.length ? p.length + '.' : 'A first course, start to finish.'}</p>
                <Link to="programs" sub={p.id} className="btn btn-deep">See {p.short}</Link>
              </div>
              <p className="land-note">{land[i].note}</p>
            </article>
          ))}
        </div>
        <p className="walk-cap" aria-hidden="true" key={on}>{land[on].note}</p>
        <div className="walk-nav" role="group" aria-label="Programs">{programs.map((p, i) => <button key={p.id} aria-pressed={on === i} onClick={() => jump(i)}>{p.short}</button>)}</div>
      </div>
    </section>
  );
}

const way: [string, string][] = [
  ['Apply', 'The student form asks what you want to study, when you are free and which mentor you would like.'],
  ['Get matched', 'Project MARS pairs you with a mentor by availability. If yours is full, you can wait or start with someone else.'],
  ['Write back', 'Your mentor emails first. Reply within 48 hours to keep your place.'],
  ['Do the research', 'Meet online, alone with your mentor or with a pod. Guest speakers join every month.'],
  ['Show your work', 'You finish with an abstract, a research paper and a talk at the virtual symposium.'],
];
const fiber = (dx: number, wob: number) => `M${500 + dx} 0C${500 + dx} 120 ${250 + dx * wob} 120 ${250 + dx * wob} 250S${750 - dx} 380 ${750 - dx} 520S${250 + dx} 650 ${250 + dx} 790S${750 + dx * wob} 920 ${750 + dx * wob} 1060S${500 - dx} 1210 ${500 - dx} 1330V1400`;
function Way() {
  const root = useRef<HTMLElement>(null);
  useIso(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION, () => {
      gsap.utils.toArray<SVGPathElement>('.way-thread path').forEach((p, i) => gsap.fromTo(p, { strokeDashoffset: 1000 }, { strokeDashoffset: 0, ease: 'none', scrollTrigger: { trigger: '.way-in', start: 'top 88%', end: `bottom ${62 + i * 6}%`, scrub: 0.4 } }));
      gsap.utils.toArray<HTMLElement>('.way li').forEach((li) => gsap.from(li.children, { y: 34, duration: 0.8, stagger: 0.08, ease: 'power3.out', scrollTrigger: { trigger: li, start: 'top 72%', toggleActions: 'play none none reverse' } }));
    }, root);
    return () => mm.revert();
  }, []);
  return (
    <section className="way" ref={root}>
      <h2>From application to symposium</h2>
      <div className="way-in">
        <svg className="way-thread" viewBox="0 0 1000 1400" preserveAspectRatio="none" aria-hidden="true">
          {[[0, 1, '#d13350', 7], [16, 0.2, '#ef8f94', 4], [-14, 1.8, '#8f1c33', 3], [28, -0.6, '#f4b7ab', 3]].map(([d, w, c, s]) => <path key={c} d={fiber(d as number, w as number)} pathLength={1000} stroke={c as string} strokeWidth={s} />)}
        </svg>
        <ol>{way.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ol>
      </div>
      <ul className="way-end" aria-label="What you hand in">{outputs.map((o) => <li key={o.name}><h3>{o.name}</h3><p>{o.text}</p></li>)}</ul>
    </section>
  );
}

export const fieldSlide: Record<FieldId, Slide> = { neuro: slides.neuron, cancer: slides.cells, molecular: slides.bud, equity: slides.blood, environment: slides.ridge, physics: slides.waves };
function Fields() {
  const [f, setF] = useState<FieldId>('cancer');
  return (
    <section className="fb">
      <h2>Choose a field to explore</h2>
      <ul>
        {fields.map((x) => {
          const on = x.id === f, who = mentorsIn(x.id);
          return (
            <li key={x.id} className={on ? 'is-on' : ''}>
              <div className="fb-text">
                <h3><button aria-expanded={on} onClick={() => setF(x.id)}>{x.name}</button></h3>
                <div className="fb-more" inert={!on}><div><p>{x.text}</p><p>{who.map((m) => m.name).join(', ')}</p><Link to="mentors" sub={x.id} className="lnk">Read about {who.length === 1 ? 'this mentor' : `these ${who.length} mentors`}</Link></div></div>
              </div>
              <div className="fb-pic" onClick={() => setF(x.id)}><Pic {...pic(fieldSlide[x.id], '(max-width: 899px) 100vw, 60vw')} alt="" /></div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export const roleSlide: Record<RoleId, Slide> = { student: slides.pinkfib, mentor: slides.muscle, chapter: slides.ridge, ambassador: slides.blood, council: slides.wmuscle };
function Place() {
  const [id, setId] = useState<RoleId>('student');
  const r = role(id);
  return (
    <section className="place">
      <div className="place-art" aria-hidden="true">{roles.map((x) => <Pic key={x.id} {...pic(roleSlide[x.id], '(max-width: 899px) 220vw, 100vw')} className={x.id === id ? 'is-on' : ''} alt="" />)}</div>
      <div className="place-in">
        <h2>Find your place in it</h2>
        <div role="group" aria-label="Roles">{roles.map((x) => <button key={x.id} aria-pressed={x.id === id} onClick={() => setId(x.id)} onPointerMove={(e) => e.pointerType === 'mouse' && (e.movementX || e.movementY) && setId(x.id)}>{x.name}</button>)}</div>
        <div className="place-say" aria-live="polite"><p>{r.line} {r.who}</p><Link to="join" sub={r.id} className="btn btn-deep">What it takes</Link></div>
      </div>
    </section>
  );
}

export function Home() {
  return <><div className="dawn"><Hero /><Bridge /><Origin /></div><Walk /><Way /><Fields /><Place /></>;
}
