import { useRef } from 'react';
import { links } from '../content.js';
import { useSmoothScroll } from '../motion.js';

const nav = [['programs', 'Programs', 'programs.html'], ['how', 'How it works', 'index.html#how'], ['join', 'Join', 'join.html'], ['faq', 'Questions', 'join.html#questions']];

export const Apply = ({ children = 'Apply now' }) => <a className="btn" href={links.student}>{children}</a>;

const Brand = () => <a className="brand" href="index.html" aria-label="Project MARS home">
  <svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="14.5" fill="none" stroke="currentColor" strokeWidth="2" /><path d="M16 1.5A14.5 14.5 0 0 0 16 30.5C9 25 9 7 16 1.5Z" fill="#ff6a52" /></svg>Project MARS
</a>;

function Header({ id }) {
  const menu = useRef(null), close = () => menu.current?.close();
  const items = nav.map(([key, label, href]) => <a key={key} href={href} aria-current={key === id ? 'page' : undefined} onClick={close}>{label}</a>);
  return <header className="bar t-night">
    <Brand />
    <nav className="bar-nav" aria-label="Main navigation">{items}</nav>
    <Apply>Apply</Apply>
    <button className="bar-menu" type="button" aria-haspopup="dialog" onClick={() => menu.current.showModal()}>Menu</button>
    <dialog ref={menu} className="menu t-oxblood" aria-label="Menu">
      <div className="menu-top"><Brand /><button type="button" onClick={close}>Close</button></div>
      <nav aria-label="Main navigation, mobile">{items}</nav>
      <Apply />
    </dialog>
  </header>;
}

const Footer = () => <footer className="foot t-night"><div className="wrap">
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
