import { useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { fields, mentors, team, type Field } from '../content';
import { gsap, useMotion } from '../motion';

export function Mentors() {
  const [field, setField] = useState<Field | null>(null);
  const ref = useRef<HTMLElement>(null);
  useMotion(ref, () => { gsap.from('.name-mask > a', { yPercent: 110, duration: 0.9, stagger: 0.06, delay: 0.1, ease: 'expo.out' }); });
  const shown = mentors.filter(m => !field || m.tags.includes(field));
  return (
    <>
      <section className="names" data-ground="ox" ref={ref}>
        <h1>Nine mentors, and what they’ve worked on</h1>
        <p className="name-line">
          {mentors.map((m, i) => (
            <span key={m.name}><span className="name-mask"><a href={`#${m.name.toLowerCase()}`} className={shown.includes(m) ? '' : 'dim'} onClick={() => { if (!shown.includes(m)) flushSync(() => setField(null)); }}>{m.name}{i < mentors.length - 1 && ','}</a></span>{' '}</span>
          ))}
        </p>
        <div className="names-foot">
          <div>
          <div className="filter" role="group" aria-label="Show mentors by subject">
            <button type="button" aria-pressed={!field} onClick={() => setField(null)}>All</button>
            {fields.map(([id, label]) => <button type="button" key={id} aria-pressed={field === id} onClick={() => setField(id)}>{label}</button>)}
          </div>
          <a className="link" href="#list">{field ? `Read about ${shown.length === 1 ? 'this mentor' : `these ${shown.length} mentors`}` : 'Read about all nine'}</a>
          </div>
          <p>Name the one you’d like when you apply. Mentors only take as many students as they have time for, so you may be offered someone else.</p>
        </div>
      </section>
      <section className="people" id="list" data-ground="white">
        <h2 className="sr">Mentors</h2>
        <p className="sr" role="status">{shown.length} mentors shown</p>
        <ul key={field ?? 'all'}>
          {shown.map(m => (
            <li key={m.name} id={m.name.toLowerCase()}>
              <h3>{m.name}</h3>
              <div><p className="lead">{m.field}</p><p>{m.body}</p></div>
            </li>
          ))}
        </ul>
      </section>
      <section className="team" data-ground="butter">
        <h2>The students who run it</h2>
        <ul>{team.map(([name, role]) => <li key={name}><strong>{name}</strong>{role}</li>)}</ul>
      </section>
    </>
  );
}
