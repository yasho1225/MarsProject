import { fields, links, topics, tracks } from '../content.js';
import { Close, phase } from './Home.jsx';

const yields = { intro: 'A research question and a method', fair: 'A project for a science fair', journal: 'A paper to submit for review' };
export default function Programs() {
  return <>
    <section className="page-top t-night"><div className="wrap"><h1>Three ways into research.</h1><p className="lead">Every program is online, and you don’t need research experience for any of them. See current openings on the <a href={links.services}>official program page</a>.</p></div></section>
    <div className="t-night">{tracks.map(t => <article key={t.id} id={t.id} className="program" aria-labelledby={`${t.id}-title`}><div className="wrap">
      <img src={`img/mars-${phase[t.id]}.webp`} width="800" height="800" alt="" />
      <div>
        <h2 id={`${t.id}-title`}>{t.name}</h2>
        <p className="lead"><b>{t.title}</b> {t.desc}</p>
        <dl>
          <div><dt>Best for</dt><dd>{t.type}</dd></div>
          <div><dt>You’ll learn</dt><dd>{t.outcomes.map(o => <span key={o}>{o}</span>)}</dd></div>
          <div><dt>You finish with</dt><dd>{yields[t.id]}</dd></div>
          <div><dt>Time</dt><dd>{t.id === 'intro' ? 'Confirm on the official site' : t.meta}</dd></div>
        </dl>
      </div>
    </div></article>)}</div>
    <section className="ideas t-oxblood" aria-labelledby="ideas-title"><div className="wrap">
      <h2 id="ideas-title">Not sure what to ask yet?</h2>
      <ul className="asks">{topics.map(t => <li key={t.name}><h3>{t.question}</h3><p>{t.note}</p></li>)}</ul>
      <p className="small">Sample questions to get you thinking, not assignments.</p>
      <h3 className="fields-title">Fields students can explore</h3>
      <ul className="fields">{fields.map(([name, about]) => <li key={name}><b>{name}</b><span>{about}</span></li>)}</ul>
      <p className="small">These examples do not indicate mentor availability. <a href={links.profiles}>See the official mentor profiles</a>.</p>
    </div></section>
    <Close ground="t-night" title="Ready to begin?" href="join.html#questions" more="Read the questions first" />
  </>;
}
