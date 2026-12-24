import { useEffect, useRef, useState } from 'react';
import { links } from '../content.js';
import { useSmoothScroll } from '../motion.js';

const nav = [['programs', 'Programs', 'programs.html'], ['how', 'How it works', 'index.html#how'], ['join', 'Join', 'join.html'], ['faq', 'Questions', 'join.html#questions']];
const ground = { home: 't-haze', programs: 't-cream', join: 't-sun', notes: 't-cream' };

export const Apply = ({ children = 'Apply now' }) => <a className="btn" href={links.student}>{children}<span className="sr">, on the official Project MARS website</span></a>;

const Brand = () => <a className="brand" href="index.html" aria-label="Project MARS home">
  <svg viewBox="0 0 32 36" aria-hidden="true"><path d="M16 35V15" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" /><path d="M16 20C6 21 1 14 2 4C12 4 17 11 16 20ZM16 25C17 16 23 12 30 13C30 21 24 26 16 25Z" fill="currentColor" /></svg>Project MARS
</a>;

function Header({ id }) {
  const menu = useRef(null), close = () => menu.current?.close(), [here, setHere] = useState(id), [tone, setTone] = useState(ground[id]);
  // The header takes the color of whichever section is passing under it.
  useEffect(() => {
    const bar = document.querySelector('.bar'), parts = document.querySelectorAll('main > [class*="t-"], .foot');
    const read = () => { const y = bar.offsetHeight + 1; for (const p of parts) { const r = p.getBoundingClientRect(), t = p.className.match(/\bt-(haze|cream|forest|sun)\b/); if (t && r.top <= y && r.bottom > y) return setTone(t[0]); } };
    read(); addEventListener('scroll', read, { passive: true });
    return () => removeEventListener('scroll', read);
  }, [id]);
  useEffect(() => {
    const wide = matchMedia('(min-width: 860px)'), mark = () => setHere(id === 'join' && location.hash === '#questions' ? 'faq' : id);
    mark(); wide.addEventListener('change', close); addEventListener('hashchange', mark);
    return () => { wide.removeEventListener('change', close); removeEventListener('hashchange', mark); };
  }, [id]);
  const items = nav.map(([key, label, href]) => <a key={key} href={href} aria-current={key === here ? 'page' : undefined} onClick={close}>{label}</a>);
  return <header className={`bar ${tone}`}>
    <Brand />
    <nav className="bar-nav" aria-label="Main navigation">{items}</nav>
    <Apply>Apply</Apply>
    <button className="bar-menu" type="button" aria-haspopup="dialog" onClick={() => { menu.current.showModal(); menu.current.querySelector('button').focus(); }}>Menu</button>
    <dialog ref={menu} className="menu t-forest" aria-label="Menu">
      <div className="menu-top"><Brand /><button type="button" onClick={close}>Close</button></div>
      <nav aria-label="Main navigation, mobile">{items}</nav>
      <Apply />
    </dialog>
  </header>;
}

const Footer = () => <footer className="foot t-forest"><div className="wrap">
  <div><p className="foot-name">Medical Association of Research and Science</p><a href={links.email}>med.assoc.research.<wbr />science@gmail.com</a></div>
  <nav aria-label="Footer">{nav.map(([key, label, href]) => <a key={key} href={href}>{label}</a>)}<a href={links.official}>Official MARS website</a><a href="site-notes.html">Privacy and credits</a></nav>
  <p>Independent design concept by BotWeb. Not the official MARS website.</p>
</div></footer>;

export default function Layout({ id, children }) {
  useSmoothScroll();
  return <>
    <a className="skip" href="#main">Skip to content</a>
    <Header id={id} />
    <main id="main" tabIndex={-1}>{children}</main>
    <Footer />
  </>;
}
