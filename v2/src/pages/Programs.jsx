import { fields, links, topics, tracks } from '../content.js';
import { Apply } from '../components/Layout.jsx';
import { Specimen } from '../components/Flora.jsx';
import { grow, useScenes } from '../motion.js';
import { packets } from './Home.jsx';

function Beds() {
  const ref = useScenes((gsap, el) => el.querySelectorAll('.program').forEach(row => {
    const tl = gsap.timeline({ scrollTrigger: { trigger: row, start: 'top 62%', once: true } });
    grow(tl, row.querySelector('.plant'), 0, 1.3);
  }));
  return <div ref={ref}>{tracks.map(t => { const p = packets[t.id]; return <article key={t.id} id={t.id} className={`program ${p.tone}`} aria-labelledby={`${t.id}-title`}><div className="wrap">
    <Specimen kind={p.kind} h={440} size={2.1} />
    <div className="program-text">
      <h2 id={`${t.id}-title`}>{t.name}</h2>
      <p className="lead"><b>{t.title}</b> {t.desc}</p>
      <dl>
        <div><dt>Best for</dt><dd>{t.type}</dd></div>
        <div><dt>You’ll learn</dt><dd>{t.outcomes.map(o => <span key={o}>{o}</span>)}</dd></div>
        <div><dt>You finish with</dt><dd>{p.yields}</dd></div>
        <div><dt>Time</dt><dd>{t.id === 'intro' ? 'Confirm on the official site' : t.meta}</dd></div>
      </dl>
    </div>
  </div></article>; })}</div>;
}
export default function Programs() {
  return <>
    <section className="page-top t-cream"><div className="wrap"><h1>Three ways to grow.</h1><p className="lead">Every program is online, and you don’t need research experience for any of them. See current openings on the <a href={links.services}>official program page</a>.</p></div></section>
    <Beds />
    <section className="ideas t-cream" aria-labelledby="ideas-title"><div className="wrap">
      <h2 id="ideas-title">Not sure what to ask yet?</h2>
      <ul className="asks">{topics.map(t => <li key={t.name}><h3>{t.question}</h3><p>{t.note}</p></li>)}</ul>
      <p className="small">Sample questions to get you thinking, not assignments.</p>
      <h3 className="fields-title">Fields students can explore</h3>
      <ul className="fields">{fields.map(([name, about]) => <li key={name}><b>{name}</b><span>{about}</span></li>)}</ul>
      <p className="small">These examples do not indicate mentor availability. <a href={links.profiles}>See the official mentor profiles</a>.</p>
    </div></section>
    <section className="close t-sun"><div className="wrap"><h2>Ready to plant one?</h2><div><div className="actions"><Apply /><a className="more" href="join.html#questions">Read the questions first</a></div><p className="small">You’ll apply on the official Project MARS website. If you’re under 18, look through the form with a parent or guardian first.</p></div></div></section>
  </>;
}
