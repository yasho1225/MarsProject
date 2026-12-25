import { useCallback, useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { org, forms, partner, type Route } from '../../shared/content';
import { Email } from '../../shared/Email';
import { Pic } from '../../shared/Pic';
import { Link, Router, useRouter, type Loc } from '../../shared/router';
import { lenis, reduced, scrollToEl, scrollToTop, startSmooth } from '../../shared/smooth';
import { Home } from './Home';
import { About, Join, Mentors, Privacy, Programs, Questions } from './Pages';
import { pic, slides, src } from './slides';
const curtain = src(slides.collagen).replace('.webp', '-1200.webp');

const left: [Route, string][] = [['programs', 'Programs'], ['mentors', 'Mentors']];
const right: [Route, string][] = [['about', 'About'], ['questions', 'Questions']];
const pages: Record<Route, () => React.JSX.Element> = { home: Home, programs: Programs, mentors: Mentors, about: About, join: Join, questions: Questions, privacy: Privacy };

function Header() {
  const [open, setOpen] = useState(false);
  const [set, setSet] = useState(false);
  const { loc } = useRouter();
  const btn = useRef<HTMLButtonElement>(null);
  useEffect(() => setOpen(false), [loc.route]);
  useEffect(() => { const on = () => setSet(scrollY > 40); on(); addEventListener('scroll', on, { passive: true }); return () => removeEventListener('scroll', on); }, []);
  useEffect(() => {
    document.documentElement.classList.toggle('menu-open', open);
    if (open) lenis?.stop(); else lenis?.start();
    const rest = document.querySelectorAll<HTMLElement>('main, footer');
    rest.forEach((m) => (m.inert = open));
    if (!open) return;
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpen(false); btn.current?.focus(); } };
    const mq = matchMedia('(min-width: 900px)'), close = () => mq.matches && setOpen(false);
    addEventListener('keydown', key); mq.addEventListener('change', close);
    return () => { removeEventListener('keydown', key); mq.removeEventListener('change', close); rest.forEach((m) => (m.inert = false)); };
  }, [open]);
  return (
    <header className={`top ${set ? 'is-set' : ''} ${open ? 'is-open' : ''}`}>
      <Link to="home" className="mark">Project MARS</Link>
      <button ref={btn} className="top-toggle" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
      <nav aria-label="Main" id="menu" className="top-nav">
        <div>{left.map(([r, n]) => <Link key={r} to={r}>{n}</Link>)}</div>
        <div>{right.map(([r, n]) => <Link key={r} to={r}>{n}</Link>)}<Link to="join" className="btn btn-red">Apply</Link></div>
      </nav>
    </header>
  );
}

function Footer() {
  const home = useRouter().loc.route === 'home';
  return (
    <footer className={`foot ${home ? '' : 'is-short'}`}>
      {home && (
        <div className="foot-night">
          <Pic {...pic(slides.web, '(max-width: 899px) 220vw, 125vw')} alt="" height={1644} />
          <div className="foot-say">
            <p>Your question belongs here.</p>
            <a className="btn btn-pale" href={forms.student}>Apply as a student</a>
            <Link to="questions" className="lnk">Ask something first</Link>
          </div>
        </div>
      )}
      <div className="foot-cols">
        <div><h2>Project MARS</h2><p>{org.full}. A student-led organization founded in Cumming, Georgia.</p></div>
        <nav aria-label="Footer"><h2>Pages</h2>{[...left, ...right].map(([r, n]) => <Link key={r} to={r}>{n}</Link>)}<Link to="join">Join</Link><Link to="privacy">Privacy and credits</Link></nav>
        <div><h2>Contact</h2><a href={`mailto:${org.email}`}><Email /></a><a href={org.instagram}>{org.instagramHandle} on Instagram</a><a href={org.blog}>Research blog</a></div>
        <div><h2>Partner</h2><p>{partner.name}, {partner.full}</p></div>
      </div>
      <p className="foot-note">Design preview, not the official website. Project MARS is live at <a href={org.official}>projectmars.squarespace.com</a>.</p>
    </footer>
  );
}

function Shell() {
  const { loc } = useRouter();
  const Page = pages[loc.route];
  const seen = useRef(loc.route);
  useEffect(() => {
    if (seen.current !== loc.route) { seen.current = loc.route; scrollToTop(); document.querySelector<HTMLElement>('main h1')?.focus({ preventScroll: true }); }
    const id = setTimeout(() => { ScrollTrigger.refresh(); const el = loc.route === 'home' && loc.sub ? document.getElementById(loc.sub) : null; if (el) scrollToEl(el, 0, true); }, 120);
    return () => clearTimeout(id);
  }, [loc]);
  return (
    <>
      <a href="#main" className="skip" onClick={(e) => { e.preventDefault(); document.getElementById('main')?.focus(); }}>Skip to content</a>
      <Header />
      <main id="main" tabIndex={-1} key={loc.route}><Page /></main>
      <Footer />
    </>
  );
}

export function App({ initial }: { initial: Loc }) {
  const veil = useRef<HTMLDivElement>(null);
  useEffect(() => { const stop = startSmooth(0.09); if (!reduced()) addEventListener('load', () => { new Image().src = curtain; }, { once: true }); document.fonts?.ready.then(() => ScrollTrigger.refresh()); return stop; }, []);
  // Page change: the curtain closes from both sides, then parts on the next page.
  const transition = useCallback((swap: () => void) => {
    const el = veil.current;
    if (!el || reduced()) return swap();
    const [a, b] = [...el.children];
    gsap.killTweensOf([a, b]);
    gsap.timeline()
      .set(el, { display: 'block' })
      .fromTo(a, { xPercent: -104 }, { xPercent: 0, duration: 0.5, ease: 'power3.inOut' })
      .fromTo(b, { xPercent: 104 }, { xPercent: 0, duration: 0.5, ease: 'power3.inOut' }, '<')
      .add(swap)
      .to(a, { xPercent: -104, duration: 0.7, ease: 'power3.inOut' }, '+=0.08')
      .to(b, { xPercent: 104, duration: 0.7, ease: 'power3.inOut' }, '<')
      .set(el, { display: 'none' });
  }, []);
  return (
    <Router initial={initial} transition={transition}>
      <Shell />
      <div ref={veil} className="veil" aria-hidden="true"><i style={{ backgroundImage: `url(${curtain})` }} /><i style={{ backgroundImage: `url(${curtain})` }} /></div>
    </Router>
  );
}
