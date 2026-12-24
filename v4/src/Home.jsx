import { useRef, useState } from 'react';
import { Form, Mail, Out } from './parts.jsx';
import Mentors, { mentors } from './Mentors.jsx';
import SplitText from './react-bits/SplitText.jsx';
import { facts, faqs, formAsks, links, programs, roles, slips, steps } from './content.js';
import { remeasure, useFolders, useSmoothScroll, useTallest } from './motion.js';

const tabs = [['basics', 'Basics'], ['programs', 'Programs'], ['mentors', 'Mentors'], ['apply', 'Apply'], ['questions', 'Questions']];

/** One section of the page: a folder with its tab, a title and what is inside. */
function Folder({ n, title, intro, children }) {
  return (
    <section className={`folder c${n}`} id={tabs[n][0]} style={{ '--n': n }} data-tab={tabs[n][1]} aria-labelledby={tabs[n][0] + '-title'}>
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
  const pile = useRef(null);
  // The mentor on top of the pile. Their question is in the hero, on their card and in the sample form.
  const [front, setFront] = useState(0);
  // Dealt a moment after the jump, so the card lands while you are looking at the pile.
  const ask = name => setTimeout(() => setFront(mentors.findIndex(m => m.name === name)), 900);
  useTallest(pile, '.sheet-in');
  useSmoothScroll();
  useFolders(page, setOpen);
  return (
    <div ref={page}>
      <a className="skip" href="#main">Skip to content</a>
      <main id="main" tabIndex={-1}>
        <div className="hero">
          <div className="top"><span className="mark">Project MARS</span><span>Design preview</span></div>
          <SplitText tag="h1" text="Research your own question, with a mentor." splitType="words" mask trigger="load" delay={45} duration={.8} textAlign="left" className="title" />
          <div className="hero-text">
            <p className="lead">Project MARS gives high school students a mentor who has done research. One‑on‑one sessions are free and online.</p>
            <div className="hero-act"><a className="button" href="#apply">Apply as a student</a><p>Student-started. 150+ researchers in 32 states.</p></div>
          </div>
        </div>

        <div className="file">
          <nav className="drawer" aria-label="Sections">
            <ul>
              {tabs.map(([id, label], n) => {
                const slip = mentors.find(m => m.name === slips[n]);
                return (
                  <li key={id} className={`leaf c${n}`} style={{ '--n': n }}>
                    {slip && <a className="slip" href="#mentors" style={open < 0 ? undefined : { visibility: 'hidden' }} onClick={() => ask(slip.name)}><span><b className="hand">{slip.ask}</b> <small>{slip.name}, mentor</small></span></a>}
                    <a className="tab" href={'#' + id} aria-current={open === n ? 'true' : undefined}>{label}</a>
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
            <div className="sheets" ref={pile}>
              {programs.map((p, i) => (
                <article className="sheet" key={p.id} style={{ '--i': i }}>
                  <div><div className="sheet-in">
                    <h3>{p.name}</h3>
                    <p className="cue">{p.cue}</p>
                    <p>{p.lead}</p>
                    <dl><div className="finish"><dt>You finish with</dt><dd>{p.finish}</dd></div>{p.time && <div><dt>Time</dt><dd>{p.time}</dd></div>}</dl>
                    <div className="sheet-learn"><h4>You work on</h4><ul>{p.learn.map(l => <li key={l}>{l}</li>)}</ul></div>
                  </div></div>
                </article>
              ))}
            </div>
          </Folder>

          <Folder n={2} title="The mentors" intro="Flip through the cards or pick a name, then ask for them when you apply.">
            <Mentors front={front} setFront={setFront} />
          </Folder>

          <Folder n={3} title="How to apply" intro="One short Google Form, then you’re matched by email.">
            <div className="act"><Form href={links.student}>Open the student form</Form><p>This opens the real Project MARS form.</p></div>
            <figure className="paper" id="form">
              <figcaption>The form, with sample answers</figcaption>
              <dl>{formAsks(mentors[front]).map(([k, v], i) => <div key={k} style={{ '--i': i }}><dt>{k}</dt><dd><span className="hand" key={v}>{v}</span></dd></div>)}</dl>
            </figure>
            <div className="act again"><Form href={links.student}>Open the student form</Form><p>The sample won’t carry over, so write {mentors[front].name} on the real one.</p></div>
            <ol className="steps">
              {steps.map(([t, d], i) => (
                <li className="step" key={t}>
                  <b className="num" aria-hidden="true">{i + 1}</b>
                  <div><h3>{i === 2 ? <>Reply within <b className="huge">48 hours.</b></> : t}</h3><p>{d}</p></div>
                </li>
              ))}
            </ol>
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
          {roles.map(r => <li key={r.id}><h3>{r.name}</h3><p>{r.body}</p><Out href={r.href} className="button">{r.cta}</Out></li>)}
        </ul>
        <div className="foot-end">
          <p><b>Medical Association of Research and Science</b><br />An independent 501(c)(3) nonprofit, started by high school students in Cumming, Georgia, and run by a student Executive Council. 40+ recruitment hubs.</p>
          <p><Mail /><br /><Out href={links.instagram}>@project_mars09 on Instagram</Out></p>
          <p><Out href={links.blog}>Research blog</Out><br /><Out href={links.official}>Official website</Out></p>
          <p className="foot-note">This is an independent design preview, not the official Project MARS website. <a href="site-notes.html">Sources, privacy and credits</a></p>
        </div>
        <nav className="back" aria-label="Back to a section">
          <ul>{tabs.map(([id, label], n) => <li key={id} className={`leaf c${n}`} style={{ '--n': n }}><a className="tab" href={'#' + id}>{label}</a></li>)}</ul>
        </nav>
      </footer>
    </div>
  );
}
