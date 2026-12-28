import { useCallback, useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { forms, org, type Route } from '../../shared/content';
import { Email } from '../../shared/Email';
import { arrival, Link, Router, useRouter, type Loc } from '../../shared/router';
import { reduced, scrollToEl, restoreTo, scrollToTop, startSmooth } from '../../shared/smooth';
import { Mark } from './Pen';
import { Home } from './Home';
import { Programs } from './Programs';
import { Mentors } from './Mentors';
import { About, Join, Privacy } from './Pages';

const nav: [Route, string][] = [['programs', 'Programs'], ['mentors', 'Mentors'], ['about', 'About'], ['join', 'Join']];
const pages: Record<Route, () => React.JSX.Element> = { home: Home, programs: Programs, mentors: Mentors, about: About, join: Join, privacy: Privacy };

function Header() {
  const { loc } = useRouter();
  const [open, setOpen] = useState(false), btn = useRef<HTMLButtonElement>(null);
  const [away, setAway] = useState(false);
  useEffect(() => setOpen(false), [loc]);
  // Reading down hides the bar, any move up brings it back.
  useEffect(() => {
    let last = scrollY;
    const on = () => { const y = scrollY; if (Math.abs(y - last) < 6) return; setAway(y > last && y > 160); last = y; };
    addEventListener('scroll', on, { passive: true }); return () => removeEventListener('scroll', on);
  }, []);
  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpen(false); btn.current?.focus(); } };
    addEventListener('keydown', key); return () => removeEventListener('keydown', key);
  }, [open]);
  return (
    <header className={`head ${open ? 'is-open' : away ? 'is-away' : ''}`}>
      <Link to="home" className="head-name" aria-label="Project MARS, home">Project MARS</Link>
      <button ref={btn} className="head-menu" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
      <nav id="nav" aria-label="Main" onBlur={(e) => { if (open && e.relatedTarget && !e.currentTarget.contains(e.relatedTarget) && e.relatedTarget !== btn.current) setOpen(false); }}>
        {nav.map(([r, n]) => <Link key={r} to={r}>{n}<Mark kind={loc.route === r ? 'loop' : 'under'} /></Link>)}
        <a className="btn" href={forms.student}>Apply as a student</a>
      </nav>
    </header>
  );
}

function Footer() {
  return (
    <footer className="foot">
      <div className="wrap foot-in">
        <p className="foot-name">Project MARS<span>Medical Association of Research and Science</span></p>
        <nav aria-label="Footer">{nav.map(([r, n]) => <Link key={r} to={r}>{n}</Link>)}<a href={org.blog}>Research blog</a><Link to="privacy">Privacy and credits</Link></nav>
        <p className="foot-contact"><a href={`mailto:${org.email}`}><Email /></a><a href={org.instagram}>{org.instagramHandle} on Instagram</a></p>
        <p className="foot-pre">Design preview, not the official website. Project MARS is live at <a href={org.official}>projectmars.squarespace.com</a>.</p>
      </div>
    </footer>
  );
}

function Shell() {
  const { loc } = useRouter();
  const Page = pages[loc.route], seen = useRef(loc.route);
  useEffect(() => {
    if (seen.current !== loc.route) { seen.current = loc.route; if (arrival.y === null) scrollToTop(); document.querySelector<HTMLElement>('main h1')?.focus({ preventScroll: true }); }
    if (arrival.y !== null) { const y = arrival.y; arrival.y = null; restoreTo(y); return; }
    const el = loc.route === 'home' && loc.sub ? document.getElementById(loc.sub) : null;
    if (el) { const id = setTimeout(() => scrollToEl(el, -80), 80); return () => clearTimeout(id); }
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
  useEffect(() => startSmooth(0.14), []);
  // Page change: the next page is laid over the last one, like a sheet of paper.
  const transition = useCallback((swap: () => void) => {
    if (reduced() || !document.startViewTransition) return swap();
    document.startViewTransition(() => flushSync(swap));
  }, []);
  return <Router initial={initial} transition={transition}><Shell /></Router>;
}
