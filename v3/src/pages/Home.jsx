import { useEffect, useRef, useState } from 'react';
import { Figure } from '../DotField.jsx';
import { Apply, Out } from '../Layout.jsx';
import SplitText from '../react-bits/SplitText.jsx';
import ScrollReveal from '../react-bits/ScrollReveal.jsx';
import { facts, links, programs, questions, steps } from '../content.js';

export default function Home() {
  return (
    <>
      <section className="hero">
        <h1>Free research mentors <br />for high school students</h1>
        <div className="hero-side">
          <p>Bring a question. Project MARS matches you with someone who has done research and will help you do yours, online and <span className="keep">one-on-one</span>.</p>
          <Apply />
          <p>We’re a nonprofit started by high school students. So far: 150+ researchers, 32 states reached.</p>
        </div>
        <Figure name="framework" className="hero-figure" copy={[1280, 380]} />
        <p className="hero-note">The red dot is lead. Around it is the material Zarreen, one of our mentors, tested to pull it out of water.</p>
      </section>

      <Choose />

      <section className="facts" aria-labelledby="facts-title">
        <h2 id="facts-title">Before you apply</h2>
        <dl>{facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}{k === 'Your mentor' && <> <a className="keep" href="join.html#parents">For parents</a></>}</dd></div>)}</dl>
      </section>

      <section className="asks" aria-label="Questions our mentors have worked on">
        <ScrollReveal baseRotation={0} enableBlur={false} baseOpacity={.35} containerClassName="asks-intro" wordAnimationEnd="top 68%">
          Research starts with one question. Here are two our mentors have worked on.
        </ScrollReveal>
        {questions.map(q => (
          <article key={q.figure} className={`ask ask-${q.figure}`}>
            <Figure name={q.figure} className="ask-figure" />
            <SplitText tag="h3" text={q.ask} splitType="words" mask delay={45} duration={.8} rootMargin="-60px" textAlign="left" className="ask-title" />
            <p>{q.body}</p>
          </article>
        ))}
        <p className="asks-more">Yours can be about something else entirely. <a href="mentors.html">See what nine of our mentors study</a></p>
      </section>

      <section className="close" aria-labelledby="close-title">
        <div className="close-text">
          <h2 id="close-title">What happens after you apply</h2>
          <ol>{steps.slice(1).map(([a, b]) => <li key={a}><b>{a}</b> {b}</li>)}</ol>
          <p className="close-note">The 150 dots stand for the 150+ researchers at Project MARS, which also counts 40+ recruitment hubs.</p>
        </div>
        <Figure name="gather" className="close-figure">
          <Out href={links.student} className="disc"><b>What’s your question?</b><span>Apply as a student</span></Out>
        </Figure>
      </section>
    </>
  );
}

/** The red dot marks the program you are looking at. */
function Choose() {
  const [on, setOn] = useState(0), list = useRef(null), dot = useRef(null);
  useEffect(() => {
    const move = () => { const row = list.current.children[on].querySelector('h3'); dot.current.style.transform = `translateY(${row.offsetTop + row.offsetParent.offsetTop + parseFloat(getComputedStyle(row).lineHeight) / 2}px)`; };
    move(); document.fonts.ready.then(move);
    addEventListener('resize', move);
    return () => removeEventListener('resize', move);
  }, [on]);
  return (
    <section className="choose" aria-labelledby="choose-title">
      <h2 id="choose-title">Three ways to start</h2>
      <div className="choose-list">
        <i ref={dot} className="choose-dot" aria-hidden="true" />
        <ul ref={list}>
          {programs.map((p, i) => (
            <li key={p.id} onPointerEnter={() => setOn(i)} onFocus={() => setOn(i)}>
              <h3><a href={`programs.html#${p.id}`}>{p.name}</a></h3>
              <p>{p.short}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
