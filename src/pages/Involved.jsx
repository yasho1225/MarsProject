import { links } from '../content.js';
import { Mark } from '../components/Pen.jsx';

const ways = [
  ['I’m a high school student with a question.', 'Apply for mentorship. No research experience needed.', links.student, 'Apply as a student'],
  ['I have research experience to share.', 'Support students as they learn how research works.', links.mentor, 'Become a mentor'],
  ['I want to bring this to my school or community.', 'Start a chapter and carry the MARS mission there.', links.chapter, 'Start a chapter']
];
export default function Involved() {
  return <section className="involved t-board"><div className="wrap" data-in>
    <h1>Which one sounds like <Mark at={.4}>you?</Mark></h1>
    <ul>{ways.map(([who, text, href, go]) => <li key={go}><h2>{who}</h2><div><p>{text}</p><a className="btn" href={href}>{go}</a></div></li>)}</ul>
    <div className="involved-foot">
      <p>These links open the official Project MARS website, where you’ll find eligibility and current openings. Students and mentors use the same page there.</p>
      <p>Under 18? Review the application and privacy details with a parent or guardian before you share personal information. Questions? <a href={links.email}>Email MARS</a>.</p>
    </div>
  </div></section>;
}
