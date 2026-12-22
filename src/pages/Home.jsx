import { useEffect } from 'react';
import { links, tracks } from '../content.js';
import { gsap, ScrollTrigger, scrollTo, useScene } from '../lib/motion.js';
import { Credit } from '../components/Plate.jsx';

// Old one-page links keep working now that sections are pages.
const moved = { '#programs': 'programs.html', '#explore': 'explore.html', '#mission': 'mission.html', '#mentors': 'explore.html#fields', '#faq': 'faq.html', '#involved': 'involved.html' };

const Title = ({ as: Tag = 'h1', ...rest }) => <Tag className="hero-title" {...rest}>
  <span className="hero-l1"><span>Real</span> <span>research.</span></span>{' '}
  <span className="hero-l2"><span>Before</span> <span>college.</span></span>
</Tag>;

/* One camera move: a disc that reads as a planet fills the frame, turns out to be an eye, and its dark centre opens onto the next section. */
function Descent() {
  const ref = useScene(root => {
    const q = gsap.utils.selector(root);
    const [lens] = q('.lens'), [img] = q('.lens-img'), [stage] = q('.descent-stage');
    const cam = { t: 0 };
    let a, b;
    const measure = () => {
      const s = getComputedStyle(stage), n = v => parseFloat(s.getPropertyValue(v));
      const w = stage.offsetWidth, h = stage.offsetHeight;
      a = { x: n('--x'), y: n('--y'), r: n('--r') };
      b = { x: w / 2, y: h / 2, r: Math.hypot(w, h) * 0.76 };
    };
    const draw = () => {
      const t = cam.t, r = a.r * (b.r / a.r) ** t; // constant-rate zoom
      const x = a.x + (b.x - a.x) * t, y = a.y + (b.y - a.y) * t;
      lens.style.clipPath = `circle(${r}px at ${x}px ${y}px)`;
      img.style.transform = `translate(${x - a.x}px, ${y - a.y}px) translate(-50%, -50%) scale(${r / a.r})`;
    };
    measure();
    const tl = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: { trigger: root, start: 'top top', end: 'bottom bottom', scrub: 0.6, invalidateOnRefresh: true, onRefreshInit: measure, onRefresh: draw }
    });
    tl.to(cam, { t: 1, duration: 3.6, ease: 'power1.inOut', onUpdate: draw }, 0)
      .to(q('.hero-l1'), { x: () => -innerWidth * 1.1, duration: 2.6, ease: 'power1.in' }, 0)
      .to(q('.hero-l2'), { x: () => innerWidth * 1.1, duration: 2.6, ease: 'power1.in' }, 0)
      .to(q('.hero-side, .descent .credit-hero'), { autoAlpha: 0, duration: 1 }, 0)
      .to(q('.reveal p'), { opacity: 0, duration: 0.5 }, 4.8)
      .to({}, { duration: 4.7 }, 5.3);
    // The sentence plays rather than scrubs, so it can never rest half-revealed.
    gsap.timeline({ scrollTrigger: { trigger: root, start: 'top -52%', toggleActions: 'play none none reverse' } })
      .set(q('.reveal'), { autoAlpha: 1 })
      .fromTo(q('.reveal-line > span'), { yPercent: 125 }, { yPercent: 0, duration: 0.7, stagger: 0.08, ease: 'expo.out' });
    // Arrival: the eye opens. Runs once and never hides the headline.
    gsap.fromTo(img, { filter: 'blur(14px)' }, { filter: 'blur(0px)', duration: 1.4, ease: 'expo.out', clearProps: 'filter' });
    // The dark centre opens and the next section is already inside it, held still until the opening is complete.
    const next = root.nextElementSibling;
    gsap.fromTo(next.querySelectorAll('.verb-word'), { '--w': 62 }, { '--w': 125, ease: 'none', stagger: 0.12, scrollTrigger: { trigger: root, start: 'bottom 170%', end: 'bottom 75%', scrub: 0.4 } });
    ScrollTrigger.create({
      trigger: root, start: 'bottom 200%', end: 'bottom bottom',
      onUpdate: s => open(s.progress), onRefresh: s => open(s.progress)
    });
    function open(p) {
      const h = innerHeight, max = Math.hypot(innerWidth / 2, Math.max(h / 2, next.offsetHeight - h / 2));
      next.style.transform = p < 1 ? `translateY(${(p - 1) * h}px)` : '';
      next.style.clipPath = p < 1 ? `circle(${Math.max(0, (p - 0.03) / 0.97) ** 0.9 * max}px at 50% ${h / 2}px)` : 'none';
    }
    // Keyboard users reach the links inside before scrolling there: open it for them.
    const reach = () => { const y = root.offsetTop + root.offsetHeight - innerHeight; if (scrollY < y - 2) scrollTo(y, { instant: true }); };
    next.addEventListener('focusin', reach);
    return () => { next.removeEventListener('focusin', reach); next.style.transform = next.style.clipPath = ''; };
  });
  return <section className="descent t-verdigris" ref={ref} data-bar="verdigris" aria-labelledby="hero-title">
    <div className="descent-stage">
      <Title id="hero-title" />
      <div className="hero-side">
        <p className="hero-summary">Project MARS offers free one-on-one virtual STEM research mentorship for high school students. Learn how research works, develop a project, and share your findings.</p>
        <p className="hero-actions"><a className="btn" href="programs.html">Explore research programs</a><a className="btn btn-line" href={links.student}>Apply on official site</a></p>
        <p className="small">No prior research experience required.</p>
      </div>
      <figure className="hero-figure">
        <div className="lens">
          <img className="lens-img" src="img/retina.webp" width="1411" height="1411" alt="Orange-red disc crossed by fine branching blood vessels: a photograph of a human retina" fetchPriority="high" />
          <Title as="div" aria-hidden="true" />
        </div>
        <Credit id="retina" lead="Not the planet." className="credit-hero" />
      </figure>
      <div className="reveal"><p>
        <span className="reveal-line"><span>MARS is the Medical</span></span>{' '}
        <span className="reveal-line"><span>Association of Research</span></span>{' '}
        <span className="reveal-line"><span>and Science.</span></span>
      </p></div>
    </div>
  </section>;
}

const verbs = ['Learn', 'Investigate', 'Write'];
const verbImages = ['img/lily.webp', 'img/kidney.webp', 'img/cajal.webp'];
const subtitles = ['Learn the fundamentals of research.', 'Design and present your own project.', 'Write and prepare a research paper.'];
function Verbs() {
  return <section className="verbs t-sand" data-bar="sand" aria-labelledby="verbs-title">
    <div className="verbs-head"><h2 id="verbs-title">Find your research path.</h2><p>Three virtual programs, from getting started to presenting your findings.</p></div>
    <ul>
      {tracks.map((t, i) => <li key={t.id}><a className="verb" href={`programs.html#${t.id}`}>
        <span className="verb-word" aria-hidden="true">{verbs[i]}</span>
        <span className="verb-name"><strong>{t.name}</strong><span>{subtitles[i]}</span></span>
        <img className="verb-img" src={verbImages[i]} alt="" loading="lazy" width="300" height="300" />
      </a></li>)}
    </ul>
    <p className="verbs-end"><a className="btn" href="programs.html">Compare the programs</a><a className="btn btn-line" href={links.student}>Apply on official site</a></p>
  </section>;
}

const figures = [[150, '150+', 'researchers'], [32, '32', 'states impacted'], [40, '40+', 'recruitment hubs']];
function Reach() {
  const ref = useScene(root => {
    root.querySelectorAll('.tally').forEach(row => gsap.fromTo(row.querySelectorAll('i'), { scaleX: 0 }, { scaleX: 1, ease: 'power2.out', stagger: { amount: 1 }, duration: 0.5, scrollTrigger: { trigger: row, start: 'top 85%', end: 'top 40%', scrub: 0.5 } }));
  });
  return <section className="reach t-charcoal" data-bar="charcoal" ref={ref} aria-labelledby="reach-title">
    <h2 id="reach-title">Research access in numbers.</h2>
    <div className="tallies">
      {figures.map(([n, label, what]) => <div className="tally" key={what}>
        <p><strong>{label}</strong> <span>{what}</span></p>
        <div className="tally-marks" aria-hidden="true">{Array.from({ length: n }, (_, i) => <i key={i} />)}</div>
      </div>)}
    </div>
    <p className="small">Each mark stands for one. Figures reported by <a href={links.official}>Project MARS</a>; not independently verified.</p>
  </section>;
}

function Ask() {
  const ref = useScene(root => { gsap.fromTo(root.querySelector('img'), { yPercent: -10, scale: 1.3 }, { yPercent: 2, scale: 1.12, ease: 'none', scrollTrigger: { trigger: root, start: 'top bottom', end: 'bottom top', scrub: true } }); });
  return <section className="ask t-oxide" data-bar="oxide" ref={ref} aria-labelledby="ask-title">
    <figure><div className="ask-map"><img src="img/kidney.webp" width="1024" height="1024" alt="Winding tubes and round knots of vessels packed tightly together, glowing amber and copper on black" loading="lazy" /></div><Credit id="kidney" /></figure>
    <div className="ask-text">
      <h2 id="ask-title" className="question">How does a kidney clean blood?</h2>
      <p>Every project starts with a question like this one. What would yours be?</p>
      <p className="small">An example research question, not a research assignment.</p>
      <div className="end-actions"><a className="btn" href={links.student}>Apply on official site</a><a className="btn btn-line" href="explore.html">Explore research fields</a></div>
    </div>
  </section>;
}

export default function Home() {
  useEffect(() => { const to = moved[location.hash]; if (to) location.replace(to); }, []);
  return <><Descent /><Verbs /><Reach /><Ask /></>;
}
