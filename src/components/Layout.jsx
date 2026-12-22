import { useRef } from 'react';
import { links } from '../content.js';
import { useReveal } from '../motion.js';

const nav = [['programs', 'Programs', 'programs.html'], ['mission', 'Our mission', 'mission.html'], ['explore', 'Topics', 'explore.html'], ['faq', 'FAQs', 'faq.html'], ['involved', 'Get involved', 'involved.html']];

export const Apply = ({ className = '', children = 'Apply now' }) => <a className={`btn ${className}`} href={links.student}>{children}</a>;

const Brand = () => <a className="brand" href="index.html" aria-label="Project MARS home">
  <svg viewBox="0 0 32 32" width="32" height="32" aria-hidden="true"><circle cx="16" cy="16" r="16" fill="var(--red)" /><circle cx="9.5" cy="15.5" r="4.2" fill="var(--amber)" /></svg>
  <span>Project MARS</span>
</a>;

function Header({ id }) {
  const menu = useRef(null), close = () => menu.current?.close();
  const items = nav.map(([key, label, href]) => <a key={key} href={href} aria-current={key === id ? 'page' : undefined} onClick={close}>{label}</a>);
  return <header className="bar">
    <Brand />
    <nav className="bar-nav" aria-label="Main navigation">{items}</nav>
    <Apply className="bar-apply">Apply</Apply>
    <button className="bar-menu" type="button" aria-haspopup="dialog" onClick={() => menu.current.showModal()}>Menu</button>
    <dialog ref={menu} className="menu" aria-label="Menu">
      <div className="menu-top"><Brand /><button type="button" onClick={close}>Close</button></div>
      <nav aria-label="Main navigation, mobile">{items}</nav>
      <Apply />
    </dialog>
  </header>;
}

const Footer = () => <footer className="foot">
  <div className="wrap">
    <div className="foot-main">
      <div>
        <p className="foot-name">Medical Association of Research and Science</p>
        <a href={links.email}>med.assoc.research.<wbr />science@gmail.com</a>
      </div>
      <nav aria-label="Footer">{nav.map(([key, label, href]) => <a key={key} href={href}>{label}</a>)}<a href={links.official}>Official MARS website</a></nav>
    </div>
    <div className="foot-legal">
      <p>Independent design concept by BotWeb. Not the official MARS website. Photos of people are stock images and do not show MARS students or mentors.</p>
      <a href="site-notes.html">Privacy, accessibility and credits</a>
    </div>
  </div>
</footer>;

/** The last thing on every main page: one clear next step. */
export const Closing = ({ title = 'Ready to start?', children = 'Applications are on the official Project MARS website. If you’re under 18, look through the form with a parent or guardian.' }) => <section className="closing">
  <div className="wrap"><h2>{title}</h2><div><p>{children}</p><Apply className="btn-white" /></div></div>
</section>;

export default function Layout({ id, children }) {
  useReveal();
  return <>
    <a className="skip" href="#main">Skip to content</a>
    <Header id={id} />
    <main id="main" tabIndex={-1}>{children}</main>
    <Footer />
  </>;
}
