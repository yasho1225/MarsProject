import { compare, links, tracks } from '../content.js';
import { Closing } from '../components/Layout.jsx';

const look = {
  intro: ['t-white', 'focus', 'A student wearing headphones thinks in front of a laptop'],
  fair: ['t-copper', 'scopes', 'A row of microscopes on a dark lab bench'],
  journal: ['t-terra', 'books', 'Open books and handwritten notes on a table']
};
export default function Programs() {
  return <>
    <section className="top t-sand"><div className="wrap">
      <h1>Pick the one that sounds like you.</h1>
      <table className="pick">
        <caption className="sr">The three programs compared</caption>
        <thead><tr><th scope="col">If this is you</th><th scope="col">Start here</th><th scope="col">You finish with</th><th scope="col">How long</th></tr></thead>
        <tbody>{tracks.map(t => { const c = compare[t.id]; return <tr key={t.id}><td>{c.best}</td><th scope="row"><a href={`#${t.id}`}>{t.name}</a></th><td data-label="You finish with">{c.result}</td><td data-label="How long">{c.length}</td></tr>; })}</tbody>
      </table>
    </div></section>
    {tracks.map(t => { const [tone, src, alt] = look[t.id]; return <section key={t.id} id={t.id} className={`program program-${t.id} ${tone}`} aria-labelledby={`${t.id}-title`}>
      <div className="program-photo" data-open><img src={`img/${src}.webp`} width="1400" height="934" alt={alt} loading="lazy" /></div>
      <div className="program-text">
        <h2 id={`${t.id}-title`}>{t.name}</h2>
        <p className="lead">{t.title}</p>
        <p>{t.desc}</p>
        <h3>{t.type}: what you’ll learn</h3>
        <ul>{t.outcomes.map(o => <li key={o}>{o}</li>)}</ul>
        <p className="small">{t.meta}</p>
      </div>
    </section>; })}
    <section className="aside t-white"><div className="wrap">
      <h2>What every program shares</h2>
      <p className="lead">All three are virtual, and no research experience is required. One-on-one sessions are free. Check current openings and requirements on the <a href={links.services}>official program page</a>.</p>
    </div></section>
    <Closing title="Found your place to start?" />
  </>;
}
