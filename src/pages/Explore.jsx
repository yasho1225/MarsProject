import { useMemo, useRef, useState } from 'react';
import { AnimatePresence, LayoutGroup, motion, MotionConfig } from 'motion/react';
import { fields, links, topics } from '../content.js';
import { gsap, ScrollTrigger, scrollTo, useScene } from '../lib/motion.js';
import { Credit, Loupe } from '../components/Plate.jsx';

const START = 10, END = 24, FRAMES = 30, COLS = 6, TILE = 448, STEP = 0.58; // every second slice of a stack recorded at 0.29 µm intervals

/* A real focal stack: 30 images of the same cells, each focused 0.58 µm deeper. Scrolling turns the focus wheel. */
function Focus() {
  const canvas = useRef(null), sheet = useRef(null), input = useRef(null), out = useRef(null);
  const frame = useRef(10);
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
    gsap.to(s, { f: END, ease: 'none', onUpdate: () => show(s.f), scrollTrigger: { trigger: root, start: 'top top', end: 'bottom bottom', scrub: 0.3 } });
    gsap.fromTo(q('h1 span'), { filter: 'blur(18px)' }, { filter: 'blur(0px)', duration: 1.3, stagger: 0.16, ease: 'expo.out', clearProps: 'filter' });
    gsap.to(q('.eyepiece'), { scale: 1.12, ease: 'none', scrollTrigger: { trigger: root, start: 'top top', end: 'bottom bottom', scrub: true } });
  });
  return <section className="focus t-charcoal" data-bar="charcoal" ref={ref} aria-labelledby="explore-title">
    <div className="focus-stage">
      <figure className="focus-figure">
        <div className="eyepiece"><img src="img/cells.webp" width="900" height="900" alt="Fluorescence image of tightly packed cells: green nuclei inside a copper-coloured net of membranes" fetchPriority="high" /><canvas ref={canvas} width="1000" height="1000" aria-hidden="true" /></div>
        <Credit id="cells" />
      </figure>
      <div className="focus-text">
        <h1 id="explore-title"><span>What</span> <span>makes you</span> <span>curious?</span></h1>
        <p>Choose a field to explore a research question and a real scientific artifact.</p>
      </div>
      <label className="focus-wheel"><span>Focus depth</span><input ref={input} type="range" min="0" max={FRAMES - 1} defaultValue="10" onChange={e => show(+e.target.value)} /><output ref={out}>5.8 µm</output></label>
    </div>
  </section>;
}

const tones = ['paper', 'mineral', 'deep'];
function Panels({ onField }) {
  const st = useRef(null), panels = useRef([]);
  const [active, setActive] = useState(0);
  const ref = useScene((root, { wide }) => {
    if (!wide) {
      panels.current.forEach((el, i) => ScrollTrigger.create({ trigger: el, start: 'top 50%', end: 'bottom 50%', onToggle: s => s.isActive && setActive(i) }));
      return;
    }
    const track = root.querySelector('.panels-track');
    const tween = gsap.to(track, { xPercent: -100 * (topics.length - 1) / topics.length, ease: 'none',
      scrollTrigger: { trigger: root, start: 'top top', end: 'bottom bottom', scrub: true, onUpdate: s => setActive(Math.round(s.progress * (topics.length - 1))) } });
    st.current = tween.scrollTrigger;
    // Within the sideways journey each image drifts against its panel.
    root.querySelectorAll('.loupe-drift').forEach(el => gsap.fromTo(el, { x: 90 }, { x: -90, ease: 'none', scrollTrigger: { trigger: el.closest('.panel'), containerAnimation: tween, start: 'left right', end: 'right left', scrub: true } }));
    return () => { st.current = null; };
  });
  const go = (i, instant) => {
    setActive(i);
    const s = st.current;
    if (s) scrollTo(s.start + (s.end - s.start) * i / (topics.length - 1), { instant });
    else scrollTo(scrollY + panels.current[i].getBoundingClientRect().top - 60, { instant });
  };
  return <section className="panels" id="questions" ref={ref} aria-label="Example research questions" data-bar={tones[active]}>
    <div className="panels-stage">
      <div className={`panels-tabs t-${tones[active]}`} role="group" aria-label="Choose a research field">{topics.map((t, i) => <button key={t.id} type="button" aria-pressed={i === active} onClick={e => go(i, e.detail === 0)}>{t.name}</button>)}</div>
      <div className="panels-track">
        {topics.map((t, i) => <article key={t.id} ref={el => { panels.current[i] = el; }} className={`panel panel-${t.id} t-${tones[i]}`} aria-labelledby={`q-${t.id}`}
          onFocus={e => { if (st.current && i !== active && e.target.matches(':focus-visible')) go(i, true); }}>
          <div className="loupe-drift"><Loupe topic={t} /></div>
          <div className="panel-text">
            <p className="panel-field">{t.name}</p>
            <h2 id={`q-${t.id}`} className="question">{t.question}</h2>
            <p>{t.note}</p>
            <a className="btn" href="#fields" onClick={() => onField(t.query)}>Explore this field</a>
            <p className="small">Illustrative idea, not a research assignment.</p>
          </div>
        </article>)}
      </div>
    </div>
  </section>;
}

const normalize = s => s.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
const alias = { brain: 'neuroscience', environment: 'environmental' };
const search = query => { const words = normalize(query).split(' ').filter(Boolean); return fields.filter(f => { const text = normalize(f.join(' ')); return words.every(w => text.includes(alias[w] || w)); }); };

function Fields({ query, setQuery }) {
  const found = useMemo(() => search(query), [query]), box = useRef(null);
  return <section className="fields t-mineral" id="fields" data-bar="mineral" aria-labelledby="fields-title">
    <div className="fields-head">
      <h2 id="fields-title">Find your research field.</h2>
      <p>Explore example areas of study, then visit the official mentor directory for current profiles and availability.</p>
    </div>
    <div className="fields-search">
      <label htmlFor="field-search">Search example research fields</label>
      <div><input id="field-search" ref={box} type="search" autoComplete="off" placeholder="Try biology, psychology or genetics" value={query} onChange={e => setQuery(e.target.value)} />
        {query && <button type="button" onClick={() => { setQuery(''); box.current.focus(); }}>Clear</button>}</div>
      <p className="fields-count" aria-live="polite">{found.length === fields.length ? 'All example research fields' : `${found.length} ${found.length === 1 ? 'field' : 'fields'} found`}</p>
    </div>
    <MotionConfig reducedMotion="user"><LayoutGroup><ul className="fields-list">
      <AnimatePresence initial={false} mode="popLayout">
        {found.map(([name, about]) => <motion.li key={name} layout="position" exit={{ opacity: 0 }} transition={{ duration: 0.28, ease: [0.23, 1, 0.32, 1] }}><h3>{name}</h3><p>{about}</p></motion.li>)}
      </AnimatePresence>
    </ul></LayoutGroup></MotionConfig>
    {!found.length && <p className="fields-empty">No matching research fields. Try another topic.</p>}
    <p className="fields-foot"><a className="btn" href={links.profiles}>View official mentor profiles</a><span className="small">These examples do not indicate mentor availability.</span></p>
  </section>;
}

export default function Explore() {
  const [query, setQuery] = useState('');
  return <><Focus /><Panels onField={setQuery} /><Fields query={query} setQuery={setQuery} /></>;
}
