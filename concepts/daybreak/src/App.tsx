import { useCallback, useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { forms, org, type Route } from '../../shared/content';
import { Email } from '../../shared/Email';
import { arrival, Link, Router, useRouter, type Loc } from '../../shared/router';
import { reduced, restoreTo, scrollToEl, scrollToTop, startSmooth } from '../../shared/smooth';
import { Home } from './Home';
import { About, Join, Mentors, Privacy, Programs } from './Pages';

const nav: [Route, string][] = [['programs', 'Programs'], ['mentors', 'Mentors'], ['about', 'About'], ['join', 'Join']];
const pages: Record<Route, () => React.JSX.Element> = { home: Home, programs: Programs, mentors: Mentors, about: About, join: Join, privacy: Privacy };

/** At the top the bar is part of the picture. Further down it returns, on a solid ground, when you scroll up. */
function Bar() {
  const { loc } = useRouter(), [state, setState] = useState<'top' | 'away' | 'back'>('top'), [open, setOpen] = useState(false), btn = useRef<HTMLButtonElement>(null);
  useEffect(() => setOpen(false), [loc]);
  useEffect(() => {
    let y = scrollY;
    const on = () => { const n = scrollY; if (n < 80) setState('top'); else if (Math.abs(n - y) > 5) setState(n > y ? 'away' : 'back'); y = n; };
    on(); addEventListener('scroll', on, { passive: true }); return () => removeEventListener('scroll', on);
  }, []);
  useEffect(() => {
    if (!open) return;
    // The menu covers the page, so the page behind it is out of reach until it closes.
    const behind = document.querySelectorAll<HTMLElement>('#main, .foot'), root = document.documentElement;
    behind.forEach((el) => { el.inert = true; }); root.style.overflow = 'hidden';
    const wide = matchMedia('(min-width: 721px)'), shut = () => setOpen(false); wide.addEventListener('change', shut);
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpen(false); btn.current?.focus(); } };
    addEventListener('keydown', key); return () => { removeEventListener('keydown', key); wide.removeEventListener('change', shut); behind.forEach((el) => { el.inert = false; }); root.style.overflow = ''; };
  }, [open]);
  return (
    <header className={`bar is-${state} ${open ? 'is-open' : ''}`}>
      <Link to="home" className="bar-name" aria-label="Project MARS, home">Project MARS</Link>
      <button ref={btn} type="button" className="bar-menu" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
      <nav id="menu" aria-label="Main" data-lenis-prevent={open || undefined}>{nav.map(([r, n]) => <Link key={r} to={r}>{n}</Link>)}<a className="bar-go" href={forms.student}>Apply</a></nav>
    </header>
  );
}

function Shell() {
  const { loc } = useRouter(), Page = pages[loc.route], seen = useRef(loc.route);
  useEffect(() => {
    if (seen.current !== loc.route) { seen.current = loc.route; if (arrival.y === null) scrollToTop(); document.querySelector<HTMLElement>('main h1')?.focus({ preventScroll: true }); }
    if (arrival.y !== null) { const y = arrival.y; arrival.y = null; restoreTo(y); return; }
    const id = setTimeout(() => { const el = loc.sub ? document.getElementById(loc.sub) : null; if (!el) return;
      // The mentor's text stands beside the list, so the list only moves as far as it takes to show the name.
      if (loc.route === 'mentors' && innerWidth > 900) { const b = el.getBoundingClientRect(); if (b.bottom > innerHeight - 40) scrollToEl(el, b.height + 40 - innerHeight); } else scrollToEl(el, -92); }, 120);
    return () => clearTimeout(id);
  }, [loc]);
  return (
    <>
      <a href="#main" className="skip" onClick={(e) => { e.preventDefault(); document.getElementById('main')?.focus(); }}>Skip to content</a>
      <Bar />
      <main id="main" tabIndex={-1} key={loc.route} className={`page-${loc.route}`}><Page /></main>
      <footer className="foot wrap">
        <div><p className="foot-name">Project MARS</p><p>Medical Association of Research and Science. Not a space agency.</p></div>
        <ul>{nav.map(([r, n]) => <li key={r}><Link to={r}>{n}</Link></li>)}<li><Link to="privacy">Privacy and credits</Link></li></ul>
        <ul><li><a href={`mailto:${org.email}`}><Email /></a></li><li><a href={org.instagram}>{org.instagramHandle} on Instagram</a></li><li><a href={org.blog}>Research blog</a></li></ul>
        <p className="foot-note">Design preview, not the official website. Project MARS is live at <a href={org.official}>projectmars.squarespace.com</a>.</p>
      </footer>
    </>
  );
}

export function App({ initial }: { initial: Loc }) {
  const veil = useRef<HTMLDivElement>(null);
  useEffect(() => startSmooth(0.12), []);
  const transition = useCallback((swap: () => void) => {
    const el = veil.current;
    if (!el || reduced()) return swap();
    gsap.killTweensOf(el);
    gsap.timeline().set(el, { display: 'block' }).fromTo(el, { opacity: 0 }, { opacity: 1, duration: 0.22, ease: 'power2.out' }).add(swap).to(el, { opacity: 0, duration: 0.45, ease: 'power2.inOut' }, '+=0.06').set(el, { display: 'none' });
  }, []);
  return <Router initial={initial} transition={transition}><Shell /><div ref={veil} className="veil" aria-hidden="true" /></Router>;
}
