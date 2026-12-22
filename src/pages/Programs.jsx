import { links, tracks } from '../content.js';
import { Apply } from '../components/Layout.jsx';
import Shape from '../components/Shape.jsx';

const look = {
  intro: { tone: 't-blue', shape: 'question', ink: { line: '#f6f4ee', mentor: '#ff7455' }, time: 'Confirm on the official site', ends: 'A research question and a method' },
  fair: { tone: 't-coral', shape: 'experiment', ink: { line: '#0b1340', mentor: '#f6f4ee' }, ends: 'A project for a science fair' },
  journal: { tone: 't-sky', shape: 'paper', ink: { line: '#1b36d0', mentor: '#ff7455' }, ends: 'A paper to submit for review' }
};
export default function Programs() {
  return <>
    <section className="programs-top t-paper"><div className="wrap">
      <h1>Three ways into research.</h1>
      <div><p className="lead">Every program is virtual, and none of them expects research experience. Pick the one that sounds like you.</p>
        <nav className="jump" aria-label="Programs">{tracks.map(t => <a key={t.id} href={`#${t.id}`}>{t.type}</a>)}</nav></div>
    </div></section>
    <div className="panels">{tracks.map(t => { const l = look[t.id]; return <div className="panel-slot" id={t.id} key={t.id}><article className={`panel ${l.tone}`} aria-labelledby={`${t.id}-title`}><div className="wrap">
      <div className="panel-text">
        <p className="panel-type">{t.type}</p>
        <h2 id={`${t.id}-title`}>{t.name}</h2>
        <p className="lead">{t.title}</p>
        <p>{t.desc}</p>
        <ul>{t.outcomes.map(o => <li key={o}>{o}</li>)}</ul>
        <p className="panel-end"><b>You finish with:</b> {l.ends}.<br /><b>Time:</b> {l.time || t.meta}.</p>
      </div>
      <Shape shape={l.shape} ink={l.ink} />
    </div></article></div>; })}</div>
    <section className="end t-paper"><div className="wrap"><h2>Found yours?</h2><div><div className="actions"><Apply /><a className="more" href={links.services}>See current openings</a></div><p className="small">You’ll apply on the official Project MARS website. If you’re under 18, look through the form with a parent or guardian first.</p></div></div></section>
  </>;
}
