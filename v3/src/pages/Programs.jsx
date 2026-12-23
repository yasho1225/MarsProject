import { Apply, Out } from '../Layout.jsx';
import { Picture } from '../Picture.jsx';
import { links, programs } from '../content.js';

export default function Programs() {
  return (
    <>
      <header className="head">
        <h1>Three programs, all online</h1>
        <p className="lead">Not sure which is yours? If you’ve never done research, start with the first. Every program comes with a mentor.</p>
      </header>
      {programs.map((p, i) => (
        <section key={p.id} id={p.id} className="program" aria-labelledby={`${p.id}-title`}>
          <Picture name={p.picture} eager={!i} />
          <div>
            <h2 id={`${p.id}-title`}>{p.name}</h2>
            <p className="lead">{p.lead}</p>
            {p.id === 'journal' && <p><Out href={links.blog}>Read the Project MARS research blog</Out></p>}
          </div>
          <div className="program-facts">
            <h3>What you work on</h3>
            <ul>{p.learn.map(x => <li key={x}>{x}</li>)}</ul>
            <h3>You finish with</h3>
            <p>{p.finish}</p>
            <h3>Time</h3>
            <p>{p.time}{p.id === 'intro' && <>. <a className="keep" href={links.email}>Ask by email</a></>}</p>
          </div>
        </section>
      ))}
      <section className="ways dark" aria-labelledby="ways-title">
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
