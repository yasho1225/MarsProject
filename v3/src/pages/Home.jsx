import { useRef } from 'react';
import { links, steps, tracks } from '../content.js';
import { Apply } from '../components/Layout.jsx';
import Planet from '../components/Planet.jsx';
import ScrollReveal from '../components/bits/ScrollReveal.jsx';
import SpotlightCard from '../components/bits/SpotlightCard.jsx';
import { useScenes } from '../motion.js';

const headline = ['Start with a question.', 'Meet your mentor.', 'Follow the evidence.', 'Share what you found.'];
export const phase = { intro: 'crescent', fair: 'half', journal: 'full' };

/** One planet behind the opening and the four steps. Light crosses it as a question becomes a finding. */
function Journey() {
  const api = useRef({ sun: 78, draw() {} }).current;
  const ref = useScenes((gsap, el) => {
    const set = { onUpdate: () => api.draw() };
    api.sun = 128;
    const sunrise = gsap.to(api, { sun: 84, duration: 2.2, delay: .3, ease: 'power2.out', ...set });
    // Starts from wherever the sunrise has got to, so an early scroll never jumps.
    const light = gsap.timeline({ paused: true });
    light.fromTo(api, { sun: 84 }, { sun: 12, ease: 'none', immediateRender: false, ...set });
    gsap.timeline({ scrollTrigger: { trigger: el.querySelector('.steps'), start: 'top 70%', end: 'bottom 85%', scrub: .6, onUpdate: self => { if (self.progress > 0) sunrise.kill(); } } }).fromTo(light, { progress: 0 }, { progress: 1, ease: 'none', immediateRender: false });
    return () => { api.sun = 78; };
  });
  return <div className="journey t-night" ref={ref}>
    <div className="sky-track"><div className="sky"><Planet api={api} /></div></div>
    <section className="hero wrap">
      <div className="hero-text">
        <h1>What do you want to discover?</h1>
        <p className="lead">Project MARS gives high school students free <span className="nowrap">one-on-one</span> research mentorship, online. No prior research experience required.</p>
        <div className="actions"><Apply /><a className="more" href="#how">See how it works</a></div>
      </div>
      <div className="figures"><dl><div><dt>researchers</dt><dd>150+</dd></div><div><dt>states impacted</dt><dd>32</dd></div><div><dt>recruitment hubs</dt><dd>40+</dd></div></dl>
      <p className="small">Figures reported by <a href={links.official}>Project MARS</a>; not independently verified.</p></div>
    </section>
    <section className="how wrap" id="how" aria-labelledby="how-title">
      <h2 id="how-title" className="sr">How it works</h2>
      <ol className="steps">{steps.map((s, i) => <li key={s.title}><div><h3>{headline[i]}</h3><p className="lead"><b>{s.title}</b> {s.desc}</p><p>{s.note}</p></div></li>)}</ol>
    </section>
  </div>;
}

const Mission = () => <section className="mission t-oxblood"><div className="wrap">
  <ScrollReveal baseOpacity={.35} baseRotation={0} enableBlur={false} wordAnimationEnd="center 55%">Project MARS is a student-led initiative working to remove barriers to scientific research, so more high school students can investigate questions, evaluate evidence and communicate findings.</ScrollReveal>
  <p>MARS stands for Medical Association of Research and Science.</p>
</div></section>;

const Cards = () => <section className="programs t-night" aria-labelledby="programs-title"><div className="wrap">
  <h2 id="programs-title">Find your starting point.</h2><p className="lead">Three virtual programs, from getting started to presenting your findings.</p>
  <ul>{tracks.map(t => <li key={t.id}><SpotlightCard spotlightColor="#f54828" intensity={.3} spotlightSize={320} proximity={0} flare={false}>
    <img src={`img/mars-${phase[t.id]}.webp`} width="800" height="800" alt="" loading="lazy" />
    <h3><a href={`programs.html#${t.id}`}>{t.name}</a></h3><p>{t.desc}</p>
  </SpotlightCard></li>)}</ul>
</div></section>;

export const Close = ({ title, href, more, ground = 't-oxblood' }) => <section className={`close ${ground}`}><div className="wrap">
  <h2>{title}</h2>
  <div><div className="actions"><Apply /><a className="more" href={href}>{more}</a></div><p className="small">You’ll apply on the official Project MARS website. If you’re under 18, look through the form with a parent or guardian first.</p></div>
</div></section>;

export default function Home() { return <><Journey /><Mission /><Cards /><Close title="Your question is waiting." href="join.html" more="Mentor or start a chapter" /></>; }
