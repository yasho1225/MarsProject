import { links } from '../content.js';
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
      <figure className="crowd-figure"><div className="crowd"><img src="img/nuclei.webp" width="1024" height="1024" alt="Hundreds of glowing orange cell nuclei scattered across a dark field" fetchPriority="high" /></div><Credit id="nuclei" /></figure>
      <h1 id="join-title">Make your next discovery.</h1>
      <div className="join-apply">
        <p>Find current opportunities on the official MARS site. Applications are managed separately by the organization.</p>
        <Magnet padding={70} strength={5} maxOffset={14}><a className="btn btn-big" href={links.student}>Student application information</a></Magnet>
        <p className="small">Under 18? Review application and privacy requirements with a parent or guardian before sharing personal information.</p>
      </div>
    </section>
    <div className="ways">
      <section className="way way-mentor t-amber" data-bar="amber" aria-labelledby="mentor-title"><h2 id="mentor-title">Become a mentor</h2><div><p>Share your research experience and support students.</p><a className="btn" href={links.mentor}>Mentor application information</a></div></section>
      <section className="way way-chapter t-verdigris" aria-labelledby="chapter-title"><h2 id="chapter-title">Start a chapter</h2><div><p>Bring the MARS mission to your school or community.</p><a className="btn" href={links.chapter}>Chapter application information</a></div></section>
    </div>
  </div>;
}
