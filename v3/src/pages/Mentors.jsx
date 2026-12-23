import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Figure } from '../DotField.jsx';
import { Apply, Out } from '../Layout.jsx';
import { links, mentors } from '../content.js';

export default function Mentors() {
  const [on, setOn] = useState(0), [peek, setPeek] = useState(null), shown = mentors[peek ?? on], list = useRef(null);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const read = () => { const rows = [...list.current.children], i = rows.findIndex(el => el.getBoundingClientRect().bottom > innerHeight * .48); setOn(i < 0 ? rows.length - 1 : i); };
    const t = ScrollTrigger.create({ trigger: list.current, start: 'top bottom', end: 'bottom top', onUpdate: read, onRefresh: read });
    return () => t.kill();
  }, []);
  return (
    <>
      <header className="head">
        <h1>The mentors and what they study</h1>
        <p>Project MARS counts 150+ researchers, and these nine have public profiles. Mentors are high school, undergraduate and graduate students, and you can name one when you apply.</p>
      </header>
      <nav className="people-index" id="all" aria-label="Mentors by subject">
        <ul onPointerLeave={() => setPeek(null)} onBlur={() => setPeek(null)}>{mentors.map((m, i) => <li key={m.name}><a onPointerEnter={e => e.pointerType === 'mouse' && setPeek(i)} onFocus={() => setPeek(i)} onClick={() => setPeek(null)} href={`#${m.name.toLowerCase()}`}><b>{m.name}</b> {m.short || m.field.split(',')[0]}</a></li>)}</ul>
      </nav>
      <div className="people">
        <div className="people-stage" data-sticks="">
          <Figure name={shown.figure} className="people-figure" />
          <p key={shown.name} aria-hidden="true">{shown.look}</p>
        </div>
        <ul ref={list}>
          {mentors.map((m, i) => (
            <li key={m.name} id={m.name.toLowerCase()} className={i === on ? 'on' : ''}>
              <Figure name={m.figure} label={m.look} className="person-figure" />
              <p className="person-look" aria-hidden="true">{m.look}</p>
              <h2>{m.name}</h2>
              <p className="person-field">{m.field}</p>
              <p>{m.body}</p>
            </li>
          ))}
        </ul>
      </div>
      <section className="after" aria-labelledby="after-title">
        <h2 id="after-title">Found someone?</h2>
        <div>
          <p>Name them on the student form, which lists who is taking students. If they’re full, you can work with someone else or wait.</p>
          <Apply />
          <p>Full profiles are on the <Out href={links.mentors}>official mentors page</Out>. Done research yourself? <a href="join.html#mentor">Become a mentor</a>. <a href="#all">Back to all nine</a>.</p>
        </div>
      </section>
    </>
  );
}
