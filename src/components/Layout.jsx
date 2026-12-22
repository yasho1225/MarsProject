import { useRef } from 'react';
import { links } from '../content.js';
import { useArrivals, useSmoothScroll } from '../motion.js';
import { Mark } from './Pen.jsx';

const nav = [['mission', 'Mission', 'mission.html'], ['programs', 'Programs', 'programs.html'], ['explore', 'Topics', 'explore.html'], ['faq', 'FAQs', 'faq.html'], ['involved', 'Get involved', 'involved.html']];
const ground = { home: 't-paper', mission: 't-legal', programs: 't-eraser', explore: 't-graph', faq: 't-paper', involved: 't-board', notes: 't-paper' };

export const Apply = ({ children = 'Apply now' }) => <a className="btn" href={links.student}>{children}</a>;

const Brand = () => <a className="brand" href="index.html" aria-label="Project MARS home">Project <Mark kind="ring">MARS</Mark></a>;

function Header({ id }) {
  const menu = useRef(null), close = () => menu.current?.close();
  const items = nav.map(([key, label, href]) => <a key={key} href={href} aria-current={key === id ? 'page' : undefined} onClick={close}>{label}</a>);
  return <header className={`bar ${ground[id]}`}>
    <Brand />
    <nav className="bar-nav" aria-label="Main navigation">{items}</nav>
    <Apply>Apply</Apply>
    <button className="bar-menu" type="button" aria-haspopup="dialog" onClick={() => menu.current.showModal()}>Menu</button>
    <dialog ref={menu} className="menu t-legal" aria-label="Menu">
      <div className="menu-top"><Brand /><button type="button" onClick={close}>Close</button></div>
      <nav aria-label="Main navigation, mobile">{items}</nav>
      <Apply />
    </dialog>
  </header>;
}

const Footer = () => <footer className="foot t-paper">
  <div className="wrap">
    <div><p className="foot-name">Medical Association of Research and Science</p><a href={links.email}>med.assoc.research.<wbr />science@gmail.com</a></div>
    <nav aria-label="Footer">{nav.map(([key, label, href]) => <a key={key} href={href}>{label}</a>)}<a href={links.official}>Official MARS website</a><a href="site-notes.html">Privacy, accessibility and credits</a></nav>
    <p className="foot-legal">Independent design concept by BotWeb. Not the official MARS website. Photos are stock images and do not show MARS students or mentors.</p>
  </div>
</footer>;

/** The last thing on the reading pages: one next step. */
export const Closing = ({ tone = 't-paper', children }) => <section className={`closing ${tone}`}><div className="wrap" data-in>
  <h2>{children}</h2>
  <div><Apply /><p className="small">You’ll apply on the official Project MARS website. If you’re under 18, look through the form with a parent or guardian first.</p></div>
</div></section>;

export const Numbers = () => <div className="numbers">
  <p><b>150+</b> researchers, <b>32</b> states impacted and <b>40+</b> recruitment hubs.</p>
  <p className="small">Figures reported by <a href={links.official}>Project MARS</a>; not independently verified.</p>
</div>;

export default function Layout({ id, children }) {
  useArrivals();
  useSmoothScroll();
  return <>
    <a className="skip" href="#main">Skip to content</a>
    <Header id={id} />
    <main id="main" tabIndex={-1}>{children}</main>
    <Footer />
  </>;
}
