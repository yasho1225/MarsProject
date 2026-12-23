import { useEffect, useRef } from 'react';
import { links } from './content.js';
import { useSmoothScroll } from './motion.js';

export const Apply = ({ children = 'Apply now' }) => <a className="btn" href={links.student}>{children}</a>;
/** One duotone photograph. All photographs are stock images, so none carries a name. */
export const Photo = ({ name, alt = '', w = 1400, h = 933, sizes = '100vw', eager }) =>
  <img src={`img/${name}.webp`} srcSet={`img/${name}-s.webp ${w / 2}w, img/${name}.webp ${w}w`} sizes={sizes} width={w} height={h} alt={alt} loading={eager ? undefined : 'lazy'} fetchPriority={eager ? 'high' : undefined} />;

export default function Layout({ id, children }) {
  useSmoothScroll();
  const menu = useRef(null);
  useEffect(() => {
    const close = () => { if (menu.current) menu.current.open = false; };
    const key = e => { if (e.key === 'Escape' && menu.current?.open) { close(); menu.current.querySelector('summary').focus(); } };
    const away = e => { if (!menu.current?.contains(e.target)) close(); };
    const wide = matchMedia('(min-width: 760px)');
    addEventListener('keydown', key); addEventListener('click', away); wide.addEventListener('change', close);
    return () => { removeEventListener('keydown', key); removeEventListener('click', away); wide.removeEventListener('change', close); };
  }, []);
  const nav = <>
    <a href="programs.html" aria-current={id === 'programs' ? 'page' : undefined}>Programs</a>
    <a href="index.html#how">How it works</a>
    <a href="join.html" aria-current={id === 'join' ? 'page' : undefined}>Join</a>
    <a href="join.html#faq">FAQ</a>
  </>;
  return <>
    <a className="skip" href="#main">Skip to content</a>
    <header className="bar">
      <a className="logo" href="index.html" aria-label="Project MARS home"><svg viewBox="0 0 26 16" aria-hidden="true"><path d="M0 0h12v16H0zM14 0h12v16H14z" /></svg>Project MARS</a>
      <nav className="wide" aria-label="Main">{nav}</nav>
      <a className="btn small" href={links.student}>Apply</a>
      <details className="menu" ref={menu} onClick={e => { if (e.target.closest('a')) menu.current.open = false; }}><summary>Menu</summary><nav aria-label="Menu">{nav}</nav></details>
    </header>
    <main id="main" tabIndex={-1}>{children}</main>
    <footer className="wine">
      <div className="end">
        <h2>Bring a question.</h2>
        <div><Apply>Apply as a student</Apply><p>Or <a href={links.mentor}>become a mentor</a> or <a href={links.chapter}>start a chapter</a>.</p></div>
      </div>
      <div className="fine">
        <p>MARS is the Medical Association of Research and Science. This is a design concept by BotWeb. Not the official MARS website. Photos are stock images, not MARS students or mentors.</p>
        <nav aria-label="Footer"><a href={links.official}>Official website</a><a href={links.profiles}>Meet the team</a><a href={links.email}>Email</a><a href="site-notes.html">Privacy and credits</a></nav>
      </div>
    </footer>
  </>;
}
