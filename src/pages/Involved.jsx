import { links, topics } from '../content.js';
import { gsap, useScene } from '../lib/motion.js';
import { Credit } from '../components/Plate.jsx';
import Magnet from '../components/react-bits/Magnet.jsx';

export default function Involved() {
  const ref = useScene(root => {
    const q = gsap.utils.selector(root);
    // Start on a few cells, pull back to the whole population.
    gsap.fromTo(q('.crowd img'), { scale: 3.4 }, { scale: 1.02, duration: 2.2, ease: 'expo.out' });
  });
  return <div ref={ref}>
    <section className="join t-oxide" data-bar="oxide" aria-labelledby="join-title">
      <figure className="crowd-figure"><div className="crowd"><img src="img/nuclei.webp" width="1024" height="1024" alt="Hundreds of glowing orange cell nuclei scattered across a dark field" fetchPriority="high" /><span className="scrim" /></div><Credit id="nuclei" /></figure>
      <h1 id="join-title">Make your next discovery.</h1>
      <div className="join-apply">
        <p>Find current opportunities on the official MARS site. Applications are managed separately by the organization.</p>
        <Magnet padding={70} strength={5} maxOffset={14}><a className="btn btn-big" href={links.student}>Student application information</a></Magnet>
        <p className="small">Under 18? Review application and privacy requirements with a parent or guardian before sharing personal information.</p>
      </div>
    </section>
    <section className="after t-mineral" data-bar="mineral" aria-labelledby="after-title">
      <h2 id="after-title">What happens when you apply</h2>
      <ol>
        <li><h3>You apply on the official site</h3><p>Choose the topics and mentorship format that work for you. The form lets you express a mentor preference.</p></li>
        <li><h3>Project MARS decides placement</h3><p>Availability and mentor placement are determined by the organization.</p></li>
        <li><h3>Accepted students get to work</h3><p>You may receive guidance in individual sessions or research pods, subject to availability.</p></li>
      </ol>
    </section>
    <div className="ways">
      <section className="way way-mentor t-amber" data-bar="amber" aria-labelledby="mentor-title"><h2 id="mentor-title">Become a mentor</h2><div><p>Share your research experience and support students.</p><a className="btn" href={links.mentor}>Mentor application information</a><p className="small">Mentor and student information share one page on the official site.</p></div>
        <figure><img src="img/cajal-ink.webp" width="842" height="1310" alt="Two neurons side by side, their branches reaching into the same space, drawn in ink" loading="lazy" /><figcaption className="credit">{topics[0].title}, paper removed. <a href={topics[0].source}>{topics[0].credit}</a></figcaption></figure></section>
      <section className="way way-chapter t-verdigris" aria-labelledby="chapter-title"><h2 id="chapter-title">Start a chapter</h2><div><p>Bring the MARS mission to your school or community.</p><a className="btn" href={links.chapter}>Chapter application information</a></div>
        <figure><img src="img/lily.webp" width="922" height="922" alt="Clusters of plant cells, each a small community inside a larger one" loading="lazy" /><Credit id="lily" /></figure></section>
    </div>
  </div>;
}
