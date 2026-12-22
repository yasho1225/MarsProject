import { useRef } from 'react';
import { links } from '../content.js';
import { useSmoothScroll } from '../motion.js';

const nav = [['programs', 'Programs'], ['topics', 'Topics'], ['join', 'Join']];
const ground = { home: 't-blue', programs: 't-paper', topics: 't-sky', join: 't-coral', notes: 't-paper' };

export const Apply = ({ children = 'Apply now' }) => <a className="btn" href={links.student}>{children}</a>;

// The hero drawing in miniature: a tangle, then a straight line.
const Brand = () => <a className="brand" href="index.html" aria-label="Project MARS home">
  <svg viewBox="0 0 54 24" aria-hidden="true"><path d="M3 15C4 2 20 2 19 13S5 22 8 11 27 1 27 12H51" /></svg>Project MARS
</a>;

function Header({ id }) {
  const menu = useRef(null), close = () => menu.current?.close();
  const items = nav.map(([key, label]) => <a key={key} href={`${key}.html`} aria-current={key === id ? 'page' : undefined} onClick={close}>{label}</a>);
  return <header className={`bar ${ground[id]}`}>
    <Brand />
    <nav className="bar-nav" aria-label="Main navigation">{items}</nav>
    <Apply>Apply</Apply>
    <button className="bar-menu" type="button" aria-haspopup="dialog" onClick={() => menu.current.showModal()}>Menu</button>
    <dialog ref={menu} className="menu t-blue" aria-label="Menu">
      <div className="menu-top"><Brand /><button type="button" onClick={close}>Close</button></div>
      <nav aria-label="Main navigation, mobile">{items}</nav>
      <Apply />
    </dialog>
  </header>;
}

const Footer = () => <footer className="foot t-ink"><div className="wrap">
  <div><p className="foot-name">Medical Association of Research and Science</p><a href={links.email}>med.assoc.research.<wbr />science@gmail.com</a></div>
  <nav aria-label="Footer">{nav.map(([key, label]) => <a key={key} href={`${key}.html`}>{label}</a>)}<a href="join.html#questions">Questions</a><a href={links.official}>Official MARS website</a><a href="site-notes.html">Privacy and credits</a></nav>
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
