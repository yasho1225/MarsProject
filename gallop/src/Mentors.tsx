import { useState } from 'react';
import { fields, mentors, type Field } from './content';

export function Mentors() {
  const [field, setField] = useState<Field | null>(null);
  const [open, setOpen] = useState<string | null>('Sarah');
  const list = field ? mentors.filter(m => m.tags.includes(field)) : mentors;
  return (
    <section className="mentors" id="mentors">
      <div className="top">
        <h2>Nine mentors. Ask for one by name.</h2>
        <div className="kinds" role="group" aria-label="Show mentors in">
          <button type="button" aria-pressed={!field} onClick={() => setField(null)}>Everyone</button>
          {fields.map(([id, t]) => <button type="button" key={id} aria-pressed={field === id} onClick={() => setField(id)}>{t}</button>)}
        </div>
      </div>
      <ul className="people">
        {list.map(m => {
          const on = open === m.name;
          return (
            <li key={m.name} className={on ? 'on' : ''}>
              <h3>
                <button type="button" aria-expanded={on} aria-controls={`m-${m.name}`} onClick={() => setOpen(on ? null : m.name)}>
                  <span className="nm">{m.name}</span><span className="fd">{m.work}</span>
                </button>
              </h3>
              <div className="bio" id={`m-${m.name}`} inert={!on}><div><p className="field">{m.field}</p><p>{m.body}</p></div></div>
            </li>
          );
        })}
      </ul>
      <p className="note">If your first choice is full, you may be offered someone else.</p>
      <p className="parents">Parents: most mentors are students themselves, in high school, college or graduate school. <a href="#parents">Read this before the first session</a></p>
    </section>
  );
}
