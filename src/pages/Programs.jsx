import { compare, links, tracks } from '../content.js';
import { Apply, Closing } from '../components/Layout.jsx';
import { Compare } from '../components/Parts.jsx';

const photos = { intro: ['library', 'A student with a backpack walking between library shelves'], fair: ['goggles', 'Close-up of a person wearing clear safety goggles'], journal: ['mentor', 'Two people working through something together on a laptop'] };

export default function Programs() {
  return <>
    <section className="top top-amber"><div className="wrap">
      <h1>Three ways to start.</h1>
      <p className="lead">All three programs are online, and <span className="nowrap">one-on-one</span> research sessions are free. You don’t need any experience.</p>
    </div></section>
    <section className="wrap compare-lift" aria-label="Compare the programs"><Compare /></section>
    {tracks.map(t => <section key={t.id} id={t.id} className="program wrap" aria-labelledby={`${t.id}-name`}>
      <img src={`img/${photos[t.id][0]}.webp`} width="1300" height="867" alt={photos[t.id][1]} loading="lazy" />
      <div>
        <p className="tag">{t.type}</p>
        <h2 id={`${t.id}-name`}>{t.name}</h2>
        <p className="program-title">{t.title}</p>
        <p>{t.desc}</p>
        <h3>What you’ll learn</h3>
        <ul className="ticks">{t.outcomes.map(o => <li key={o}>{o}</li>)}</ul>
        <p><strong>How long:</strong> {compare[t.id].length}</p>
        <Apply />
      </div>
    </section>)}
    <Closing title="Not sure which one?"><>That’s fine. The <a href={links.services}>official program page</a> has current details, and the <a href="faq.html">FAQs</a> cover the basics.</></Closing>
  </>;
}
