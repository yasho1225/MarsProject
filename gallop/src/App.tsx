import { useEffect, useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import { Runner } from './Runner';
import { start } from './motion';
import { Weeks } from './Weeks';
import { Mentors } from './Mentors';
import VariableProximity from './react-bits/VariableProximity';
import { email, faqs, links, programs, roles, steps, team } from './content';

const nav: [string, string][] = [['programs', 'Programs'], ['mentors', 'Mentors'], ['join', 'How to join'], ['help', 'Get involved'], ['questions', 'Questions']];

const Apply = ({ children = 'Apply as a student' }: { children?: string }) => <a className="btn" href={links.student}>{children}</a>;

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="stage">
        <div className="sky">
        <h1>
          <span className="l1"><span className="w">Free</span> <span className="w">research</span> <span className="w">mentors</span></span>{' '}
          <span className="l2">for high<br /> school<br /> students</span>
        </h1>
        <div className="lead"><Runner name="gallop" frame={6} /></div>
        </div>
        <div className="earth">
          <p>Project MARS matches you with someone who has done research. You meet one-on-one, online. You don’t need any experience.</p>
          <div className="acts"><Apply /><a className="more" href="#programs">See the three programs</a></div>
        </div>
      </div>
    </section>
  );
}

function Story() {
  return (
    <section className="story" aria-labelledby="ask">
      <div className="stage">
        <h2 id="ask">Does a galloping horse ever have all four feet off the ground?</h2>
        <p className="s1">In 1878 people still argued about it. A gallop is too fast to see.</p>
        <ol className="shots" aria-label="Twelve photographs of a horse running past, taken on 19 June 1878">
          {Array.from({ length: 12 }, (_, i) => (
            <li key={i}><img src={`./photos/${i + 1}.webp`} width="840" height="560" alt="" decoding="sync" /></li>
          ))}
        </ol>
        <p className="s2">So Eadweard Muybridge lined up twelve cameras beside a racetrack, and a horse named Sallie Gardner ran past them.</p>
        <p className="s3">It does. Look under the horse.</p>
        <p className="s4">That’s research: a question, and a way to check. <span>Your mentor helps you with both.</span></p>
      </div>
    </section>
  );
}

function Programs() {
  return (
    <div id="programs" className="programs">
      <h2 className="sr">Programs</h2>
      {programs.map(p => (
        <section className={`prog ${p.id}`} key={p.id} aria-labelledby={`p-${p.id}`}>
          <div className="stage">
            <div className="sky">
              <h3 id={`p-${p.id}`}>{p.name}</h3>
              <Runner name={p.gait} frame={p.gait === 'leap' ? 6 : 0} />
            </div>
            <div className="earth">
              <p className="when">{p.when}</p>
              <p>{p.what}</p>
              <dl>{p.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}

function Join() {
  return (
    <section className="join" id="join">
      <div className="stage">
        <div className="head"><h2>How to join</h2><Apply /></div>
        <div className="film">
          <Runner name="gallop" className="live" />
          <ol>
            {steps.map(([t, b], i) => (
              <li key={t}>
                <div className="shot" aria-hidden="true"><Runner name="gallop" frame={[3, 6, 9, 12][i]} /></div>
                <h3>{t}</h3>
                <p>{b}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function Help() {
  return (
    <section className="help">
      <h2>High school students in Cumming, Georgia started Project MARS, and students still run it.</h2>
      <p className="about">
        MARS stands for Medical Association of Research and Science. It’s an independent 501(c)(3) nonprofit. It counts more than 150
        researchers and 40 recruitment hubs, in 32 states.
      </p>
      <div className="cross" id="help" aria-hidden="true"><Runner name="walk" frame={3} className="pupil" /><Runner name="walk" frame={3} className="guide" /></div>
      <div className="ground">
      <div className="roles">
        {roles.map(r => (
          <article key={r.name}>
            <h3>{r.name}</h3>
            <p><strong>{r.who}</strong></p>
            <p>{r.body}</p>
            <a className="more" href={r.href}>{r.cta}</a>
          </article>
        ))}
      </div>
      <details className="team">
        <summary>Who runs it</summary>
        <dl>{team.map(([n, r]) => <div key={n}><dt>{n}</dt><dd>{r}</dd></div>)}</dl>
      </details>
      </div>
    </section>
  );
}

function Questions() {
  return (
    <section className="questions" id="questions">
      <h2>Questions</h2>
      {faqs.map(g => (
        <div className="group" key={g.id} id={g.id}>
          <h3>{g.title}</h3>
          <div>
            {g.items.map(f => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <div className="ans">
                  <p>{f.a}</p>
                  {f.list && <ul>{f.list.map(x => <li key={x}>{x}</li>)}</ul>}
                  {f.link && <p><a href={f.link[1]}>{f.link[0]}</a></p>}
                </div>
              </details>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}

function End() {
  return (
    <section className="end" aria-labelledby="end-h">
      <div className="sky">
        <h2 id="end-h"><VariableProximity label="What do you want to find out?" fromFontVariationSettings="'wdth' 80, 'wght' 850" toFontVariationSettings="'wdth' 125, 'wght' 900" radius={260} falloff="gaussian" /></h2>
        <Apply />
        <div className="parade" aria-hidden="true">
          <Runner name="steer" frame={5} /><Runner name="deer" frame={6} /><Runner name="walk" frame={3} /><Runner name="hound" frame={1} /><Runner name="gallop" frame={6} />
        </div>
      </div>
      <footer>
        <p className="mail"><a href={`mailto:${email}`}>{email}</a></p>
        <p className="out"><a href={links.blog}>Research blog</a><a href={links.instagram}>Instagram</a></p>
        <details>
          <summary>Pictures, privacy and credits</summary>
          <p>
            The photographs are <a href={links.photos}>The Horse in Motion</a>, Eadweard Muybridge, 1878. The moving animals are traced from his{' '}
            <a href={links.strips}>paper strips for the zoetrope</a>, printed in 1882 from photographs he made in 1878 and 1879. Both come from the Library of
            Congress, which knows of no restrictions on them.
          </p>
          <p>This page has no trackers or cookies and saves nothing about you. The application forms are run by Google and follow Google’s privacy policy. If you’re under 18, talk with a parent or guardian before you apply.</p>
          <p>
            Made with <a href="./licenses/react.txt">React</a>, GSAP, <a href="./licenses/lenis.txt">Lenis</a>, <a href="./licenses/react-bits.txt">React Bits</a> and the{' '}
            <a href="./licenses/archivo-OFL.txt">Archivo</a> typeface.
          </p>
        </details>
      </footer>
    </section>
  );
}

function Track() {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  // While the menu is open the page behind it stays still and out of reach.
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement, main = document.querySelector('main')!;
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpen(false); button.current?.focus(); } };
    const wide = matchMedia('(min-width: 1041px)');
    const close = () => setOpen(false);
    root.classList.add('locked');
    main.inert = true;
    addEventListener('keydown', key);
    wide.addEventListener('change', close);
    return () => { root.classList.remove('locked'); main.inert = false; removeEventListener('keydown', key); wide.removeEventListener('change', close); };
  }, [open]);
  return (
    <nav className={`track ${open ? 'open' : ''}`} aria-label="Main">
      <a className="name" href="#top">Project MARS</a>
      <div className="rail" aria-hidden="true"><Runner name="gallop" frame={6} /></div>
      <button ref={button} type="button" className="menu" aria-expanded={open} aria-controls="links" onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
      <ul id="links">{nav.map(([id, t]) => <li key={id}><a href={`#${id}`} onClick={() => setOpen(false)}>{t}</a></li>)}</ul>
      <a className="btn" href={links.student}>Apply</a>
    </nav>
  );
}

export function App() {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(() => start(root.current!), { scope: root });
  return (
    <div ref={root}>
      <a className="skip" href="#programs">Skip to programs</a>
      <Track />
      <main>
        <Hero /><Story /><Programs /><Weeks /><Mentors /><Join /><Help /><Questions /><End />
      </main>
    </div>
  );
}
