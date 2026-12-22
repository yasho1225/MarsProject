import { steps } from '../content.js';
import { Closing, Numbers } from '../components/Layout.jsx';
import { Arrow, Mark, Note } from '../components/Pen.jsx';
import ScrollReveal from '../components/bits/ScrollReveal.jsx';

export default function Mission() {
  return <>
    <section className="mission t-legal"><div className="wrap" data-in>
      <h1>Opening research to <Mark at={.4}>more</Mark> students.</h1>
      <div className="mission-text">
        <p className="mission-note"><Note at={1}>Not the planet!</Note><Arrow to="left" at={1.5} /></p>
        <p className="lead"><b>M</b>edical <b>A</b>ssociation of <b>R</b>esearch and <b>S</b>cience. That’s what MARS stands for. It describes itself as a student-led initiative working to remove barriers to scientific research.</p>
      </div>
      <ScrollReveal baseOpacity={.55} baseRotation={0} enableBlur={false} wordAnimationEnd="center 60%">Its goal is to help high school students investigate questions, evaluate evidence and communicate findings.</ScrollReveal>
    </div></section>
    <section className="work t-paper" aria-labelledby="work-title"><div className="wrap">
      <img src="img/table.webp" width="1700" height="1133" alt="Three young people laugh together over laptops at a wooden table" loading="lazy" />
      <div className="work-text">
        <h2 id="work-title">What students do here</h2>
        <ol>{steps.map(s => <li key={s.word}><h3><em>{s.word}.</em> {s.title}</h3><p>{s.desc}</p><p className="work-note">{s.note}</p></li>)}</ol>
        <Numbers />
      </div>
    </div></section>
    <Closing tone="t-eraser">What do <Mark at={.3}>you</Mark> want to know?</Closing>
  </>;
}
