import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { fields, figures, forms, mentorsIn, outputs, programs, roles, type FieldId } from '../../shared/content';
import { Link } from '../../shared/router';
import { lenis, reduced } from '../../shared/smooth';
import ScrollReveal from '../../shared/reactbits/ScrollReveal';
import { Pic } from '../../shared/Pic';
import { Stain } from './Stain';
import { slides, src, srcSet, type Slide } from './slides';

export const useIso = typeof window === 'undefined' ? useEffect : useLayoutEffect;

function Hero() {
  const root = useRef<HTMLElement>(null);
  const [small, setSmall] = useState(false);
  useIso(() => setSmall(innerWidth < 900 && innerHeight > innerWidth), []);
  const blur = useRef(0) as { current: number; draw?: () => void };
  useIso(() => {
    if (reduced()) return;
    const c = gsap.context(() => {
      // Entrance: the page is racked into focus while the dye spreads.
      gsap.from('.hero h1 .ln', { filter: 'blur(14px)', opacity: 0, duration: 1.3, stagger: 0.14, ease: 'power2.out', clearProps: 'filter' });
      gsap.from('.hero-side', { opacity: 0, duration: 1, delay: 0.55, ease: 'power1.out' });
      // Leaving: the slide drops out of focus as the next one is brought up.
      gsap.to(blur, { current: 5, ease: 'none', onUpdate: () => blur.draw?.(), scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom 15%', scrub: true } });
      gsap.to('.hero-copy', { yPercent: -14, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true } });
    }, root);
    return () => c.revert();
  }, []);
  return (
    <section className="hero" ref={root}>
      <Stain key={String(small)} slide={small ? slides.neuronWide : slides.neuron} phone={slides.neuronWide} alt="A stained motor neuron from a spinal cord, violet on pale lilac, its branches reaching across the slide" intro eager pointer zoom={small ? 1.62 : 1.16} focus={small ? [0.45, 0.34] : [0.44, 0.52]} from={small ? [0.55, 0.68] : [0.7, 0.56]} blurRef={blur} className="hero-art" />
      <div className="hero-copy">
        <h1 tabIndex={-1}><span className="ln">Start real research</span> <span className="ln">in high school.</span></h1>
        <div className="hero-side">
          <p>Project MARS, the Medical Association of Research and Science, matches you with a mentor and guides you online from first question to finished paper. No experience needed. <span className="nb">One-on-one</span> mentoring is free.</p>
          <div className="acts"><a className="btn btn-dye" href={forms.student}>Apply as a student</a><Link className="btn btn-line" to="join">Other ways to join</Link></div>
        </div>
      </div>
      <nav className="hero-progs" aria-label="Programs">
        {programs.map((p) => <Link key={p.id} to="programs" sub={p.id}><b>{p.name}</b><span>{p.forWhom}</span></Link>)}
      </nav>
    </section>
  );
}

const lenses: Slide[] = [slides.rings, slides.trifolium, slides.epithelium];
function Mission() {
  const root = useRef<HTMLElement>(null);
  useIso(() => {
    if (reduced()) return;
    const c = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.fig').forEach((el, i) => {
        gsap.fromTo(el, { y: 60 + i * 70 }, { y: -20 - i * 34, ease: 'none', scrollTrigger: { trigger: '.figs', start: 'top bottom', end: 'bottom top', scrub: true } });
        gsap.fromTo(el.querySelector('img'), { scale: 1.7, rotate: -14 }, { scale: 1.3, rotate: 6, ease: 'none', scrollTrigger: { trigger: '.figs', start: 'top bottom', end: 'bottom top', scrub: true } });
      });
    }, root);
    return () => c.revert();
  }, []);
  return (
    <section className="mission" ref={root}>
      <div className="mission-text">
        <ScrollReveal baseOpacity={0.5} baseRotation={0} enableBlur={false} stagger={0.06} highlightColor="#c81f6b" wordAnimationEnd="center 66%">
          A group of high schoolers in Cumming, Georgia wanted research to be open to every student. So they built Project MARS: mentors, programs and a community that students run themselves.
        </ScrollReveal>
        <Link to="about" className="lnk">About the organization</Link>
      </div>
      <ul className="figs" aria-label="Project MARS in numbers, as published by the organization">
        {figures.map((f, i) => (
          <li key={f.label} className="fig" style={{ '--r': Math.sqrt(f.value / 150) } as React.CSSProperties}>
            <Pic src={src(lenses[i])} srcSet={srcSet(lenses[i])} sizes="(max-width: 699px) 146vw, 72vw" alt="" width={900} height={508} style={{ objectPosition: `${lenses[i].x * 100}% ${lenses[i].y * 100}%` }} />
            <p><strong>{f.value}{f.value === 32 ? '' : '+'}</strong> {f.label}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

const steps = [slides.pineWhole, slides.pineCambium, slides.pineCork];
function Objective() {
  const root = useRef<HTMLElement>(null);
  const [on, setOn] = useState(0);
  const st = useRef<ScrollTrigger | null>(null);
  useIso(() => {
    const mm = gsap.matchMedia();
    mm.add('(min-width: 900px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)', () => {
      const el = root.current!;
      el.classList.add('is-pinned');
      const pics = gsap.utils.toArray<HTMLElement>('.obj-lens img', el);
      const tl = gsap.timeline({ defaults: { ease: 'none' } });
      gsap.set(pics.slice(1), { autoAlpha: 0, scale: 1 });
      tl.to(pics[0], { scale: 1.14, duration: 0.7 });
      pics.slice(1).forEach((p, i) => {
        // Same stem, higher magnification: push through one view into the next.
        tl.to(pics[i], { scale: 3.4, duration: 0.62, ease: 'power2.in' })
          .to(pics[i], { autoAlpha: 0, duration: 0.24 }, '-=0.24')
          .to(p, { autoAlpha: 1, duration: 0.24 }, '<')
          .to(p, { scale: 1.3, duration: 0.62, ease: 'power2.out' }, '<')
          .to(p, { scale: 1.42, duration: 0.7 });
      });
      tl.to('.obj-ring', { rotate: 240, duration: tl.duration() }, 0);
      const cuts = [0.31, 0.7];
      st.current = ScrollTrigger.create({ trigger: el, start: 'top top', end: 'bottom bottom', scrub: 0.4, animation: tl, onUpdate: (s) => setOn(cuts.filter((c) => s.progress > c).length) });
      return () => { el.classList.remove('is-pinned'); st.current = null; };
    }, root);
    // Without room for the pinned lens, each view still magnifies as it passes.
    mm.add('(max-width: 899px) and (prefers-reduced-motion: no-preference), (max-height: 599px) and (prefers-reduced-motion: no-preference)', () => {
      gsap.utils.toArray<HTMLElement>('.obj-inline img').forEach((im) => gsap.fromTo(im, { scale: 1 }, { scale: 1.9, ease: 'none', scrollTrigger: { trigger: im.parentElement, start: 'top 90%', end: 'bottom 15%', scrub: true } }));
    }, root);
    return () => mm.revert();
  }, []);
  const jump = (i: number) => {
    const s = st.current; if (!s) return;
    const y = s.start + (s.end - s.start) * [0.06, 0.52, 0.96][i];
    if (lenis) lenis.scrollTo(y, { duration: 1.1 }); else scrollTo(0, y);
  };
  return (
    <section className="obj" ref={root} data-on={on}>
      <div className="obj-stage">
        <h2>Three programs,<br />each a closer look</h2>
        <div className="obj-lens" aria-hidden="true">
          <svg className="obj-ring" viewBox="0 0 400 400">{Array.from({ length: 120 }, (_, i) => <line key={i} x1="200" x2="200" y1={i % 10 ? 4 : 0} y2={i % 10 ? 9 : 14} transform={`rotate(${i * 3} 200 200)`} />)}</svg>
          <div className="obj-glass">{steps.map((s) => <Pic key={s.file} src={src(s)} srcSet={srcSet(s)} sizes="(min-width: 900px) 118vh, 1px" alt="" width={1500} height={846} style={{ objectPosition: `${s.x * 100}% ${s.y * 100}%` }} />)}</div>
        </div>
        <ol className="obj-list">
          {programs.map((p, i) => (
            <li key={p.id} className={on === i ? 'is-on' : ''}>
              <span className="obj-inline"><Pic src={src(steps[i])} srcSet={srcSet(steps[i])} sizes="(min-width: 900px) 1px, 130vw" alt="" width={1500} height={846} style={{ objectPosition: `${steps[i].x * 100}% ${steps[i].y * 100}%` }} /></span>
              <button className="obj-name" onClick={() => jump(i)} aria-current={on === i ? 'step' : undefined}>{p.name}</button>
              <div className="obj-body"><div>
                <p className="obj-line">{p.line}</p>
                <p className="obj-meta">{p.forWhom}. {p.weeks.length ? p.length + '.' : 'A first course, start to finish.'}</p>
                <Link to="programs" sub={p.id} className="btn btn-light">See {p.short}</Link>
              </div></div>
            </li>
          ))}
        </ol>
        <p className="obj-cap" aria-hidden="true">{['A pine stem, whole', 'The same kind of stem, at its growth layer', 'Closer still: single cork cells'][on]}</p>
      </div>
    </section>
  );
}

const plates = [slides.wood, slides.villi, slides.stomata];
function Outputs() {
  const root = useRef<HTMLElement>(null);
  const [hot, setHot] = useState(-1);
  useIso(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo('.plate', { '--lift': 0 }, { '--lift': 1, ease: 'none', stagger: 0, scrollTrigger: { trigger: '.plates', start: 'top 92%', end: 'center 48%', scrub: 0.5 } });
    }, root);
    return () => mm.revert();
  }, []);
  return (
    <section className="outs" ref={root}>
      <div className="outs-text">
        <h2>You finish with work you can show</h2>
        <p>Every program ends in a research project, on your own or with a group. You hand in three things.</p>
        <ul>
          {outputs.map((o, i) => <li key={o.name} className={hot === i ? 'is-hot' : ''} onPointerEnter={() => setHot(i)} onPointerLeave={() => setHot(-1)}><h3>{o.name}</h3><p>{o.text}</p></li>)}
        </ul>
      </div>
      <div className="plates" aria-hidden="true">
        {outputs.map((o, i) => (
          <div key={o.name} className={`plate ${hot === i ? 'is-hot' : ''}`} style={{ '--i': 2 - i, zIndex: 3 - i } as React.CSSProperties}>
            <span className="plate-tag">{o.name}</span>
            <Pic src={src(plates[i])} srcSet={srcSet(plates[i])} sizes="(max-width: 899px) 70vw, 40vw" alt="" width={1700} height={960} />
          </div>
        ))}
      </div>
    </section>
  );
}

export const fieldSlide: Record<FieldId, Slide> = {
  neuro: slides.neuronWide, cancer: slides.cells, molecular: slides.nuclei, equity: slides.epithelium, environment: slides.myriophyllum, physics: slides.wood,
};
function Fields() {
  const [f, setF] = useState<FieldId>('molecular');
  const cur = fields.find((x) => x.id === f)!;
  const s = fieldSlide[f];
  return (
    <section className="flds">
      <div className="flds-list">
        <h2>What do you want to look into?</h2>
        <div role="group" aria-label="Research fields">
          {fields.map((x) => <button key={x.id} aria-pressed={f === x.id} onClick={() => setF(x.id)}>{x.name}</button>)}
        </div>
      </div>
      <div className="flds-view">
        <Stain slide={s} alt={`${s.name}, stained`} from={[0.1, 0.5]} />
        <div className="flds-card" aria-live="polite">
          <p>{cur.text}</p>
          <p className="flds-who">{mentorsIn(f).map((m) => m.name).join(', ')}</p>
          <Link to="mentors" sub={f} className="lnk">Read about {mentorsIn(f).length === 1 ? 'this mentor' : `these ${mentorsIn(f).length} mentors`}</Link>
        </div>
      </div>
    </section>
  );
}

const doors = [slides.villi, slides.pineCambium, slides.trifolium, slides.epithelium, slides.pineCork];
function Doors() {
  const [on, setOn] = useState(0);
  return (
    <section className="doors-sec">
      <h2>Find your place in it</h2>
      <div className="doors">
        {roles.map((r, i) => (
          <article key={r.id} className={`door ${on === i ? 'is-on' : ''}`} onPointerEnter={(e) => e.pointerType === 'mouse' && setOn(i)}>
            <Pic src={src(doors[i])} srcSet={srcSet(doors[i])} sizes="(max-width: 899px) 700px, 1000px" alt="" width={1700} height={960} style={{ objectPosition: `${doors[i].x * 100}% ${doors[i].y * 100}%` }} />
            <h3><button aria-expanded={on === i} onClick={() => setOn(i)}>{r.name}</button></h3>
            <div className="door-body" inert={on !== i}><p>{r.line}</p><p>{r.who}</p><Link to="join" sub={r.id} className="btn btn-light">What it takes</Link></div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function Home() {
  return <><Hero /><Mission /><Objective /><Outputs /><Fields /><Doors /></>;
}
