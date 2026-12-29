import { useCallback, useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { forms, org, type Route } from '../../shared/content';
import { Email } from '../../shared/Email';
import { arrival, Link, Router, useRouter, type Loc } from '../../shared/router';
import { reduced, scrollToEl, restoreTo, scrollToTop, startSmooth } from '../../shared/smooth';
import { Home } from './Home';
import { About, Join, Mentors, Privacy, Programs } from './Pages';

const nav: [Route, string][] = [['programs', 'Programs'], ['mentors', 'Mentors'], ['about', 'About'], ['join', 'Join']];
const pages: Record<Route, () => React.JSX.Element> = { home: Home, programs: Programs, mentors: Mentors, about: About, join: Join, privacy: Privacy };

function Footer() {
  return (
    <footer className="foot">
      <p className="foot-big">Project MARS</p>
      <div className="foot-cols">
        <p>Medical Association of Research and Science. A student-run nonprofit, online everywhere.</p>
        <p><a href={`mailto:${org.email}`}><Email /></a><a href={org.instagram}>{org.instagramHandle} on Instagram</a></p>
        <p><a href={org.blog}>Research blog</a><Link to="privacy">Privacy and photo credits</Link></p>
        <p>Design preview, not the official website. Project MARS is live at <a className="in" href={org.official}>projectmars.squarespace.com</a>.</p>
      </div>
    </footer>
  );
}

/** The menu steps aside while you read down, and comes back when you scroll up, reach either end, or tab into it. */
function useAway() {
  const [away, setAway] = useState(false), [top, setTop] = useState(true);
  useEffect(() => {
    let y = scrollY, pressed = 0;
    // Opening and closing something moves the page too. That is not reading back, so the menu stays away.
    const press = () => { pressed = performance.now(); };
    const on = () => { const n = scrollY; setTop(n < 60); if (Math.abs(n - y) < 6) return; if (n < y && n > 60 && performance.now() - pressed < 900) { y = n; return; } setAway(n > y && n > 60 && (innerWidth > 900 || n + innerHeight < document.documentElement.scrollHeight - 60)); y = n; };
    addEventListener('scroll', on, { passive: true }); addEventListener('click', press, true);
    return () => { removeEventListener('scroll', on); removeEventListener('click', press, true); };
  }, []);
  return { away, top };
}

function Shell() {
  const { away, top } = useAway();
  const { loc } = useRouter();
  const Page = pages[loc.route], seen = useRef(loc.route);
  useEffect(() => {
    if (seen.current !== loc.route) { seen.current = loc.route; if (arrival.y === null) scrollToTop(); document.querySelector<HTMLElement>('main h1')?.focus({ preventScroll: true }); }
    if (arrival.y !== null) { const y = arrival.y; arrival.y = null; restoreTo(y); return; }
    const id = setTimeout(() => { ScrollTrigger.refresh(); const el = loc.sub ? document.getElementById(loc.sub) : null; if (el) scrollToEl(el, -40); }, 120);
    return () => clearTimeout(id);
  }, [loc]);
  return (
    <>
      <a href="#main" className="skip" onClick={(e) => { e.preventDefault(); document.getElementById('main')?.focus(); }}>Skip to content</a>
      <header className="top"><Link to="home" className="top-name" aria-label="Project MARS, home">Project MARS</Link></header>
      <nav className={`dock ${away ? 'is-away' : ''} ${top ? 'is-top' : ''}`} aria-label="Main"><Link to="home" className="dock-name" aria-label="Project MARS, home">Project MARS</Link>{nav.map(([r, n]) => <Link key={r} to={r}>{n}</Link>)}<a className="dock-go" href={forms.student}>Apply</a></nav>
      <main id="main" tabIndex={-1} key={loc.route} className={`page-${loc.route}`}><Page /></main>
      <Footer />
    </>
  );
}

export function App({ initial }: { initial: Loc }) {
  const veil = useRef<HTMLDivElement>(null);
  useEffect(() => { const stop = startSmooth(0.1); document.fonts?.ready.then(() => ScrollTrigger.refresh()); return stop; }, []);
  // Page change: a bank of dust passes, and the next place is behind it.
  const transition = useCallback((swap: () => void) => {
    const el = veil.current;
    if (!el || reduced()) return swap();
    gsap.killTweensOf(el);
    gsap.timeline().set(el, { display: 'block' }).fromTo(el, { opacity: 0 }, { opacity: 1, duration: 0.28, ease: 'power2.out' }).add(swap).to(el, { opacity: 0, duration: 0.55, ease: 'power2.inOut' }, '+=0.08').set(el, { display: 'none' });
  }, []);
  return <Router initial={initial} transition={transition}><Shell /><div ref={veil} className="veil" aria-hidden="true" /></Router>;
}
