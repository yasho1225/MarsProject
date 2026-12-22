import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, LayoutGroup, motion, MotionConfig } from 'motion/react';
import { fields, links, topics } from '../content.js';
import { gsap, ScrollTrigger, scrollTo, useScene } from '../lib/motion.js';
import { Credit, Loupe, PlateCaption } from '../components/Plate.jsx';

const START = 10, END = 24, FRAMES = 30, COLS = 6, TILE = 448, STEP = 0.58; // every second slice of a stack recorded at 0.29 µm intervals

/* A real focal stack: 30 images of the same cells, each focused 0.58 µm deeper. Scrolling turns the focus wheel. */
function Focus() {
  const canvas = useRef(null), sheet = useRef(null), input = useRef(null), out = useRef(null);
  const frame = useRef(10), scrolled = useRef(10), offset = useRef(0);
  const show = f => {
    f = Math.max(0, Math.min(FRAMES - 1, Math.round(f)));
    frame.current = f;
    if (input.current) input.current.value = f;
    if (out.current) out.current.textContent = `${(f * STEP).toFixed(1)} µm`;
    if (!sheet.current) {
      if (sheet.current === null) { const im = new Image(); sheet.current = false; im.onload = () => { sheet.current = im; show(frame.current); }; im.src = 'img/cells-stack.webp'; }
      return;
    }
    const c = canvas.current.getContext('2d');
    c.imageSmoothingQuality = 'high';
    c.drawImage(sheet.current, (f % COLS) * TILE, Math.floor(f / COLS) * TILE, TILE, TILE, 0, 0, 1000, 1000);
    canvas.current.style.opacity = 1;
  };
  const ref = useScene(root => {
    const q = gsap.utils.selector(root), s = { f: START };
    show(START);
    gsap.to(s, { f: END, ease: 'none', onUpdate: () => { scrolled.current = s.f; show(s.f + offset.current); }, scrollTrigger: { trigger: root, start: 'top top', end: 'bottom bottom', scrub: 0.3 } });
    gsap.fromTo(q('h1 span'), { filter: 'blur(18px)' }, { filter: 'blur(0px)', duration: 1.3, stagger: 0.16, ease: 'expo.out', clearProps: 'filter' });
    gsap.to(q('.eyepiece'), { scale: 1.12, ease: 'none', scrollTrigger: { trigger: root, start: 'top top', end: 'bottom bottom', scrub: true } });
  });
  return <section className="focus t-charcoal" data-bar="charcoal" ref={ref} aria-labelledby="explore-title">
    <div className="focus-stage">
      <span className="scrim" />
      <figure className="focus-figure">
        <div className="eyepiece"><img src="img/cells.webp" width="900" height="900" alt="Fluorescence image of tightly packed cells: green nuclei inside a copper-colored net of membranes" fetchPriority="high" /><canvas ref={canvas} width="1000" height="1000" aria-hidden="true" /></div>
        <Credit id="cells" />
      </figure>
      <div className="focus-text">
        <h1 id="explore-title"><span>What</span> <span>makes you</span> <span>curious?</span></h1>
        <p>Choose a field to explore a research question and a real scientific artifact.</p>
      </div>
      <label className="focus-wheel"><span>Focus depth</span><input ref={input} type="range" min="0" max={FRAMES - 1} defaultValue="10" onChange={e => { offset.current = e.target.value - scrolled.current; show(+e.target.value); }} /><output ref={out}>5.8 µm</output></label>
    </div>
  </section>;
}

const tones = ['paper', 'mineral', 'deep'];
function Panels({ onField }) {
  const st = useRef(null), panels = useRef([]), n = topics.length;
  const [active, setActive] = useState(0), [zooms, setZooms] = useState(() => topics.map(() => 100));
  const zoom = i => ({ topic: topics[i], zoom: zooms[i], setZoom: z => setZooms(all => all.map((v, k) => (k === i ? z : v))) });
  const at = i => st.current.start + (st.current.end - st.current.start) * i / (n - 1);
  const ref = useScene((root, { wide }) => {
    if (!wide) return;
    const tween = gsap.to(root.querySelector('.panels-track'), { xPercent: -100 * (n - 1) / n, ease: 'none',
      scrollTrigger: { trigger: root, start: 'top top', end: 'bottom bottom', scrub: true, onUpdate: s => setActive(Math.round(s.progress * (n - 1))) } });
    const s = st.current = tween.scrollTrigger;
    // Within the sideways journey each image drifts against its panel.
    root.querySelectorAll('.loupe-drift').forEach(el => gsap.fromTo(el, { x: 90 }, { x: -90, ease: 'none', scrollTrigger: { trigger: el.closest('.panel'), containerAnimation: tween, start: 'left right', end: 'right left', scrub: true } }));
    // When scrolling stops between two panels, finish the move in the direction of travel.
    const settle = () => {
      const p = s.progress * (n - 1), part = p % 1;
      if (!s.isActive || part < 0.01 || part > 0.99) return;
      scrollTo(at(s.direction > 0 ? (part > 0.12 ? Math.ceil(p) : Math.floor(p)) : (part < 0.88 ? Math.floor(p) : Math.ceil(p))));
    };
    ScrollTrigger.addEventListener('scrollEnd', settle);
    return () => { ScrollTrigger.removeEventListener('scrollEnd', settle); st.current = null; };
  });
  useEffect(() => {
    // Stacked layouts: the panel crossing the middle of the screen is the active one.
    const io = new IntersectionObserver(entries => entries.forEach(e => { if (e.isIntersecting && !st.current) setActive(panels.current.indexOf(e.target)); }), { rootMargin: '-50% 0px -50% 0px' });
    panels.current.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);
  const go = (i, instant) => scrollTo(st.current ? at(i) : scrollY + panels.current[i].getBoundingClientRect().top - (panels.current[i].getBoundingClientRect().top < 0 ? 118 : 50), { instant });
  return <section className="panels" id="questions" ref={ref} aria-label="Example research questions" data-bar={tones[active]}>
    <div className="panels-stage">
      <div className={`panels-bar t-${tones[active]}`} onFocus={e => { if (st.current && !st.current.isActive && e.target.matches(':focus-visible')) go(active, true); }}>
        <div className="panels-tabs" role="group" aria-label="Choose a research field">{topics.map((t, i) => <button key={t.id} type="button" aria-pressed={i === active} onClick={e => go(i, e.detail === 0)}>{t.name}</button>)}</div>
        <div className="panels-caption"><PlateCaption {...zoom(active)} /></div>
      </div>
      <div className="panels-track">
        {topics.map((t, i) => <article key={t.id} ref={el => { panels.current[i] = el; }} className={`panel panel-${t.id} t-${tones[i]}`} aria-labelledby={`q-${t.id}`}
          onFocus={e => { if (st.current && e.target.matches(':focus-visible')) go(i, true); }}>
          <div className="loupe-drift"><Loupe {...zoom(i)} /></div>
          <div className="panel-text">
            <p className="panel-field">{t.name}</p>
            <h2 id={`q-${t.id}`} className="question">{t.question}</h2>
            <p>{t.note}</p>
            <a className="btn" href="#fields" onClick={() => onField(i)}>Explore this field</a>
            <p className="small">Illustrative idea, not a research assignment.</p>
          </div>
        </article>)}
      </div>
    </div>
  </section>;
}

const normalize = s => s.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
// Words students actually type, mapped to words in the field descriptions.
const synonyms = { brain: 'neuroscience', mental: 'psychology', environment: 'environmental', nature: 'ecosystems', ecology: 'ecosystems', cancer: 'oncology', math: 'quantitative', maths: 'quantitative', mathematics: 'quantitative', statistics: 'quantitative', stats: 'quantitative', data: 'quantitative', ai: 'computation', ml: 'computation', coding: 'computation', code: 'computation', programming: 'computation', computer: 'computation', computers: 'computation', cs: 'computation', robotics: 'engineering', robots: 'engineering', dna: 'genetics', genes: 'genetics', bacteria: 'microbiology', viruses: 'microbiology', virus: 'microbiology', doctor: 'medicine', medical: 'medicine', politics: 'policy', government: 'policy', space: 'physics', astronomy: 'physics', pollution: 'environmental', marine: 'ecosystems', ocean: 'ecosystems', oceans: 'ecosystems', sea: 'ecosystems', animals: 'ecosystems', animal: 'ecosystems', plants: 'ecosystems', heart: 'medicine', cardiology: 'medicine', sports: 'medicine', sport: 'medicine', exercise: 'medicine', nutrition: 'community', surgery: 'medicine', immunology: 'medicine', disease: 'epidemiology', diseases: 'epidemiology', covid: 'epidemiology', economics: 'policy', economy: 'policy', law: 'policy', neuro: 'neuroscience', neurology: 'neuroscience', memory: 'memory', stem: 'medicine' };
const filler = new Set(['and', 'of', 'the', 'in', 'a', 'to', 'research', 'science', 'sciences', 'study', 'studies', 'how', 'does', 'do']);
/** Fields matching every word; failing that, fields matching the most words, marked as close rather than exact. */
const search = query => {
  const all = normalize(query).split(' ').filter(Boolean), useful = all.filter(w => !filler.has(w)), words = useful.length ? useful : all;
  if (!words.length) return { found: fields, close: false };
  const scored = fields.map(f => { const text = normalize(f.join(' ')).split(' '); return [f, words.filter(w => text.some(x => x.startsWith(w) || (synonyms[w] && x.startsWith(synonyms[w])))).length]; });
  const best = Math.max(...scored.map(s => s[1]));
  return { found: best ? scored.filter(s => s[1] === best).map(s => s[0]) : [], close: best > 0 && best < words.length };
};
const picks = topics.map(t => fields.findIndex(f => normalize(f.join(' ')).includes(t.query)));
const ideas = ['Biology', 'Psychology', 'Chemistry', 'Physics', 'Medicine'];

function Fields({ query, setQuery, pick }) {
  const { found, close } = useMemo(() => search(query), [query]), box = useRef(null);
  return <section className="fields t-mineral" id="fields" data-bar="mineral" aria-labelledby="fields-title">
    <div className="fields-head">
      <h2 id="fields-title">Find your research field.</h2>
      <p>Explore example areas of study, then visit the official mentor directory for current profiles and availability.</p>
    </div>
    <div className="fields-search">
      <label htmlFor="field-search">Search example research fields</label>
      <div><input id="field-search" ref={box} type="search" autoComplete="off" placeholder="Try biology, psychology or genetics" value={query} onChange={e => setQuery(e.target.value)} />
        {query && <button type="button" onClick={() => { setQuery(''); box.current.focus(); }}>Clear</button>}</div>
      <div className="fields-ideas" role="group" aria-label="Suggested searches">{ideas.map(w => <button key={w} type="button" aria-pressed={query === w} onClick={() => setQuery(query === w ? '' : w)}>{w}</button>)}</div>
      <p className="fields-count" aria-live="polite">{found.length === fields.length ? (pick >= 0 ? `All example research fields. ${fields[picks[pick]][0]} is highlighted.` : 'All example research fields') : close ? 'Closest example fields' : `${found.length} ${found.length === 1 ? 'field' : 'fields'} found`}</p>
    </div>
    <MotionConfig reducedMotion="user"><LayoutGroup><ul className="fields-list">
      <AnimatePresence initial={false} mode="popLayout">
        {found.map(([name, about]) => <motion.li key={name} className={pick >= 0 && !query && fields[picks[pick]][0] === name ? 'is-picked' : undefined} layout="position" exit={{ opacity: 0 }} transition={{ duration: 0.28, ease: [0.23, 1, 0.32, 1] }}><h3>{name}</h3><p>{about}</p></motion.li>)}
      </AnimatePresence>
    </ul></LayoutGroup></MotionConfig>
    {!found.length && <p className="fields-empty">No example field matches “{query}”. Try {ideas.map((w, i) => <span key={w}>{i ? ', ' : ''}<button type="button" onClick={() => setQuery(w)}>{w}</button></span>)}, or look through the <a href={links.profiles}>official mentor profiles</a>.</p>}
    <p className="fields-foot"><a className="btn" href={links.profiles}>View official mentor profiles</a><span className="small">These examples do not indicate mentor availability.</span></p>
  </section>;
}

export default function Explore() {
  const [query, setQuery] = useState(''), [pick, setPick] = useState(-1);
  return <><Focus /><Panels onField={i => { setQuery(''); setPick(i); }} /><Fields query={query} setQuery={setQuery} pick={pick} /></>;
}
