import { useEffect, useRef } from 'react';
import DotField from './DotField.jsx';
import { useSmoothScroll } from './motion.js';
import { email, links } from './content.js';

const nav = [['programs', 'programs.html', 'Programs'], ['mentors', 'mentors.html', 'Mentors'], ['join', 'join.html', 'Apply']];

/** Links that leave the site open in a new tab and say so. */
export const Out = ({ href, children, className }) => <a href={href} className={className} target="_blank" rel="noopener noreferrer">{children}<span className="sr"> (opens in a new tab)</span></a>;
export const Apply = () => <a href="join.html" className="button"><span>Apply as a student</span></a>;
export const Form = ({ children, href }) => <Out href={href} className="button"><span>{children}</span><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 10 10 2M3.5 2H10v6.5" /></svg></Out>;

/** The header leaves while you read down and comes back when you scroll up. */
function useHeader() {
  const ref = useRef(null);
  useEffect(() => {
    let y = 0, calm = performance.now() + 700; // Arriving on a link to a section keeps the header in view.
    const arrive = () => { calm = performance.now() + 700; ref.current.classList.remove('away'); };
    const move = () => {
      const now = scrollY, top = ref.current;
      top.classList.toggle('over', now > 0);
      if (Math.abs(now - y) < 6 && now > 80) return;
      top.classList.toggle('away', now > y && now > 80 && performance.now() > calm);
      y = now;
    };
    move(); addEventListener('scroll', move, { passive: true }); addEventListener('hashchange', arrive);
    return () => { removeEventListener('scroll', move); removeEventListener('hashchange', arrive); };
  }, []);
  return ref;
}

export default function Layout({ id, children }) {
  useSmoothScroll();
  const top = useHeader();
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <DotField />
      <header className="top" ref={top}>
        <a className="mark" href="index.html" aria-current={id === 'home' ? 'page' : undefined}>Project MARS</a>
        <nav aria-label="Main">
          {nav.map(([key, href, label]) => <a key={key} href={href} aria-current={id === key ? 'page' : undefined}>{label}</a>)}
        </nav>
      </header>
      <main id="main" tabIndex={-1}>{children}</main>
      <footer className="foot">
        <div className="foot-main">
          <p className="foot-name">Medical Association of<br />Research and Science</p>
          <p>An independent 501(c)(3) nonprofit, started by high school students in Cumming, Georgia, with 40+ recruitment hubs.</p>
          <p><a href={links.email}>{email}</a><br /><Out href={links.instagram}>@project_mars09 on Instagram</Out></p>
          <p><a href="join.html#roles">Mentor or volunteer</a><br /><Out href={links.blog}>Research blog</Out><br /><Out href={links.official}>Official website</Out></p>
        </div>
        <p className="foot-note">The pictures are drawn with 150 dots, for the 150+ researchers at Project MARS.<br />This is an independent design preview, not the official Project MARS website. <a href="site-notes.html">Sources, privacy and credits</a></p>
      </footer>
    </>
  );
}
