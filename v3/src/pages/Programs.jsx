import { fields, links, tracks } from '../content.js';
import { Apply, Photo } from '../Layout.jsx';
export default function Programs() {
  return <>
    <header className="title"><h1>Three programs, all online.</h1><p>No prior research experience required.</p></header>
    <div className="rows">{tracks.map(t => <section key={t.id} id={t.id} aria-labelledby={`${t.id}-name`}>
      <Photo name={t.id} sizes="(min-width: 900px) 50vw, 100vw" eager={t.id === 'intro'} />
      <div>
        <h2 id={`${t.id}-name`}>{t.name}</h2>
        <p>{t.desc}</p>
        <ul>{t.outcomes.map(o => <li key={o}>{o}</li>)}</ul>
        <div className="go"><Apply /><span>{t.time || <a href={links.services}>See how long it takes</a>}</span></div>
      </div>
    </section>)}</div>
    <section className="fields grey" aria-labelledby="fields-title">
      <h2 id="fields-title">What you could study.</h2>
      <dl>{fields.map(([f, d]) => <div key={f}><dt>{f}</dt><dd>{d}</dd></div>)}</dl>
      <p className="note">These are examples. Your topic depends on your mentor and what’s available.</p>
    </section>
  </>;
}
