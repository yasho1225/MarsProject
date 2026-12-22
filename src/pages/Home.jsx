import { useEffect } from 'react';
import { faqs } from '../content.js';
import { Apply, Closing } from '../components/Layout.jsx';
import { tidy } from '../components/tidy.jsx';
import { Compare, Numbers, Steps, Worries } from '../components/Parts.jsx';

// Old one-page links keep working now that sections are pages.
const moved = { '#programs': 'programs.html', '#explore': 'explore.html', '#mission': 'mission.html', '#mentors': 'explore.html#fields', '#faq': 'faq.html', '#involved': 'involved.html' };

export default function Home() {
  useEffect(() => { const to = moved[location.hash]; if (to) location.replace(to); }, []);
  return <>
    <section className="hero">
      <div className="hero-text">
        <h1>Do real research in high school.</h1>
        <p className="lead">Project MARS gives high school students free <span className="nowrap">one-on-one</span> research mentorship, online.</p>
        <p className="actions"><Apply className="btn-white" /><a className="btn btn-line" href="#how">See how it works</a></p>
        <p className="hero-name"><strong>MARS</strong> is the Medical Association of Research and Science.</p>
      </div>
      <img className="hero-photo" src="img/student.webp" srcSet="img/student-s.webp 900w, img/student.webp 1800w" sizes="(max-width: 899px) 100vw, 60vw" width="1800" height="1200" alt="A student in a red hoodie and headphones working on a laptop, pen in hand" fetchPriority="high" />
    </section>
    <section className="block wrap" aria-labelledby="why">
      <div className="block-head"><h2 id="why">Our mission is to remove what keeps students out of research.</h2></div>
      <Worries />
    </section>
    <section className="block block-peach" id="how" aria-labelledby="how-title"><div className="wrap">
      <div className="block-head"><h2 id="how-title">How it works</h2></div>
      <Steps />
    </div></section>
    <section className="block wrap" aria-labelledby="programs-title">
      <div className="block-head"><h2 id="programs-title">Which one sounds like you?</h2><p>Three online programs. Pick the one that matches where you are now.</p></div>
      <Compare page="programs.html" />
    </section>
    <Numbers />
    <section className="block wrap two" aria-labelledby="faq-title">
      <h2 id="faq-title">Quick answers</h2>
      <div>
        <dl className="qa">{[0, 5, 3, 4].map(i => <div key={i}><dt>{tidy(faqs[i][0])}</dt><dd>{tidy(faqs[i][1])}</dd></div>)}</dl>
        <p><a className="more" href="faq.html">Read all the FAQs</a></p>
      </div>
    </section>
    <Closing />
  </>;
}
