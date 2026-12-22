import { compare, links, steps, tracks } from '../content.js';
import { tidy } from './tidy.jsx';

/** Four steps from application to finished research, joined by a line that fills once. */
const plain = ['Apply', 'Meet your mentor', 'Do the research', 'Share what you found'];
const short = ['Tell MARS what you’re curious about on the official site.', 'If accepted, you may get one-on-one sessions or join a small research pod.', 'Read, plan, test and analyze, with feedback along the way.', 'Finish with a paper, a presentation or a science fair project.'];
export const Steps = () => <ol className="steps" data-in>
  {plain.map((name, i) => <li key={name} style={{ '--i': i }}><span className="steps-n" aria-hidden="true">{i + 1}</span><h3>{name}</h3><p>{tidy(short[i])}</p></li>)}
</ol>;

/** The three programs side by side, so the difference is visible at a glance. */
export const Compare = ({ page = '' }) => <div className="compare">
  {tracks.map(t => { const c = compare[t.id]; return <a key={t.id} className={`choice choice-${t.id}`} href={`${page}#${t.id}`}>
    <p className="choice-best">{c.best}</p>
    <h3>{t.name}</h3>
    <dl><div><dt>You finish with</dt><dd>{c.result}</dd></div><div><dt>How long</dt><dd>{c.length}</dd></div></dl>
    <span className="choice-go">See details</span>
  </a>; })}
</div>;

export const Numbers = () => <section className="numbers" aria-label="Project MARS in numbers">
  <div className="wrap">
    <dl>{[['150+', 'researchers'], ['32', 'states impacted'], ['40+', 'recruitment hubs']].map(([n, what]) => <div key={what}><dt>{what}</dt><dd>{n}</dd></div>)}</dl>
    <p className="small">Figures reported by <a href={links.official}>Project MARS</a>; not independently verified.</p>
  </div>
</section>;

/** The mission in the students' own terms: each worry is crossed out, then answered. */
const worries = [['I’ve never done research.', 'No experience needed.', 'No prior research experience required.'], ['There’s no lab near me.', 'It’s all online.', 'Project MARS describes its programs as virtual.'], ['I can’t afford a program.', 'One-on-one sessions are free.', 'Confirm any other costs with Project MARS.']];
export const Worries = () => <ul className="worries">
  {worries.map(([worry, answer, note]) => <li key={worry} data-in><p className="worry"><s>{worry}</s></p><div className="answer"><p>{answer}</p><p className="small">{note}</p></div></li>)}
</ul>;

export const Journey = () => <ol className="journey">
  {steps.map(s => <li key={s.word}><p className="journey-word">{s.word}</p><div><h3>{s.title}</h3><p>{s.desc}</p></div><p className="journey-note">{s.note}</p></li>)}
</ol>;
