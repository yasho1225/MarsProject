import { compare, links, tracks } from '../content.js';
import { Closing } from '../components/Layout.jsx';
import { Mark, Note } from '../components/Pen.jsx';

const extra = {
  intro: ['focus', 'A student wearing headphones thinks in front of a laptop', 'Start here if you’re new.'],
  fair: ['scopes', 'A row of microscopes on a dark lab bench', 'For people who like to test things.'],
  journal: ['books', 'Open books and handwritten notes on a table', 'For people who like to write.']
};
export default function Programs() {
  return <>
    <section className="programs t-eraser"><div className="wrap">
      <div className="programs-top" data-in>
        <h1>Three programs. Start where <Mark at={.4}>you</Mark> are.</h1>
        <p className="lead">All three are virtual, and you don’t need research experience. See current openings on the <a href={links.services}>official program page</a>.</p>
      </div>
      {tracks.map(t => { const [src, alt, note] = extra[t.id], c = compare[t.id]; return <article key={t.id} id={t.id} className={`program program-${t.id}`} aria-labelledby={`${t.id}-title`} data-in>
        <header><h2 id={`${t.id}-title`}>{t.name}</h2><Note at={.3} as="p">{note}</Note></header>
        <img src={`img/${src}.webp`} width="1300" height="867" alt={alt} loading="lazy" />
        <div className="program-text">
          <p className="lead">{t.title}</p>
          <p>{t.desc}</p>
          <dl>
            <div><dt>You finish with</dt><dd>{c.result}</dd></div>
            <div><dt>Focus</dt><dd>{t.type}</dd></div>
            <div><dt>You’ll learn</dt><dd>{t.outcomes.map(o => <span key={o}>{o}</span>)}</dd></div>
            <div><dt>Time</dt><dd>{t.id === 'intro' ? c.length : t.meta}</dd></div>
          </dl>
        </div>
      </article>; })}
    </div></section>
    <Closing>Pick one and <Mark at={.3}>start.</Mark></Closing>
  </>;
}
