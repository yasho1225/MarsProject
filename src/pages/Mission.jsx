import { steps } from '../content.js';
import { Closing, Numbers } from '../components/Layout.jsx';
import ScrollReveal from '../components/bits/ScrollReveal.jsx';

const name = [['M', 'edical'], ['A', 'ssociation of'], ['R', 'esearch and'], ['S', 'cience']];
export default function Mission() {
  return <>
    <section className="top mission-top t-coal"><div className="wrap">
      <h1>Opening research to more students.</h1>
      <p className="lead">Project MARS describes itself as a student-led initiative working to remove barriers to scientific research.</p>
    </div></section>
    <div className="mission-photo t-coal"><div data-open><img src="img/table.webp" srcSet="img/table-s.webp 1000w, img/table.webp 2000w" sizes="100vw" width="2000" height="1333" alt="Three young people laugh together over laptops at a wooden table" /></div></div>
    <section className="goal t-coal"><div className="wrap">
      <ScrollReveal baseOpacity={.45} baseRotation={0} enableBlur={false} wordAnimationEnd="center center">The goal is to help high school students investigate questions, evaluate evidence and communicate findings.</ScrollReveal>
    </div></section>
    <section className="name t-terra" aria-labelledby="name-title"><div className="wrap">
      <h2 id="name-title" className="name-list" aria-label="MARS stands for Medical Association of Research and Science">{name.map(([a, b]) => <span key={a}><b>{a}</b>{b}</span>)}</h2>
      <p className="lead">Not the planet. MARS is a student-led organization for high school students who want to do research.</p>
    </div></section>
    <section className="journey t-white" aria-labelledby="journey-title"><div className="wrap">
      <h2 id="journey-title">What a student does here</h2>
      <ol>{steps.map(s => <li key={s.word}><p className="journey-word">{s.word}</p><div><h3>{s.title}</h3><p>{s.desc}</p></div><p className="journey-note">{s.note}</p></li>)}</ol>
      <Numbers />
    </div></section>
    <Closing tone="t-sand" title="Be one of them." />
  </>;
}
