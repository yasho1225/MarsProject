import { useEffect, useRef, useState, type ReactNode } from 'react';
import { COMMA, QUESTION } from './comma-path';
import { email, files, links, nav, type PageId } from './content';
import { gsap, useMotion } from './motion';

export function Comma({ className = '' }: { className?: string }) {
  return <svg className={`comma ${className}`} viewBox="0 0 243 590" aria-hidden="true" focusable="false"><path d={COMMA} /></svg>;
}

/** The main button. */
export function Apply({ href = links.student, children = 'Apply as a student', invert = false }: { href?: string; children?: ReactNode; invert?: boolean }) {
  return <a className={`button${invert ? ' invert' : ''}`} href={href}>{children}</a>;
}

const Lines = ({ lines, className = '' }: { lines: string[]; className?: string }) => (
  <span className={className} aria-hidden="true">
    {lines.map((line, i) => <span className="step-line" key={line}><span style={{ animationDelay: `${i * 0.09}s` }}>{line}</span></span>)}
  </span>
);

/** A headline set in stepped lines. CSS unmasks them, so it never waits for the script. `narrow` gives phones their own breaks. */
export function Steps({ lines, narrow }: { lines: string[]; narrow?: string[] }) {
  return (
    <h1 className="steps" aria-label={lines.join(' ')}>
      <Lines lines={lines} className={narrow ? 'wide' : ''} />
      {narrow && <Lines lines={narrow} className="narrow" />}
    </h1>
  );
}

/** Opening of an inner page: stepped headline, one short paragraph, and marks that swing into place one after another. */
export function Top({ lines, marks = 1, question = false, children, after }: { lines: string[]; marks?: number; question?: boolean; children?: ReactNode; after?: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  useMotion(ref, root => {
    gsap.to(root.querySelector('.marks'), { yPercent: 14, ease: 'none', scrollTrigger: { trigger: root, start: 'top top', end: 'bottom top', scrub: 0.6 } });
  });
  return (
    <section className="top" data-ground="butter" ref={ref}>
      <div className={`marks marks-${question ? 'question' : marks}`} aria-hidden="true">
        {question
          ? <svg className="comma" viewBox={QUESTION.box} focusable="false"><path d={QUESTION.path} /></svg>
          : Array.from({ length: marks }, (_, i) => <Comma key={i} />)}
      </div>
      <Steps lines={lines} />
      {children && <p>{children}</p>}
      {after}
    </section>
  );
}

export function Header({ current }: { current: PageId }) {
  const ref = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  // The bar takes the ground of the section beneath it, and steps aside while you read down.
  useEffect(() => {
    const bar = ref.current!;
    let last = window.scrollY, frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const middle = bar.offsetHeight / 2;
      const under = [...document.querySelectorAll<HTMLElement>('[data-ground]')].find(s => {
        const box = s.getBoundingClientRect();
        return box.top <= middle && box.bottom > middle;
      });
      if (under) bar.dataset.on = under.dataset.ground;
      if (Math.abs(y - last) > 6 || y < 80) {
        bar.classList.toggle('away', y > last && y > 160 && !bar.contains(document.activeElement));
        last = y;
      }
    };
    const onScroll = () => { frame ||= requestAnimationFrame(update); };
    update();
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', onScroll);
    return () => { cancelAnimationFrame(frame); removeEventListener('scroll', onScroll); removeEventListener('resize', onScroll); };
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('menu-open', open);
    if (!open) return;
    const wide = matchMedia('(min-width: 860px)');
    const close = () => setOpen(false);
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { close(); toggle.current?.focus(); } };
    addEventListener('keydown', onKey);
    wide.addEventListener('change', close);
    const rest = document.querySelectorAll<HTMLElement>('#main, .closing');
    rest.forEach(el => { el.inert = true; });
    return () => { removeEventListener('keydown', onKey); wide.removeEventListener('change', close); rest.forEach(el => { el.inert = false; }); };
  }, [open]);

  return (
    <header className={`bar${open ? ' open' : ''}`} ref={ref} data-on={'butter'}>
      <a className="wordmark" href={files.home} aria-current={current === 'home' ? 'page' : undefined}>Project MARS</a>
      <button className="menu-toggle" type="button" ref={toggle} aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
      <nav id="menu" aria-label="Main">
        <ul>
          {nav.map(([id, label], i) => (
            <li key={id}><a href={files[id]} aria-current={current === id ? 'page' : undefined}>{label}</a>{i < nav.length - 1 && <span aria-hidden="true">,</span>}</li>
          ))}
        </ul>
        <a className="bar-apply" href={links.student}>Apply</a>
      </nav>
    </header>
  );
}

const endings: Partial<Record<PageId, string>> = {
  home: 'Tell us what you’re curious about', programs: 'Choose one and apply', mentors: 'Ask for a mentor by name',
  involved: 'In high school yourself?', questions: 'Ready to fill in the form?'
};

/** Last section of every page. The two marks from the opening come back together around the call to apply. */
export function Closing({ page }: { page: PageId }) {
  const ref = useRef<HTMLElement>(null);
  useMotion(ref, root => {
    const [left, right] = root.querySelectorAll('.meet .comma');
    if (!left) return;
    const scrollTrigger = { trigger: root, start: 'top 85%', end: 'top 10%', scrub: 0.6 };
    gsap.fromTo(left, { xPercent: page === 'home' ? -70 : -40, rotate: 120 }, { xPercent: 0, rotate: 180, ease: 'none', scrollTrigger });
    gsap.fromTo(right, { xPercent: page === 'home' ? 70 : 40, rotate: -60 }, { xPercent: 0, rotate: 0, ease: 'none', scrollTrigger });
  });
  return (
    <footer className={`closing${page === 'home' ? '' : ' short'}`} data-ground="ox" ref={ref}>
      {endings[page] && <div className="closing-top">
        <div className="closing-words">
          <h2>{endings[page]}</h2>
          <p>The student form asks for your grade, your interests and when you’re free. If you’re under 18, talk it over with a parent or guardian first.</p>
          <Apply invert />
        </div>
        <div className="meet" aria-hidden="true"><Comma /><Comma /></div>
      </div>}
      <div className="closing-foot">
        <p className="address"><a href={links.email}>{email}</a></p>
        <ul>
          <li><a href={files.programs}>Programs</a></li>
          <li><a href={files.mentors}>Mentors</a></li>
          <li><a href={files.involved}>Get involved</a></li>
          <li><a href={files.questions}>Questions</a></li>
          <li><a href={links.blog}>Research blog</a></li>
          <li><a href={links.instagram}>Instagram</a></li>
          <li><a href={files.privacy}>Privacy and credits</a></li>
        </ul>
        <p className="legal">Project MARS, the Medical Association of Research and Science, is a 501(c)(3) nonprofit.</p>
      </div>
    </footer>
  );
}
