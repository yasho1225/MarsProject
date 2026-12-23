import { Figure } from '../DotField.jsx';
import { Apply, Out } from '../Layout.jsx';
import { links, programs } from '../content.js';
const looks = { scatter: 'One result doesn’t fit. That’s where a question starts.', bars: 'The same results, as a histogram.', page: 'The same results, written up.' };

export default function Programs() {
  return (
    <>
      <header className="head">
        <h1>Three programs, all online</h1>
        <p>Not sure which is yours? If you’ve never done research, start with the first. Every program comes with a mentor.</p>
      </header>
      {programs.map(p => (
        <section key={p.id} id={p.id} className={`program program-${p.id}`} aria-labelledby={`${p.id}-title`}>
          <div className="program-look">
            <Figure name={p.figure} className="program-figure" />
            <p>{looks[p.figure]}</p>
          </div>
          <div className="program-text">
            <h2 id={`${p.id}-title`}>{p.name}</h2>
            <p className="program-lead">{p.lead}</p>
            <div>
              <h3>What you work on</h3>
              <ul>{p.learn.map(x => <li key={x}>{x}</li>)}</ul>
            </div>
            <dl>
              <div><dt>You finish with</dt><dd>{p.finish}</dd></div>
              {p.time && <div><dt>Time</dt><dd>{p.time}{p.id === 'intro' && <>. <a href={links.email}>Ask by email</a></>}</dd></div>}
            </dl>
            {p.id === 'journal' && <p className="program-more"><Out href={links.blog}>Read the Project MARS research blog</Out></p>}
          </div>
        </section>
      ))}
      <section className="ways" aria-labelledby="ways-title">
        <h2 id="ways-title">How you’ll work</h2>
        <div>
          <dl>
          <div><dt>One-on-one</dt><dd>You and a mentor meet online and work on your project. It’s free.</dd></div>
          <div><dt>Research pods</dt><dd>A small group with similar interests works on one project, usually a literature review or existing data. Pods open in cycles, and the <Out href={links.student}>student form</Out> shows whether one is open. No cost is published for pods.</dd></div>
          <div><dt>Monthly talks</dt><dd>People working in science and medicine speak live online, and you can send them questions in advance.</dd></div>
          </dl>
          <Apply />
        </div>
      </section>
    </>
  );
}
