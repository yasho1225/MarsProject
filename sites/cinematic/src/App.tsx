import { useCallback, useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { org, forms, partner, type Route } from '../../shared/content';
import { Email } from '../../shared/Email';
import { Link, Router, useRouter, type Loc } from '../../shared/router';
import { lenis, reduced, scrollToEl, scrollToTop, startSmooth } from '../../shared/smooth';
import { Home } from './Home';
import { Programs } from './Programs';
import { About, Join, Mentors, Privacy, Questions } from './Pages';
import { slides, src, srcSet } from './slides';

const nav: [Route, string][] = [['programs', 'Programs'], ['mentors', 'Mentors'], ['about', 'About'], ['questions', 'Questions']];
const pages: Record<Route, () => React.JSX.Element> = { home: Home, programs: Programs, mentors: Mentors, about: About, join: Join, questions: Questions, privacy: Privacy };

function Header() {
  const [open, setOpen] = useState(false);
  const { loc } = useRouter();
  const btn = useRef<HTMLButtonElement>(null);
  const bar = useRef<HTMLElement>(null);
  const [set, setSet] = useState(false);
  useEffect(() => setOpen(false), [loc.route]);
  useEffect(() => {
    let y = scrollY;
    const on = () => {
      const el = bar.current; if (!el) return;
      const now = scrollY;
      setSet(now > 40 || loc.route !== 'home');
      if (Math.abs(now - y) > 6) { el.classList.toggle('is-away', now > y && now > 500); y = now; }
    };
    on(); addEventListener('scroll', on, { passive: true });
    return () => removeEventListener('scroll', on);
  }, [loc.route]);
  useEffect(() => {
    document.documentElement.classList.toggle('menu-open', open);
    if (open) lenis?.stop(); else lenis?.start();
    const main = document.querySelectorAll<HTMLElement>('main, footer');
    main.forEach((m) => (m.inert = open));
    if (!open) return;
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpen(false); btn.current?.focus(); } };
    const mq = matchMedia('(min-width: 900px)'); const close = () => mq.matches && setOpen(false);
    addEventListener('keydown', key); mq.addEventListener('change', close);
    return () => { removeEventListener('keydown', key); mq.removeEventListener('change', close); main.forEach((m) => (m.inert = false)); };
  }, [open]);
  return (
    <header ref={bar} className={`bar ${set || loc.route !== 'home' ? 'is-set' : ''} ${open ? 'is-open' : ''}`} onFocus={() => bar.current?.classList.remove('is-away')}>
      <Link to="home" className="mark">Project MARS</Link>
      <nav aria-label="Main" id="menu" className="bar-nav">
        {nav.map(([r, n]) => <Link key={r} to={r}>{n}</Link>)}
        <Link to="join" className="btn btn-dye">Apply</Link>
      </nav>
      <button ref={btn} className="bar-toggle" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
    </header>
  );
}

function Footer() {
  const home = useRouter().loc.route === 'home';
  return (
    <footer className={`foot ${home ? '' : 'is-short'}`}>
      {home && <img className="foot-art" src={src(slides.neuronWide)} srcSet={srcSet(slides.neuronWide)} sizes="(max-width: 899px) 220vw, 100vw" alt="" loading="lazy" width={2000} height={1128} />}
      <div className="foot-in">
        {home && <>
        <p className="foot-line">Bring a question.<br />Leave with a paper.</p>
        <div className="foot-act">
          <a className="btn btn-light" href={forms.student}>Open the student form</a>
          <Link to="questions" className="lnk">Ask something first</Link>
        </div>
        </>}
        <div className="foot-cols">
          <div><h2>Project MARS</h2><p>{org.full}. A student-led organization founded in Cumming, Georgia.</p></div>
          <nav aria-label="Footer"><h2>Pages</h2>{nav.map(([r, n]) => <Link key={r} to={r}>{n}</Link>)}<Link to="join">Join</Link><Link to="privacy">Privacy and credits</Link></nav>
          <div><h2>Contact</h2><a href={`mailto:${org.email}`} className="break"><Email /></a><a href={org.instagram}>{org.instagramHandle} on Instagram</a><a href={org.blog}>Research blog</a></div>
          <div><h2>Partner</h2><p>{partner.name}, {partner.full}</p></div>
        </div>
        <p className="foot-note">Design preview, not the official website. Project MARS is live at <a href={org.official}>projectmars.squarespace.com</a>.</p>
      </div>
    </footer>
  );
}

function Shell() {
  const { loc } = useRouter();
  const Page = pages[loc.route];
  const seen = useRef(loc.route);
  useEffect(() => {
    if (seen.current !== loc.route) {
      seen.current = loc.route;
      scrollToTop();
      document.querySelector<HTMLElement>('main h1')?.focus({ preventScroll: true });
    }
    const id = setTimeout(() => {
      ScrollTrigger.refresh();
      const el = loc.route === 'home' && loc.sub ? document.getElementById(loc.sub) : null;
      if (el) scrollToEl(el, 0, true);
    }, 120);
    return () => clearTimeout(id);
  }, [loc]);
  return (
    <>
      <a href="#main" className="skip" onClick={(e) => { e.preventDefault(); document.getElementById('main')?.focus(); }}>Skip to content</a>
      <Header />
      <main id="main" tabIndex={-1} key={loc.route} className={`page-${loc.route}`}><Page /></main>
      <Footer />
    </>
  );
}

export function App({ initial }: { initial: Loc }) {
  const iris = useRef<HTMLDivElement>(null);
  const from = useRef([0.5, 0.5]);
  useEffect(() => {
    const stop = startSmooth(0.1);
    const at = (e: PointerEvent) => { from.current = [e.clientX, e.clientY]; };
    addEventListener('pointerdown', at, { passive: true });
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    return () => { stop(); removeEventListener('pointerdown', at); };
  }, []);
  // Page change: the lens closes over the point you pressed, then the next page comes into focus.
  const transition = useCallback((swap: () => void) => {
    const el = iris.current;
    if (!el || reduced()) return swap();
    const [x, y] = from.current, r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    gsap.killTweensOf(el);
    gsap.timeline()
      .set(el, { display: 'block', opacity: 1, clipPath: `circle(0px at ${x}px ${y}px)` })
      .to(el, { clipPath: `circle(${r}px at ${x}px ${y}px)`, duration: 0.42, ease: 'power3.inOut' })
      .add(swap)
      .to(el, { opacity: 0, duration: 0.45, ease: 'power2.out' }, '+=0.06')
      .fromTo('main', { filter: 'blur(9px)' }, { filter: 'blur(0px)', duration: 0.5, ease: 'power2.out', clearProps: 'filter' }, '<')
      .set(el, { display: 'none' });
  }, []);
  return (
    <Router initial={initial} transition={transition}>
      <Shell />
      <div ref={iris} className="iris" aria-hidden="true" />
    </Router>
  );
}
