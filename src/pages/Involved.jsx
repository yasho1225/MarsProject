import { links } from '../content.js';
import { Apply, Closing } from '../components/Layout.jsx';

const ways = [
  { id: 'student', title: 'I’m a student', text: 'Get free one-on-one mentorship and do your own research project. No experience needed.', photo: ['student-s', 'A student in a red hoodie working on a laptop'], action: <Apply /> },
  { id: 'mentor', title: 'I want to mentor', text: 'Share your research experience and support students.', photo: ['mentor', 'Two people working through something together on a laptop'], action: <a className="btn" href={links.mentor}>Become a mentor</a>, note: 'Mentor and student information share one page on the official site.' },
  { id: 'chapter', title: 'I want to start a chapter', text: 'Bring the MARS mission to your school or community.', photo: ['group', 'Four young people talking around a table'], action: <a className="btn" href={links.chapter}>Start a chapter</a> }
];

export default function Involved() {
  return <>
    <section className="top top-red"><div className="wrap"><h1>There’s a place for you here.</h1><p className="lead">Students, mentors and chapter leaders all start on the official Project MARS website.</p></div></section>
    <section className="wrap ways" aria-label="Ways to get involved">
      {ways.map(w => <article key={w.id}><img src={`img/${w.photo[0]}.webp`} width="900" height="600" alt={w.photo[1]} /><h2>{w.title}</h2><p>{w.text}</p>{w.action}{w.note && <p className="small">{w.note}</p>}</article>)}
    </section>
    <section className="block block-peach" aria-labelledby="after"><div className="wrap two">
      <h2 id="after">After you apply</h2>
      <dl className="qa">
        <div><dt>You choose your topics</dt><dd>Pick the topics and mentorship format that work for you. The form lets you express a mentor preference.</dd></div>
        <div><dt>MARS decides placement</dt><dd>Availability and mentor placement are determined by the organization.</dd></div>
        <div><dt>Accepted students get to work</dt><dd>You may receive guidance in individual sessions or research pods, subject to availability.</dd></div>
      </dl>
    </div></section>
    <Closing />
  </>;
}
