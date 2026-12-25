import { useCallback, useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { org, partner, type Route } from '../../shared/content';
import { Email } from '../../shared/Email';
import { Link, Router, useRouter, type Loc } from '../../shared/router';
import { reduced, scrollToEl, scrollToTop, startSmooth } from '../../shared/smooth';
import VariableProximity from './reactbits/VariableProximity';
import { work } from './bands';
import { Home } from './Home';
import { Programs } from './Programs';
import { About, Join, Mentors, Privacy, Questions } from './Pages';

const tabs: [Route, string][] = [['programs', 'Programs'], ['mentors', 'Mentors'], ['about', 'About'], ['questions', 'Questions'], ['join', 'Join']];
const pages: Record<Route, () => React.JSX.Element> = { home: Home, programs: Programs, mentors: Mentors, about: About, join: Join, questions: Questions, privacy: Privacy };

function Tabs() {
  const { loc } = useRouter();
  const here = useRef<HTMLElement>(null);
  useEffect(() => { const a = here.current?.querySelector<HTMLElement>('[aria-current]'), n = here.current; if (a && n) n.scrollLeft = a.offsetLeft - 20; }, [loc.route]);
  return (
    <header className="tabs">
      <Link to="home" className="tabs-mark" aria-label="Project MARS, home">Project MARS</Link>
      <nav aria-label="Main" ref={here}>{tabs.map(([r, n]) => <Link key={r} to={r} className={`tab tab-${r}`}>{n}</Link>)}</nav>
    </header>
  );
}

function Footer() {
  const home = useRouter().loc.route === 'home';
  const area = useRef<HTMLElement>(null);
  const [fine, setFine] = useState(false);
  useEffect(() => setFine(matchMedia('(pointer: fine)').matches && !reduced()), []);
  return (
    <footer className={`end ${home ? '' : 'is-short'}`} ref={area}>
      <div className="end-cols">
        <div><h2>Write to us</h2><a href={`mailto:${org.email}`}><Email /></a><a href={org.instagram}>{org.instagramHandle} on Instagram</a></div>
        <nav aria-label="Footer"><h2>Read</h2><Link to="programs">Programs</Link><Link to="mentors">Mentors</Link><a href={org.blog}>Research blog</a><Link to="privacy">Privacy and credits</Link></nav>
        <div><h2>With</h2><p>{partner.name}, {partner.full}</p></div>
        <div className="end-pre"><h2>Design preview</h2><p>This is not the official website. Project MARS is live at <a className="in" href={org.official}>projectmars.squarespace.com</a>.</p></div>
      </div>
      <p className="end-mark">
        {fine ? <VariableProximity label="Project MARS" containerRef={area} radius={260} falloff="gaussian" smoothing={0.25} fromFontVariationSettings="'wdth' 75, 'wght' 760" toFontVariationSettings="'wdth' 125, 'wght' 900" /> : 'Project MARS'}
      </p>
    </footer>
  );
}

function Shell() {
  const { loc } = useRouter();
  const Page = pages[loc.route];
  const seen = useRef(loc.route);
  useEffect(() => {
    if (seen.current !== loc.route) { seen.current = loc.route; scrollToTop(); document.querySelector<HTMLElement>('main h1')?.focus({ preventScroll: true }); }
    const id = setTimeout(() => { ScrollTrigger.refresh(); const el = loc.route === 'home' && loc.sub ? document.getElementById(loc.sub) : null; if (el) scrollToEl(el, -70, true); }, 120);
    return () => clearTimeout(id);
  }, [loc]);
  return (
    <>
      <a href="#main" className="skip" onClick={(e) => { e.preventDefault(); document.getElementById('main')?.focus(); }}>Skip to content</a>
      <Tabs />
      <main id="main" tabIndex={-1} key={loc.route}><Page /></main>
      <Footer />
    </>
  );
}

export function App({ initial }: { initial: Loc }) {
  const wipe = useRef<HTMLDivElement>(null);
  useEffect(() => { const stop = startSmooth(0.16); document.fonts?.ready.then(() => ScrollTrigger.refresh()); return stop; }, []);
  // Page change: the six colours of the site sweep across like a deck of index cards.
  const transition = useCallback((swap: () => void) => {
    const el = wipe.current;
    if (!el || reduced()) return swap();
    const bars = [...el.children];
    gsap.killTweensOf(bars);
    gsap.timeline()
      .set(el, { display: 'grid' })
      .fromTo(bars, { scaleX: 0, transformOrigin: '0 50%' }, { scaleX: 1, duration: 0.34, stagger: 0.035, ease: 'power3.inOut' })
      .add(swap)
      .set(bars, { transformOrigin: '100% 50%' })
      .to(bars, { scaleX: 0, duration: 0.4, stagger: 0.035, ease: 'power3.inOut' }, '+=0.05')
      .set(el, { display: 'none' });
  }, []);
  return (
    <Router initial={initial} transition={transition}>
      <Shell />
      <div ref={wipe} className="wipe" aria-hidden="true">{work.map((w) => <i key={w.id} style={{ background: w.color }} />)}</div>
    </Router>
  );
}
