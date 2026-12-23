import { links, steps, tracks } from '../content.js';
import { Apply, Photo } from '../Layout.jsx';
import { useScenes } from '../motion.js';

/** A student and a mentor on a call. Scrolling brings their two windows up to fill the screen. */
function Hero() {
  const ref = useScenes((gsap, root) => {
    const mm = gsap.matchMedia();
    mm.add('(min-width: 900px)', () => {
      const duo = root.querySelector('.duo'), stage = root.querySelector('.stage');
      const pad = () => parseFloat(getComputedStyle(stage).paddingLeft);
      gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: root, start: 'top top+=72', end: 'bottom bottom', scrub: true, invalidateOnRefresh: true } })
        .fromTo(duo, { x: () => -pad(), y: 0, scale: .5 }, { x: 0, y: 0, scale: 1, duration: .8, ease: 'power1.inOut' })
        .fromTo(root.querySelector('.say'), { opacity: 1, x: 0 }, { opacity: 0, x: -40, duration: .26 }, 0)
        .to({}, { duration: .2 }, .8);
    });
    mm.add('(max-width: 899px)', () => { gsap.fromTo(root.querySelectorAll('.duo img'), { scale: 1.18 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: root, start: 'top top+=72', end: 'bottom top', scrub: true } }); });
    return () => mm.revert();
  });
  // Tabbing back to a link that the picture has covered returns to the top, so it is never focused unseen.
  const uncover = e => { if (e.target.matches(':focus-visible') && scrollY > 80 && document.documentElement.classList.contains('anim')) scrollTo({ top: 0, behavior: 'instant' }); };
  return <section className="hero" ref={ref}><div className="stage">
    <div className="say" onFocus={uncover}>
      <h1>Free research mentorship for high school students.</h1>
      <p>You and a mentor, one-on-one and online. No research experience needed.</p>
      <div className="go"><Apply /><a href="#programs">See the programs</a></div>
    </div>
    <div className="duo">
      <figure><Photo name="student" w={1400} h={1400} sizes="50vw" eager alt="A student working on a laptop" /><figcaption>You, with a question</figcaption></figure>
      <figure><Photo name="mentor" w={1400} h={1400} sizes="50vw" eager alt="A smiling mentor beside a whiteboard" /><figcaption>A mentor to help you study it</figcaption></figure>
    </div>
  </div></section>;
}

function How() {
  const ref = useScenes((gsap, root) => {
    const mm = gsap.matchMedia();
    mm.add('(min-width: 900px)', () => {
      const rows = [...root.querySelectorAll('li')];
      const light = p => { const n = Math.min(rows.length - 1, Math.floor(p * rows.length)); rows.forEach((r, i) => r.classList.toggle('on', i === n)); };
      const st = { trigger: root, start: 'top top+=72', end: 'bottom bottom', onUpdate: s => light(s.progress), onRefresh: s => light(s.progress) };
      gsap.to({}, { scrollTrigger: st });
      return () => rows.forEach(r => r.classList.remove('on'));
    });
    return () => mm.revert();
  });
  return <section className="how wine" id="how" ref={ref} aria-labelledby="how-title"><div className="stage">
    <div className="top"><h2 id="how-title">Your mentor helps you answer four questions.</h2><p>If you’re accepted, you’re matched with an available mentor, one-on-one or in a small group.</p></div>
    <ol>{steps.map(([q, a], i) => <li key={q} className={i ? undefined : 'on'}><h3>{q}</h3><p>{a}</p></li>)}</ol>
  </div></section>;
}

function Programs() {
  const ref = useScenes((gsap, root) => {
    root.querySelectorAll('.shot').forEach((s, i) => {
      gsap.from(s, { clipPath: 'inset(100% 0% 0% 0%)', duration: .9, delay: matchMedia('(min-width: 900px)').matches ? i * .1 : 0, ease: 'power3.out', scrollTrigger: { trigger: s.parentNode, start: 'top 85%', once: true } });
    });
  });
  return <section className="programs" id="programs" ref={ref} aria-labelledby="programs-title">
    <h2 id="programs-title">Three ways to start.</h2>
    <div className="three">{tracks.map(t => <article key={t.id}>
      <div className="shot"><Photo name={t.id} sizes="(min-width: 900px) 34vw, 100vw" /></div>
      <h3><a href={`programs.html#${t.id}`}>{t.name}</a></h3>
      <p>{t.desc}</p>
    </article>)}</div>
  </section>;
}

const About = () => <section className="about grey" aria-labelledby="about-title">
  <h2 id="about-title">Project MARS is led by students who want more high schoolers to do real research.</h2>
  <dl><div><dt>researchers</dt><dd>150+</dd></div><div><dt>states impacted</dt><dd>32</dd></div><div><dt>recruitment hubs</dt><dd>40+</dd></div></dl>
  <p className="note">Figures reported by <a href={links.official}>Project MARS</a>; not independently verified.</p>
</section>;

export default function Home() { return <><Hero /><How /><Programs /><About /></>; }
