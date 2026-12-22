import { useMemo, useRef, useState } from 'react';
import { fields, links, topics } from '../content.js';
import { Closing } from '../components/Layout.jsx';

const normalize = s => s.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
// Words students actually type, mapped to words in the field descriptions.
const groups = { oncology: 'cancer tumor', quantitative: 'math maths mathematics statistics stats data', computation: 'ai ml coding code programming computer computers cs', engineering: 'robotics robots', genetics: 'dna genes', microbiology: 'bacteria virus viruses', medicine: 'doctor medical heart cardiology sports sport exercise surgery immunology nursing', policy: 'politics government economics economy law', physics: 'space astronomy', environmental: 'environment pollution', ecosystems: 'nature ecology marine ocean oceans sea animals animal plants', neuroscience: 'neuro neurology brain', psychology: 'mental', epidemiology: 'disease diseases covid' };
const synonyms = Object.fromEntries(Object.entries(groups).flatMap(([to, from]) => from.split(' ').map(w => [w, to])));
const filler = new Set('and of the in a to research science sciences study studies how does do'.split(' '));
const vocabulary = [...new Set([...fields.flatMap(f => normalize(f.join(' ')).split(' ')), ...Object.keys(synonyms)])].filter(w => w.length > 4);
/** True when two words differ by one typo: a letter added, dropped, changed or swapped with its neighbor. */
const near = (a, b) => {
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0; while (i < a.length && a[i] === b[i]) i++;
  const [x, y] = [a.slice(i), b.slice(i)];
  return x.slice(1) === y.slice(1) || x.slice(1) === y || x === y.slice(1) || (x[0] === y[1] && x[1] === y[0] && x.slice(2) === y.slice(2));
};
const search = query => {
  const all = normalize(query).split(' ').filter(Boolean), useful = all.filter(w => !filler.has(w)), words = useful.length ? useful : all;
  if (!words.length) return fields;
  const rank = list => {
    const scored = fields.map(f => { const text = normalize(f.join(' ')).split(' '); return [f, list.filter(w => text.some(x => x.startsWith(w) || (synonyms[w] && x.startsWith(synonyms[w])))).length]; });
    const best = Math.max(...scored.map(s => s[1]));
    return best ? scored.filter(s => s[1] === best).map(s => s[0]) : [];
  };
  const found = rank(words);
  return found.length ? found : rank(words.map(w => (w.length > 4 && vocabulary.find(v => near(w, v))) || w));
};
const ideas = ['Biology', 'Psychology', 'Chemistry', 'Physics', 'Medicine'];

export default function Explore() {
  const [query, setQuery] = useState(''), box = useRef(null);
  const found = useMemo(() => search(query), [query]);
  return <>
    <section className="top top-teal"><div className="wrap">
      <h1>What are you curious about?</h1>
      <p className="lead">Research starts with a question. Here are a few to get you thinking.</p>
    </div></section>
    <section className="wrap questions" id="questions" aria-label="Example research questions">
      {topics.map(t => <article key={t.id}>
        <img src={t.src} width={t.w} height={t.h} alt={t.alt} loading="lazy" />
        <p className="tag">{t.name}</p>
        <h2>{t.question}</h2>
        <p>{t.note}</p>
        <p className="credit">{t.title}. <a href={t.source}>{t.credit}</a></p>
      </article>)}
      <p className="small questions-note">These are example ideas, not research assignments.</p>
    </section>
    <section className="block block-peach" id="fields" aria-labelledby="fields-title"><div className="wrap two">
      <div className="finder">
        <h2 id="fields-title">Find your field</h2>
        <label htmlFor="field-search">Type a subject you like</label>
        <div className="finder-box"><input id="field-search" ref={box} type="search" autoComplete="off" placeholder="Try biology or genetics" value={query} onChange={e => setQuery(e.target.value)} />
          {query && <button type="button" onClick={() => { setQuery(''); box.current.focus(); }}>Clear</button>}</div>
        <div className="chips" role="group" aria-label="Suggested searches">{ideas.map(w => <button key={w} type="button" aria-pressed={query === w} onClick={() => setQuery(query === w ? '' : w)}>{w}</button>)}</div>
        <p className="small" aria-live="polite">{query ? `${found.length} of ${fields.length} example fields` : `${fields.length} example fields`}</p>
      </div>
      <div>
        {found.length ? <ul className="fields">{found.map(([name, about]) => <li key={name}><h3>{name}</h3><p>{about}</p></li>)}</ul>
          : <p className="lead">Nothing matches “{query}” here, but that doesn’t rule it out. Try a broader subject, or look through the official mentor profiles.</p>}
        <p className="fields-foot"><a className="more" href={links.profiles}>See the official mentor profiles</a><span className="small">These examples do not indicate mentor availability.</span></p>
      </div>
    </div></section>
    <Closing title="Got a question in mind?" />
  </>;
}
