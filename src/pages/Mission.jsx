import { links } from '../content.js';
import { Closing } from '../components/Layout.jsx';
import { Journey, Numbers, Worries } from '../components/Parts.jsx';

export default function Mission() {
  return <>
    <section className="mission-top">
      <img src="img/class.webp" srcSet="img/class-s.webp 900w, img/class.webp 1800w" sizes="(max-width: 899px) 100vw, 101vw" width="1800" height="1200" alt="A student standing with a notebook in her arms while classmates write at their desks" fetchPriority="high" />
      <div className="wrap"><h1>Research should be open to every student.</h1></div>
    </section>
    <section className="block wrap two" aria-labelledby="who">
      <h2 id="who">Who we are</h2>
      <div className="prose"><p className="lead">The Medical Association of Research and Science (Project MARS) describes itself as a student-led initiative working to remove barriers to scientific research.</p><p>Its goal is to help high school students investigate questions, evaluate evidence and communicate findings.</p><p><a className="more" href={links.profiles}>Meet the mentors on the official site</a></p></div>
    </section>
    <section className="block block-peach" aria-labelledby="barriers"><div className="wrap">
      <div className="block-head"><h2 id="barriers">The barriers we want gone</h2></div>
      <Worries />
    </div></section>
    <section className="block wrap" aria-labelledby="journey">
      <div className="block-head"><h2 id="journey">What you’ll do, from question to findings</h2></div>
      <Journey />
    </section>
    <Numbers />
    <Closing title="Be part of it." />
  </>;
}
