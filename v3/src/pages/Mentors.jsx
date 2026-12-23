import { Apply, Out } from '../Layout.jsx';
import { Picture } from '../Picture.jsx';
import { links, mentors } from '../content.js';

export default function Mentors() {
  return (
    <>
      <header className="head head-picture">
        <div>
          <h1>The mentors and what they study</h1>
          <p className="lead">Project MARS counts 150+ researchers, and these nine have public profiles. Mentors are high school, undergraduate and graduate students, and you can name one when you apply.</p>
        </div>
        <Picture name="glassware" eager />
      </header>
      <ul className="people">
        {mentors.map(m => (
          <li key={m.name} id={m.name.toLowerCase()}>
            <h2>{m.name}</h2>
            <h3>{m.field}</h3>
            <p>{m.body}</p>
          </li>
        ))}
      </ul>
      <section className="after dark" aria-labelledby="after-title">
        <h2 id="after-title">Found someone?</h2>
        <div>
          <p className="lead">Name them on the student form, which lists who is taking students. If they’re full, you can work with someone else or wait.</p>
          <Apply />
          <p>Full profiles are on the <Out href={links.mentors}>official mentors page</Out>. Done research yourself? <a href="join.html#mentor">Become a mentor</a>.</p>
        </div>
      </section>
    </>
  );
}
