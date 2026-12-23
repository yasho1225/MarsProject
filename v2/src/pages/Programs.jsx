import { fields, links, topics } from '../content.js';
import { Apply } from '../components/Layout.jsx';
import ProgramPicker from '../components/ProgramPicker.jsx';

export default function Programs() {
  return <>
    <ProgramPicker title="Choose a program." page>Every program is online, and you don’t need research experience for any of them. See current openings on the <a href={links.services}>official program page</a>.</ProgramPicker>
    <section className="ideas t-cream" aria-labelledby="ideas-title"><div className="wrap">
      <h2 id="ideas-title">Not sure what to ask yet?</h2>
      <ul className="asks">{topics.map(t => <li key={t.name}><h3>{t.question}</h3><p>{t.note}</p></li>)}</ul>
      <p className="small">Sample questions to get you thinking, not assignments.</p>
      <h3 className="fields-title">Fields students can explore</h3>
      <ul className="fields">{fields.map(([name, about]) => <li key={name}><b>{name}</b><span>{about}</span></li>)}</ul>
      <p className="small">These examples do not indicate mentor availability. <a href={links.profiles}>See the official mentor profiles</a>.</p>
    </div></section>
    <section className="close t-sun"><div className="wrap"><h2>Ready to plant one?</h2><div><div className="actions"><Apply /><a className="more" href="join.html#questions">Read the questions first</a></div><p className="small">You’ll apply on the official Project MARS website. If you’re under 18, look through the form with a parent or guardian first.</p></div></div></section>
  </>;
}
