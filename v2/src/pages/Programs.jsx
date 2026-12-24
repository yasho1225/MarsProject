import { fields, links, topics } from '../content.js';
import Close from '../components/Close.jsx';
import ProgramList from '../components/ProgramList.jsx';

export default function Programs() {
  return <>
    <section className="programs t-cream" aria-labelledby="programs-title"><div className="wrap">
      <h1 id="programs-title">Three ways to start.</h1>
      <p className="lead">Project MARS runs its programs online. No prior research experience required.</p>
      <ProgramList page />
    </div></section>
    <section className="ideas t-forest" aria-labelledby="ideas-title"><div className="wrap">
      <h2 id="ideas-title">Questions you could start with</h2>
      <ul>{topics.map(t => <li key={t.name}><h3>{t.question}</h3><p>{t.note}</p></li>)}</ul>
    </div></section>
    <section className="fields t-cream" id="fields" aria-labelledby="fields-title"><div className="wrap">
      <h2 id="fields-title">Fields students can explore</h2>
      <ul>{fields.map(([name, about]) => <li key={name}><b>{name}</b><span>{about}</span></li>)}</ul>
      <a className="more" href={links.profiles}>See who is mentoring now</a>
    </div></section>
    <Close title="Ready to plant one?"><a className="more" href="join.html#questions">Read the questions first</a></Close>
  </>;
}
