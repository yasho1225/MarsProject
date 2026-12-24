import { fields, links, topics } from '../content.js';
import Close from '../components/Close.jsx';
import { threeField } from '../components/Flora.jsx';
import { Plant } from '../components/Flora.jsx';
import { grow, useScenes } from '../motion.js';
import ProgramPicker from '../components/ProgramPicker.jsx';

export default function Programs() {
  const asks = useScenes((gsap, el) => { const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 78%', once: true } }); el.querySelectorAll('.plant').forEach((p, i) => grow(tl, p, i * .25, [1.9, 1.4, 1][i])); });
  return <>
    <ProgramPicker title="Choose a program." page>Project MARS runs its programs online. No prior research experience required.</ProgramPicker>
    <section className="ideas t-cream" aria-labelledby="ideas-title"><div className="wrap">
      <h2 id="ideas-title">Questions you could start with</h2>
      <ul className="asks" ref={asks}>{topics.map((t, i) => <li key={t.name}><svg viewBox="0 0 200 420" preserveAspectRatio="xMinYMax meet" aria-hidden="true"><Plant x={90} base={422} h={[330, 215, 105][i]} lean={[14, -12, 10][i]} kind={['allium', 'poppy', 'tulip'][i]} size={[1.15, 1.3, 1.2][i]} leaves={[5, 4, 3][i]} leafScale={1.05} width={6} /></svg><h3>{t.question}</h3><p>{t.note}</p></li>)}</ul>
      <h3 className="fields-title" id="fields">Fields students can explore</h3>
      <ul className="fields">{fields.map(([name, about]) => <li key={name}><b>{name}</b><span>{about}</span></li>)}</ul>
      <p className="small"><a href={links.profiles}>See who is mentoring now</a></p>
    </div></section>
    <Close title="Ready to plant one?" field={threeField}><a className="more" href="join.html#questions">Read the questions first</a></Close>
  </>;
}
