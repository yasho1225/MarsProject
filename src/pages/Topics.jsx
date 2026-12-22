import { useMemo, useRef, useState } from 'react';
import { AnimatePresence, LazyMotion, MotionConfig, domMax } from 'motion/react';
import * as m from 'motion/react-m';
import { fields, links, topics } from '../content.js';
import { Apply } from '../components/Layout.jsx';
import { useScenes } from '../motion.js';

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

const settle = { type: 'spring', duration: .4, bounce: 0 };
// Fixed offsets, so each question starts scrambled in the same way every time.
const loose = [[-40, 70, -9], [30, -60, 7], [-20, 90, 12], [50, -40, -6], [-30, 60, 8], [20, -80, -11], [40, 50, 5]];

/** Scrambled words fall into line as you scroll. */
function Questions() {
  const ref = useScenes(gsap => { const k = Math.min(1, innerWidth / 1300); gsap.utils.toArray('.ask').forEach(q => q.querySelectorAll('i').forEach((w, i) => {
    const [x, y, rotation] = loose[i % loose.length];
    gsap.from(w, { x: x * k, y: y * k, rotation, ease: 'none', scrollTrigger: { trigger: q, start: 'top 95%', end: 'top 42%', scrub: .4 } });
  })); });
  return <section className="asks t-paper" ref={ref} aria-labelledby="asks-title"><div className="wrap">
    <h2 id="asks-title">Need a nudge? Borrow a question.</h2>
    <ul>{topics.map(t => <li className="ask" key={t.name}><h3 aria-label={t.question}>{t.question.split(' ').map((w, i) => <span key={i} aria-hidden="true"><i>{w}</i> </span>)}</h3><p><b>{t.name}.</b> {t.note}</p></li>)}</ul>
    <p className="small">Ideas to get you thinking, not assignments.</p>
  </div></section>;
}

export default function Topics() {
  const [query, setQuery] = useState(''), box = useRef(null);
  const found = useMemo(() => search(query), [query]);
  return <>
    <section className="finder t-sky"><div className="wrap">
      <h1><label htmlFor="field-search">I’m curious about</label></h1>
      <div className="finder-box"><input id="field-search" ref={box} type="search" autoComplete="off" placeholder="the brain" value={query} onChange={e => setQuery(e.target.value)} />
        {query && <button type="button" onClick={() => { setQuery(''); box.current.focus(); }}>Clear</button>}</div>
      <div className="ideas" role="group" aria-label="Suggested searches">{ideas.map(w => <button key={w} type="button" aria-pressed={query === w} onClick={() => setQuery(query === w ? '' : w)}>{w}</button>)}</div>
      <div className="finder-list">
        <p aria-live="polite">{query ? `${found.length} of ${fields.length} example fields could fit` : 'Example research fields'}</p>
        <LazyMotion features={domMax} strict><MotionConfig reducedMotion="user" transition={settle}>
          <ul><AnimatePresence initial={false} mode="popLayout">{found.map(([name, about]) => <m.li key={name} layout="position" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, transition: { duration: .12 } }}><h2>{name}</h2><p>{about}</p></m.li>)}</AnimatePresence></ul>
        </MotionConfig></LazyMotion>
        {!found.length && <p className="lead">Nothing matches “{query}” here, but that doesn’t rule it out. Try a broader subject, or look through the official mentor profiles.</p>}
        <p className="small"><a href={links.profiles}>See the official mentor profiles</a>. These examples do not indicate mentor availability.</p>
      </div>
    </div></section>
    <Questions />
    <section className="end t-blue"><div className="wrap"><h2>Got one in mind?</h2><div><div className="actions"><Apply /><a className="more" href="programs.html">Compare programs</a></div><p className="small">You’ll apply on the official Project MARS website. If you’re under 18, look through the form with a parent or guardian first.</p></div></div></section>
  </>;
}
