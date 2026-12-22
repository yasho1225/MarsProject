import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { compare, tracks } from '../content.js';
import { Apply, Closing, Numbers } from '../components/Layout.jsx';
import { tidy } from '../components/tidy.jsx';

/** The site's one big scene: a small window onto research opens until it fills the screen. */
function Opening() {
  const scene = useRef(null);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    // Same condition as the CSS that pins the scene.
    mm.add('(prefers-reduced-motion: no-preference) and (min-height: 600px)', () => {
      const t = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: scene.current, start: 'top top', end: 'bottom bottom', scrub: .4 } });
      t.to('.open-photo', { '--open': 1, duration: 6, ease: 'power1.in' }, 0)
        .to('.open-photo img', { x: 0, y: 0, scale: 1.02, duration: 6, ease: 'power2.out' }, 0)
        .to('.open-hero', { yPercent: -14, autoAlpha: 0, duration: 2.2 }, .4)
        .to('.open-shade', { opacity: 1, duration: 2 }, 3.4)
        .fromTo('.open-line', { autoAlpha: 0, y: 60 }, { autoAlpha: 1, y: 0, duration: 2, ease: 'power2.out' }, 5.2)
        .to({}, { duration: 2 });
    }, scene);
    return () => mm.revert();
  }, []);
  return <section className="open t-terra" ref={scene} aria-labelledby="hero-title">
    <div className="open-stage">
      <div className="open-photo"><img src="img/path.webp" srcSet="img/path-s.webp 1000w, img/path.webp 2200w" sizes="(max-aspect-ratio: 1/1) 150vh, 100vw" width="2200" height="1467" alt="A student with a backpack walks between tall library shelves toward the light" fetchPriority="high" /><i className="open-shade" /></div>
      <div className="open-hero wrap">
        <h1 id="hero-title"><span>Real research.</span> <span>Before college.</span></h1>
        <p className="lead">{tidy('Project MARS gives high school students free one-on-one research mentorship, online.')}</p>
        <div className="actions"><Apply /><a className="btn btn-line" href="#how">See how it works</a></div>
      </div>
      <div className="open-line wrap">
        <h2>Our mission is to open research to more students.</h2>
        <p className="lead">MARS is the Medical Association of Research and Science, a student-led group working to remove what keeps students out.</p>
      </div>
    </div>
  </section>;
}

const needs = [['No experience.', 'No prior research experience required.'], ['No travel.', 'Project MARS runs its research programs online.'], ['No fee.', 'One-on-one sessions are free. Confirm any other costs with MARS.']];
const Needs = () => <section className="needs t-white" aria-labelledby="needs-title"><div className="wrap">
  <h2 id="needs-title" className="sub">What you need to start</h2>
  <ul>{needs.map(([big, note]) => <li key={big}><p className="needs-big">{big}</p><p>{tidy(note)}</p></li>)}</ul>
  <p className="needs-big needs-just">Just a question you want to answer.</p>
</div></section>;

const story = [
  ['Ask', 'Apply with a question.', 'Tell MARS what you’re curious about. It can be rough: “How does sleep affect memory?” is a fine place to begin.', 'writing', 'A student writes in a notebook at a wooden table'],
  ['Meet', 'Work with a mentor.', 'If you’re accepted, you may have one-on-one sessions or join a small research pod, depending on what’s available.', 'mentor', 'Two people work through a problem together at a laptop'],
  ['Investigate', 'Do the research.', 'Read what’s known, choose a method, and test your idea against evidence. Your mentor gives feedback along the way.', 'pipette', 'Gloved hands use a pipette above a row of sample tubes'],
  ['Share', 'Show what you found.', 'Finish with something real: a paper, a presentation or a science fair project.', 'smile', 'A smiling student looks up from an open notebook']
];
/** Four steps. On wide screens the picture stays beside the text, and each step opens the next one. */
function Story() {
  const list = useRef(null), [now, setNow] = useState(0);
  useEffect(() => {
    const io = new IntersectionObserver(seen => seen.forEach(e => e.isIntersecting && setNow(+e.target.dataset.i)), { rootMargin: '-50% 0px -50% 0px' });
    [...list.current.children].forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);
  return <section className="story t-coal" id="how" aria-labelledby="how-title"><div className="wrap">
    <h2 id="how-title">From a question to a finding</h2>
    <div className="story-grid">
      <div className="story-window" aria-hidden="true">{story.map(([word, , , src], i) => <img key={word} className={i <= now ? 'is-on' : ''} src={`img/${src}.webp`} width="1100" height="733" alt="" loading="lazy" />)}</div>
      <ol ref={list}>{story.map(([word, title, text, src, alt], i) => <li key={word} data-i={i} className={i === now ? 'is-now' : ''}>
        <img className="story-photo" src={`img/${src}.webp`} width="1100" height="733" alt={alt} loading="lazy" />
        <h3><span>{word}.</span> {title}</h3><p>{tidy(text)}</p>
      </li>)}</ol>
    </div>
  </div></section>;
}

const shots = { intro: 'focus', fair: 'scopes', journal: 'books' };
const Paths = () => <section className="paths t-sand" aria-labelledby="paths-title"><div className="wrap">
  <h2 id="paths-title">Three ways in. Which sounds like you?</h2>
  <ul>{tracks.map(t => <li key={t.id}><a href={`programs.html#${t.id}`}>
    <span className="paths-shot"><img src={`img/${shots[t.id]}.webp`} width="1400" height="934" alt="" loading="lazy" /></span>
    <span className="paths-best">{compare[t.id].best}</span>
    <span className="paths-name"><b>{t.name}</b>{t.subtitle}</span>
  </a></li>)}</ul>
  <Numbers />
</div></section>;

export default function Home() {
  return <><Opening /><Needs /><Story /><Paths /><Closing /></>;
}
