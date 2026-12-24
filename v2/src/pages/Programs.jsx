import { fields, links, topics, tracks } from '../content.js';
import { Apply } from '../components/Layout.jsx';
import { Plant } from '../components/Flora.jsx';
import { grow, useScenes } from '../motion.js';
import ProgramPicker from '../components/ProgramPicker.jsx';

export default function Programs() {
  const asks = useScenes((gsap, el) => { const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 78%', once: true } }); el.querySelectorAll('.plant').forEach((p, i) => grow(tl, p, i * .15, 1.1)); });
  return <>
    <ProgramPicker title="Choose a program." page>Project MARS runs its programs online. No prior research experience required.</ProgramPicker>
    <section className="learn t-haze" aria-labelledby="learn-title"><div className="wrap">
      <h2 id="learn-title">What you’ll learn</h2>
      <dl>{tracks.map(t => <div key={t.id}><dt>{t.name}</dt>{t.outcomes.map(o => <dd key={o}>{o}</dd>)}</div>)}</dl>
    </div></section>
    <section className="ideas t-cream" aria-labelledby="ideas-title"><div className="wrap">
      <h2 id="ideas-title">Not sure what to ask yet?</h2>
      <ul className="asks" ref={asks}>{topics.map((t, i) => <li key={t.name}><svg viewBox="0 0 120 170" aria-hidden="true"><Plant x={60} base={170} h={[92, 84, 78][i]} lean={[8, -6, 6][i]} kind={['allium', 'poppy', 'tulip'][i]} size={[.62, .72, .8][i]} leaves={3} leafScale={.8} width={4.5} /></svg><h3>{t.question}</h3><p>{t.note}</p></li>)}</ul>
      <p className="small">Sample questions to get you thinking, not assignments.</p>
      <h3 className="fields-title">Fields students can explore</h3>
      <ul className="fields">{fields.map(([name, about]) => <li key={name}><b>{name}</b><span>{about}</span></li>)}</ul>
      <p className="small"><a href={links.profiles}>See who is mentoring now</a></p>
    </div></section>
    <section className="close t-sun"><div className="wrap"><h2>Ready to plant one?</h2><div><p className="small">You’ll apply on the official Project MARS website. If you’re under 18, look through the form with a parent or guardian first.</p><div className="actions"><Apply /><a className="more" href="join.html#questions">Read the questions first</a></div></div></div></section>
  </>;
}
