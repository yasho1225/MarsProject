import { useRef, useState } from 'react';
import { Form, Mail, Out } from './parts.jsx';
import Mentors from './Mentors.jsx';
import SplitText from './react-bits/SplitText.jsx';
import { facts, faqs, links, programs, questions, roles, steps } from './content.js';
import { remeasure, useFolders, useSmoothScroll } from './motion.js';

const tabs = [['basics', 'Basics'], ['programs', 'Programs'], ['mentors', 'Mentors'], ['apply', 'Apply'], ['questions', 'Questions']];

/** One section of the page: a folder with its tab, a title and what is inside. */
function Folder({ n, title, intro, children }) {
  return (
    <section className={`folder c${n}`} id={tabs[n][0]} style={{ '--n': n }} aria-labelledby={tabs[n][0] + '-title'}>
      <div className="inside">
        <header><h2 id={tabs[n][0] + '-title'}>{title}</h2>{intro && <p className="lead">{intro}</p>}</header>
        {children}
      </div>
    </section>
  );
}

export default function Home() {
  const page = useRef(null);
  const [open, setOpen] = useState(-1);
  useSmoothScroll();
  useFolders(page, setOpen);
  return (
    <div ref={page}>
      <a className="skip" href="#main">Skip to content</a>
      <main id="main" tabIndex={-1}>
        <div className="hero">
          <div className="top"><span className="mark">Project MARS</span><a className="top-link" href="#apply">Apply</a></div>
          <SplitText tag="h1" text="Research your own question, with a mentor." splitType="words" mask trigger="load" delay={45} duration={.8} textAlign="left" className="title" />
          <div className="hero-text">
            <p className="lead">Project MARS pairs high school students with someone who has done research before. It’s free, online and one-on-one.</p>
            <div className="hero-act"><a className="button" href="#apply">Apply as a student</a><p>A student-started nonprofit. 150+ researchers in 32 states.</p></div>
          </div>
        </div>

        <div className="file">
          <nav className="drawer" aria-label="Sections">
            <ul>
              {tabs.map(([id, label], n) => {
                const slip = questions.find(x => x.tab === n);
                return (
                  <li key={id} className={`leaf c${n}`} style={{ '--n': n }}>
                    {slip && <p className="slip"><span>{slip.text} <small>{slip.by}, mentor</small></span></p>}
                    <a href={'#' + id} aria-current={open === n ? 'true' : undefined}>{label}</a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <Folder n={0} title="The basics">
            <dl className="facts">
              {facts.map(([k, v, more]) => (
                <div className="fact" key={k}>
                  <dt>{k}</dt>
                  <dd><span className="fact-answer"><span>{v}</span></span><i className="fact-line" /><span className="fact-more">{more}</span></dd>
                </div>
              ))}
            </dl>
          </Folder>

          <Folder n={1} title="Three programs" intro="Pick the one that matches where you are.">
            <div className="sheets">
              {programs.map((p, i) => (
                <article className="sheet" key={p.id} style={{ '--i': i }}>
                  <div>
                    <div className="sheet-main"><h3>{p.name}</h3><p>{p.lead}</p></div>
                    <div className="sheet-learn"><h4>You work on</h4><ul>{p.learn.map(l => <li key={l}>{l}</li>)}</ul></div>
                    <dl><div><dt>You finish with</dt><dd>{p.finish}</dd></div><div><dt>Time</dt><dd>{p.time}</dd></div></dl>
                  </div>
                </article>
              ))}
            </div>
          </Folder>

          <Folder n={2} title="The mentors" intro="Pick a name, or swipe through the cards. You can ask for someone when you apply.">
            <Mentors />
          </Folder>

          <Folder n={3} title="How to apply" intro="One short form, then you’re matched by email.">
            <ol className="steps">
              {steps.map(([t, d]) => (
                <li className="step" key={t}>
                  <svg className="tick" viewBox="0 0 40 40" aria-hidden="true"><rect x="3" y="7" width="30" height="30" rx="3" /><path pathLength="1" d="M10 21 18 30 37 4" /></svg>
                  <div><h3>{t}</h3><p>{d}</p></div>
                </li>
              ))}
            </ol>
            <div className="act"><Form href={links.student}>Open the student form</Form><p>It’s a Google Form run by Project MARS.</p></div>
          </Folder>

          <Folder n={4} title="Questions">
            <div className="faqs">
              {faqs.map(([q, a, list], i) => (
                <details key={q} open={i === 0} onToggle={remeasure}>
                  <summary><h3>{q}</h3><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 10h14" /><path className="up" d="M10 3v14" /></svg></summary>
                  <div><p>{a}</p>{list && <ul>{list.map(l => <li key={l}>{l}</li>)}</ul>}</div>
                </details>
              ))}
            </div>
            <p className="more">Something else? Email <Mail /> or read the <Out href={links.faq}>official FAQ</Out>.</p>
          </Folder>
        </div>
      </main>

      <footer className="foot">
        <h2>Not a student? Help run it.</h2>
        <ul className="roles">
          {roles.map(r => <li key={r.id}><h3>{r.name}</h3><p>{r.body}</p><Out href={r.href}>{r.cta}</Out></li>)}
        </ul>
        <div className="foot-end">
          <p><b>Medical Association of Research and Science</b><br />An independent 501(c)(3) nonprofit, started by high school students in Cumming, Georgia, with 40+ recruitment hubs.</p>
          <p><Mail /><br /><Out href={links.instagram}>@project_mars09 on Instagram</Out></p>
          <p><Out href={links.blog}>Research blog</Out><br /><Out href={links.official}>Official website</Out></p>
          <p className="foot-note">This is an independent design preview, not the official Project MARS website. <a href="site-notes.html">Sources, privacy and credits</a></p>
        </div>
      </footer>
    </div>
  );
}
