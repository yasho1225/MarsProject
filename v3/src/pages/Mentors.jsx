import { Apply, Out } from '../Layout.jsx';
import { Picture } from '../Picture.jsx';
import { PageHead, Section } from '../Section.jsx';
import { groups, links } from '../content.js';

export default function Mentors() {
  return (
    <>
      <PageHead title="Mentors" lead="Project MARS counts 150+ researchers, and these nine have public profiles. Mentors are high school, undergraduate and graduate students, and you can name one when you apply." jump={groups.map(g => [g.id, g.name])} picture={<Picture name="glassware" eager />} />
      {groups.map((g, i) => (
        <Section key={g.id} id={g.id} title={g.name} tone={i % 2 ? 'ground' : 'paper'}>
          <ul className="list">
            {g.people.map(m => <li key={m.name} id={m.name.toLowerCase()}><h3>{m.name}</h3><div><p><b>{m.field}</b></p><p>{m.body}</p></div></li>)}
          </ul>
        </Section>
      ))}
      <Section title="Found someone?" tone="ink">
        <p className="lead">Name them on the student form, which lists who is taking students. If they’re full, you can work with someone else or wait.</p>
        <Apply />
        <p>Full profiles are on the <Out href={links.mentors}>official mentors page</Out>. Done research yourself? <a href="join.html#mentor">Become a mentor</a>.</p>
      </Section>
    </>
  );
}
