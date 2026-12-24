import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { links, tracks } from '../content.js';
import { Apply } from './Layout.jsx';
import { Plant } from './Flora.jsx';
import { MOVE, useScenes } from '../motion.js';

// Each picture has its own sample question, answered by the plants in it.
const questions = { intro: 'How does water quality shape ecosystems?', fair: 'How much light does a seedling need?', journal: 'Which flowers bring the most bees?' };

const Pots = () => <svg viewBox="0 0 300 172">{[[52, 58, .26], [150, 82, .36], [248, 106, .48]].map(([x, h, size], i) => <g key={x}>
  <Plant x={x} base={136} h={h - 14} lean={3} kind="tulip" size={size * 1.1} leaves={3} leafScale={.72} width={4.5} />
  <path d={`M${x - 27} 128H${x + 27}L${x + 20} 170H${x - 20}Z`} fill="#253122" /><rect x={x - 31} y="122" width="62" height="11" rx="2" fill="#253122" />
</g>)}</svg>;

// The result, drawn as a chart: the same three plants, measured.
const Plot = () => <svg viewBox="0 0 300 210"><path d="M34 8V190H292" fill="none" stroke="#253122" strokeWidth="3" />
  {[40, 90, 140].map(y => <path key={y} d={`M26 ${y}H34`} stroke="#253122" strokeWidth="3" />)}
  {[[82, 58, .34], [166, 104, .42], [250, 148, .5]].map(([x, h, size]) => <Plant key={x} x={x} base={189} h={h - 14} kind="cosmos" size={size} leaves={2} leafScale={.8} width={9} />)}
</svg>;

const Notebook = () => <div className="thing book">
  <div className="book-page"><b>My question</b><strong>{questions.intro}</strong></div>
  <div className="book-cover"><div className="book-front"><b>Research notes</b></div>
    <div className="book-inside"><svg viewBox="0 0 200 270"><Plant x={96} base={222} h={150} lean={8} kind="poppy" size={.85} leaves={4} leafScale={.95} width={5} /><g fill="none" stroke="#253122" strokeWidth="2.5" strokeLinecap="round"><path d="M96 222C94 234 98 244 93 258M96 222C84 230 74 232 64 246M96 222C108 230 118 232 130 246" /></g></svg></div></div>
</div>;
const Board = () => <div className="thing board">
  <div className="board-centre"><strong>{questions.fair}</strong><Pots /></div>
  <div className="board-wing board-left"><div className="board-face"><b>Question</b><b>Method</b></div><div className="board-back" /></div>
  <div className="board-wing board-right"><div className="board-face"><b>Evidence</b><b>Findings</b></div><div className="board-back" /></div>
</div>;
const Paper = () => <div className="thing paper"><div className="sheet sheet-2" />
  <div className="sheet sheet-1"><strong>{questions.journal}</strong><Plot /></div>
</div>;
// Wide enough for names on the left and the picture on the right. The same test is in the CSS.
const SIDE = '(min-width: 900px), (min-width: 640px) and (max-height: 500px)';
const things = { intro: Notebook, fair: Board, journal: Paper };

const Grass = () => <svg className="turf" viewBox="0 0 1600 60" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
  {Array.from({ length: 156 }, (_, i) => { const x = Math.round(i * 10.4 - 8), h = 22 + (i * 37 % 26), d = (i * 53 % 22) - 11; return <path key={i} d={`M${x - 4} 61Q${x} ${(60 - h * .6).toFixed(1)} ${x + d} ${60 - h}Q${x + 4} ${60 - h * .5} ${x + 5} 61Z`} fill={i % 3 ? '#437742' : '#7fa37e'} />; })}
</svg>;

/** Choose a program and see what you make in it. All three are in the HTML. */
export default function ProgramPicker({ title, page = false, children }) {
  const [chosen, setChosen] = useState(0), moved = useRef(false);
  const Title = page ? 'h1' : 'h2', Name = page ? 'h2' : 'h3';
  // A link such as programs.html#fair opens on that program.
  useEffect(() => { const i = tracks.findIndex(t => '#' + t.id === location.hash); if (i > 0) setChosen(i); }, []);
  const play = root => {
    const item = root.querySelector('.choice.is-open'), tl = gsap.timeline();
    tl.fromTo(item.querySelector('.thing'), { '--open': 0 }, { '--open': 1, duration: 1.1, ease: 'power3.inOut' }, 0);
    return tl;
  };
  const ref = useScenes((g, el) => { g.timeline({ scrollTrigger: { trigger: el.querySelector('.choices'), start: 'top 65%', once: true, onEnter: () => play(el) } }); });
  useEffect(() => {
    if (!moved.current) return;
    moved.current = false;
    if (!matchMedia(MOVE).matches) return;
    const tl = play(ref.current);
    return () => { tl.progress(1).kill(); };
  }, [chosen]);
  // In one column, closing the program above would push the tapped one off screen: hold it where it was.
  const held = useRef(null);
  useLayoutEffect(() => {
    if (!held.current) return;
    const { button, top } = held.current;
    held.current = null;
    window.scrollBy({ top: button.getBoundingClientRect().top - top, behavior: 'instant' });
    // On a phone the picture can sit below the screen: bring it up, but never scroll the tapped name away.
    const below = ref.current.querySelector('.choice.is-open .scene').getBoundingClientRect().bottom + 12 - innerHeight, room = button.getBoundingClientRect().top - document.querySelector('header').offsetHeight - 8;
    if (below > 0 && room > 0) window.scrollBy({ top: Math.min(below, room), behavior: matchMedia(MOVE).matches ? 'smooth' : 'instant' });
  }, [chosen]);
  // Keyboard choices switch at once; a click or tap plays the object opening.
  const choose = (i, e) => { if (i === chosen) return; moved.current = e.detail > 0; if (!matchMedia(SIDE).matches) held.current = { button: e.currentTarget, top: e.currentTarget.getBoundingClientRect().top }; setChosen(i); };
  return <section className="programs t-cream" aria-labelledby="programs-title" ref={ref}><div className="wrap"><div className="picker">
    <Title id="programs-title">{title}</Title>
    {children && <p className="programs-lead">{children}</p>}
    <div className="choices">{tracks.map((t, i) => { const Thing = things[t.id], open = i === chosen; return <article key={t.id} id={t.id} className={`choice${open ? ' is-open' : ''}`}>
      <Name><button type="button" aria-expanded={open} aria-disabled={open || undefined} aria-controls={`${t.id}-about`} onClick={e => choose(i, e)}><span>{t.name}</span>{t.weeks && <small>{t.weeks}</small>}</button></Name>
      <div className="choice-about" id={`${t.id}-about`}>
        <div className="scene" aria-hidden="true"><Thing /><Grass /></div>
        <p>{t.desc}</p>
        {page && <ul className="learn">{t.outcomes.map(o => <li key={o}>{o}</li>)}</ul>}
        <div className="choice-end">{page ? <Apply /> : <a className="more" href={`programs.html#${t.id}`}>What you’ll learn<span className="sr"> in {t.name}</span></a>}<p>{page && t.time || (page ? <a href={links.email}>Ask how long it runs</a> : null)}</p></div>
      </div>
    </article>; })}</div>
  </div></div><Grass /></section>;
}
