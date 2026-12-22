import { useMemo, useRef, useState } from 'react';
import { AnimatePresence, LazyMotion, MotionConfig, domMax } from 'motion/react';
import * as m from 'motion/react-m';
import { fields, links, topics } from '../content.js';
import { Closing } from '../components/Layout.jsx';
import { Loop, Mark, Note } from '../components/Pen.jsx';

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

// What the pen points out on each picture.
const seen = { neuroscience: 'One cell. So many branches.', 'public-health': 'Why so many deaths right here?', environment: 'Tiny algae with glass shells' };
const settle = { type: 'spring', duration: .4, bounce: 0 };

export default function Explore() {
  const [query, setQuery] = useState(''), box = useRef(null);
  const found = useMemo(() => search(query), [query]);
  return <>
    <section className="topics t-graph"><div className="wrap">
      <div className="topics-top" data-in><h1>It starts with <Mark at={.4}>noticing</Mark> something.</h1>
      <p className="lead">Three real pieces of science, and a question each one might lead you to. They’re ideas, not assignments.</p></div>
      <div className="plates" id="questions">{topics.map(t => <article key={t.id} className={`plate plate-${t.id}`} data-in>
        <figure><img src={t.src} width={t.w} height={t.h} alt={t.alt} loading="lazy" /><Loop at={.2} /><Note at={.8}>{seen[t.id]}</Note></figure>
        <div>
          <h2>{t.question}</h2>
          <p><b>{t.name}.</b> {t.note}</p>
          <p className="small">Pictured: {t.title}. <a href={t.source}>{t.credit}</a>. Pen marks added.</p>
        </div>
      </article>)}</div>
    </div></section>
    <section className="finder t-paper" id="fields" aria-labelledby="fields-title"><div className="wrap">
      <div className="finder-side">
        <h2 id="fields-title">What are you into?</h2>
        <label htmlFor="field-search">Type a subject you like</label>
        <div className="finder-box"><input id="field-search" ref={box} type="search" autoComplete="off" placeholder="Try biology or genetics" value={query} onChange={e => setQuery(e.target.value)} />
          {query && <button type="button" onClick={() => { setQuery(''); box.current.focus(); }}>Clear</button>}</div>
        <div className="ideas" role="group" aria-label="Suggested searches">{ideas.map(w => <button key={w} type="button" aria-pressed={query === w} onClick={() => setQuery(query === w ? '' : w)}>{w}</button>)}</div>
        <p className="small" aria-live="polite">{query ? `${found.length} of ${fields.length} example fields` : `${fields.length} example fields`}</p>
      </div>
      <div className="finder-list">
        <LazyMotion features={domMax} strict><MotionConfig reducedMotion="user" transition={settle}>
          <ul><AnimatePresence initial={false} mode="popLayout">{found.map(([name, about]) => <m.li key={name} layout="position" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, transition: { duration: .12 } }}><h3>{name}</h3><p>{about}</p></m.li>)}</AnimatePresence></ul>
        </MotionConfig></LazyMotion>
        {!found.length && <p className="lead">Nothing matches “{query}” here, but that doesn’t rule it out. Try a broader subject, or look through the official mentor profiles.</p>}
        <p><a href={links.profiles}>See the official mentor profiles</a></p>
        <p className="small">These examples do not indicate mentor availability.</p>
      </div>
    </div></section>
    <Closing tone="t-legal">What have <Mark at={.3}>you</Mark> noticed?</Closing>
  </>;
}
