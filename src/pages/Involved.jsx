import { links } from '../content.js';

const ways = [
  ['student', 't-terra', 'Do research', 'You’re in high school and want to work on a question with a mentor.', links.student, 'Apply as a student'],
  ['mentor', 't-copper', 'Be a mentor', 'You have research experience and want to support students.', links.mentor, 'Become a mentor'],
  ['chapter', 't-coal', 'Start a chapter', 'You want to bring the MARS mission to your school or community.', links.chapter, 'Start a chapter']
];
export default function Involved() {
  return <section className="top involved t-amber"><div className="wrap">
    <h1>There’s a place for you in this.</h1>
    <ul className="ways">{ways.map(([id, tone, title, text, href, go]) => <li key={id} className={`way ${tone}`}><h2>{title}</h2><p>{text}</p><a className="btn" href={href}>{go}</a></li>)}</ul>
    <div className="involved-notes">
      <p>Every link opens the official Project MARS website, where you’ll find eligibility and current openings. Students and mentors use the same page there.</p>
      <p>Under 18? Review the application and privacy details with a parent or guardian before you share personal information. Questions go to <a href={links.email}>MARS by email</a>.</p>
    </div>
  </div></section>;
}
