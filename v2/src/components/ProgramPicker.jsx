import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { links, tracks } from '../content.js';
import { Apply } from './Layout.jsx';
import { Plant } from './Flora.jsx';
import { MOVE, grow, useScenes } from '../motion.js';

// One sample question runs through all three pictures, so they read as question, experiment, paper.
const question = 'How does water quality shape ecosystems?', note = 'Compare public water-quality reports with published ecology research.';
const makes = { intro: 'A research question and a method', fair: 'A project for a science fair', journal: 'A paper to submit for review' };

const Pots = ({ labels }) => <svg viewBox="0 0 300 190">{[[52, 58, .26], [150, 82, .36], [248, 106, .48]].map(([x, h, size], i) => <g key={x}>
  <Plant x={x} base={136} h={h - 14} lean={3} kind="poppy" size={size} leaves={3} leafScale={.72} width={4.5} />
  <path d={`M${x - 27} 128H${x + 27}L${x + 20} 170H${x - 20}Z`} fill="#253122" /><rect x={x - 31} y="122" width="62" height="11" rx="2" fill="#253122" />
  {labels && <text x={x} y="187" textAnchor="middle" fontSize="13" fontWeight="700" fill="#253122">{`Water ${'ABC'[i]}`}</text>}
</g>)}</svg>;
const Lines = ({ n }) => <span className="lines">{Array.from({ length: n }, (_, i) => <i key={i} />)}</span>;

const Notebook = () => <div className="thing book">
  <div className="book-page"><b>My question</b><strong>{question}</strong><b>My method</b><span>{note}</span></div>
  <div className="book-cover"><div className="book-front"><b>Research notes</b></div>
    <div className="book-inside"><svg viewBox="0 0 200 270"><Plant x={96} base={222} h={150} lean={8} kind="poppy" size={.85} leaves={4} leafScale={.95} width={5} /><g fill="none" stroke="#253122" strokeWidth="2.5" strokeLinecap="round"><path d="M96 222C94 234 98 244 93 258M96 222C84 230 74 232 64 246M96 222C108 230 118 232 130 246" /></g></svg></div></div>
</div>;
const Board = () => <div className="thing board">
  <div className="board-centre"><strong>{question}</strong><Pots labels /></div>
  <div className="board-wing board-left"><div className="board-face"><b>Question</b><span>What do you want to understand?</span><b>Method</b><span>How will you investigate it?</span></div><div className="board-back" /></div>
  <div className="board-wing board-right"><div className="board-face"><b>Evidence</b><span>What does the evidence tell you?</span><b>Findings</b><span>What did you discover?</span></div><div className="board-back" /></div>
</div>;
const Paper = () => <div className="thing paper"><div className="sheet sheet-3" /><div className="sheet sheet-2" />
  <div className="sheet sheet-1"><strong>{question}</strong><div className="columns"><div><b>Abstract</b><Lines n={6} /><b>Methods</b><Lines n={5} /></div><div><Pots /><Lines n={7} /></div></div></div>
</div>;
const things = { intro: Notebook, fair: Board, journal: Paper };

const edge = [[34, 128, -10, 'daisy', .72], [92, 78, -6, 'tulip', .5], [710, 84, 8, 'tulip', .52], [768, 138, 10, 'daisy', .78]];
const Grass = () => <svg className="turf" viewBox="0 0 800 210" preserveAspectRatio="xMidYMax slice">
  {Array.from({ length: 80 }, (_, i) => { const x = i * 10.4 - 8, h = 22 + (i * 37 % 26), d = (i * 53 % 22) - 11; return <path key={i} d={`M${x - 4} 211Q${x} ${210 - h * .6} ${x + d} ${210 - h}Q${x + 4} ${210 - h * .5} ${x + 5} 211Z`} fill={i % 3 ? '#437742' : '#7fa37e'} />; })}
  {edge.map(([x, h, lean, kind, size]) => <Plant key={x} x={x} base={214} h={h} lean={lean} kind={kind} size={size} leaves={2} width={4.5} />)}
</svg>;

/** Choose a program and see what you make in it. All three are in the HTML. */
export default function ProgramPicker({ title, page = false, children }) {
  const [chosen, setChosen] = useState(0), moved = useRef(false);
  const Title = page ? 'h1' : 'h2', Name = page ? 'h2' : 'h3';
  const play = root => {
    const item = root.querySelector('.choice.is-open'), tl = gsap.timeline();
    tl.fromTo(item.querySelector('.thing'), { '--open': 0 }, { '--open': 1, duration: 1.1, ease: 'power3.inOut' }, 0);
    item.querySelectorAll('.turf > .plant').forEach((p, i) => grow(tl, p, .15 + i * .06, .6));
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
  }, [chosen]);
  // Keyboard choices switch at once; a click or tap plays the object opening.
  const choose = (i, e) => { if (i === chosen) return; moved.current = e.detail > 0; if (innerWidth < 900) held.current = { button: e.currentTarget, top: e.currentTarget.getBoundingClientRect().top }; setChosen(i); };
  return <section className="programs t-cream" aria-labelledby="programs-title" ref={ref}><div className="wrap">
    <Title id="programs-title">{title}</Title>
    {children && <p className="programs-lead">{children}</p>}
    <div className="choices">{tracks.map((t, i) => { const Thing = things[t.id], open = i === chosen; return <article key={t.id} id={t.id} className={`choice${open ? ' is-open' : ''}`}>
      <Name><button type="button" aria-expanded={open} aria-disabled={open || undefined} aria-controls={`${t.id}-about`} onClick={e => choose(i, e)}><span>{t.name}</span><small>{t.type}</small></button></Name>
      <div className="choice-about" id={`${t.id}-about`}>
        <figure><div className="scene" aria-hidden="true"><Thing /><Grass /></div><figcaption><span>What you work toward</span><b>{makes[t.id]}</b></figcaption></figure>
        <div className="choice-text"><p><b>{t.title}</b> {t.desc}</p>
          <p className="learn"><b>You’ll learn:</b></p><ul>{t.outcomes.map(o => <li key={o}>{o}</li>)}</ul>
          <div className="choice-end"><p className="time"><b>Time:</b> {t.id === 'intro' ? <>see the <a href={links.services}>official program page</a></> : t.meta.replace(' · ', ', ').replace('Flexible', 'flexible')}</p>
          <Apply /></div></div>
      </div>
    </article>; })}</div>
  </div></section>;
}
