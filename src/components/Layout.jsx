import { useEffect, useRef, useState } from 'react';
import { links } from '../content.js';
import { useSmoothScroll } from '../lib/motion.js';

const nav = [['programs', 'Programs', 'programs.html'], ['explore', 'Explore', 'explore.html'], ['mission', 'Mission', 'mission.html'], ['faq', 'FAQs', 'faq.html'], ['involved', 'Get involved', 'involved.html']];

export function Brand() {
  return <a className="brand" href="index.html" aria-label="Project MARS home">
    <svg viewBox="0 0 32 32" width="30" height="30" aria-hidden="true"><circle cx="16" cy="16" r="16" fill="currentColor" /><circle className="brand-spot" cx="9" cy="15.5" r="4.2" /></svg>
    <span>Project MARS</span>
  </a>;
}

function Header({ id }) {
  const ref = useRef(null), dialog = useRef(null);
  const [away, setAway] = useState(false), [tone, setTone] = useState(id === 'home' ? 'verdigris' : null);
  useEffect(() => {
    let last = window.scrollY, frame = 0;
    const read = () => {
      frame = 0;
      const y = window.scrollY;
      if (Math.abs(y - last) > 6) { setAway(y > last && y > 120); last = y; }
      // The bar takes the ground of whichever section is under it.
      let current = id === 'home' ? 'verdigris' : null;
      if (y > 40) document.querySelectorAll('[data-bar]').forEach(el => { const r = el.getBoundingClientRect(); if (r.top <= 40 && r.bottom > 40 && !el.style.clipPath.startsWith('circle')) current = el.dataset.bar; });
      setTone(current);
    };
    const on = () => { frame ||= requestAnimationFrame(read); };
    addEventListener('scroll', on, { passive: true });
    read();
    return () => { removeEventListener('scroll', on); cancelAnimationFrame(frame); };
  }, []);
  // Sticky tabs elsewhere on the page make room while the bar is showing.
  useEffect(() => { document.documentElement.classList.toggle('bar-shown', !away); }, [away]);
  const close = () => dialog.current?.close();
  const items = nav.map(([key, label, href]) => <a key={key} href={href} aria-current={key === id ? 'page' : undefined} onClick={close}>{label}</a>);
  return <header ref={ref} className={`bar${away ? ' bar-away' : ''}${tone ? ` bar-solid t-${tone}` : ''}`}>
    <Brand />
    <nav className="bar-nav" aria-label="Main navigation">{items}</nav>
    <a className="bar-apply" href={links.student} aria-label="Apply on the official Project MARS website">Apply</a>
    <button className="bar-menu" type="button" aria-haspopup="dialog" onClick={() => dialog.current.showModal()}>Menu</button>
    <dialog ref={dialog} className="menu t-oxide" aria-label="Menu">
      <div className="menu-top"><Brand /><button type="button" onClick={close}>Close</button></div>
      <nav aria-label="Main navigation, mobile">{items}</nav>
      <a className="btn" href={links.student}>Apply on official site</a>
    </dialog>
  </header>;
}

function Footer({ id }) {
  return <footer className="foot t-charcoal" data-bar="charcoal">
    <div className="foot-main">
      <div>
        <p className="foot-name">Medical Association of Research and Science</p>
        <a className="foot-mail" href={links.email}>med.assoc.research.<wbr />science@gmail.com</a>
      </div>
      <nav aria-label="Footer">
        {nav.filter(n => n[0] !== id).map(([key, label, href]) => <a key={key} href={href}>{label}</a>)}
        <a href={links.official}>Official Project MARS website</a>
      </nav>
    </div>
    <div className="foot-legal">
      <p>Independent design concept by BotWeb. Not the official MARS website. Visit the official site for current information.</p>
      <a href="site-notes.html">Privacy, accessibility and credits</a>
    </div>
  </footer>;
}

export default function Layout({ id, children }) {
  useSmoothScroll();
  return <>
    <a className="skip" href="#main">Skip to content</a>
    <Header id={id} />
    <main id="main" className={`page page-${id}`} tabIndex={-1}>{children}</main>
    <Footer id={id} />
  </>;
}
