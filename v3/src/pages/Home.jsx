import { useRef } from 'react';
import { Apply } from '../Layout.jsx';
import { Picture } from '../Picture.jsx';
import { Rows, Section, Steps } from '../Section.jsx';
import { useWidening } from '../motion.js';
import ScrollReveal from '../react-bits/ScrollReveal.jsx';
import SplitText from '../react-bits/SplitText.jsx';
import { facts, programs, steps, studies } from '../content.js';

/** The last thing on the page: the question, and a slide ready for the microscope. */
function Question() {
  const ref = useRef(null);
  useWidening(ref);
  return (
    <section className="ask" ref={ref} aria-label="What’s your question?">
      <ScrollReveal tag="h2" mode="enter" effect="rise" baseRotation={0} enableBlur={false} stagger={.12} duration={.7}>What’s your question?</ScrollReveal>
      <div className="ask-text"><p>A rough one is fine, and so is just an interest.</p><Apply /></div>
      <Picture name="slide" />
    </section>
  );
}

export default function Home() {
  return (
    <>
      <section className="hero">
        <h1>Free research mentors <br />for high school students</h1>
        <div className="hero-text">
          <p className="lead">Bring a question. Project MARS matches you with someone who has done research and will help you do yours, online and <span className="keep">one-on-one</span>.</p>
          <Apply />
        </div>
        <Picture name="microscope" className="microscope" alt="A microscope" eager />
        <p className="hero-by">Run by a nonprofit that high school students started. <b><span className="keep">150+ researchers,</span> <span className="keep">32 states reached.</span></b></p>
      </section>

      <Section title="The basics" tone="paper">
        <Rows rows={facts.map(([k, v]) => [k, k === 'Your mentor' ? <>{v} <a className="keep" href="join.html#parents">Parents: what to ask first</a></> : v])} />
      </Section>

      <section className="shows" aria-label="Three programs">
        <div className="shows-head"><SplitText tag="h2" text="Three programs" splitType="words" mask delay={30} duration={.5} rootMargin="60px" textAlign="left" className="title" /><p>Pick the one that matches where you are.</p></div>
        <ul>
          {programs.map((p, i) => (
            <li key={p.id} className={i === 1 ? 'show ink' : 'show'}>
              <div className="show-in">
                <Picture name={p.picture} hold />
                <div className="show-text"><h3>{p.name}</h3><p className="lead">{p.short}</p><a href={`programs.html#${p.id}`}>What you’ll do<span className="sr"> in {p.name}</span></a></div>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <Section title="How it works" tone="paper"><Steps steps={steps.map(([a, b], i) => [a, i === 2 && b])} /></Section>

      <Section title="The mentors" intro="Name one when you apply.">
        <ul className="studies">
          {studies.map(([name, what]) => <li key={name}><h3><a href={`mentors.html#${name.toLowerCase()}`}>{name}</a></h3><p>{what}</p></li>)}
        </ul>
        <p className="after-steps"><a href="mentors.html">Meet nine of the mentors</a></p>
      </Section>

      <Question />
    </>
  );
}
