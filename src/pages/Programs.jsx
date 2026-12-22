import { links, tracks } from '../content.js';
import { gsap, useScene } from '../lib/motion.js';
import { Credit } from '../components/Plate.jsx';

// Deterministic pseudo-random so server and browser draw the same picture.
const rnd = i => { const x = Math.sin(i * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };

/* Many sources narrowing to one question. */
function Funnel() {
  const papers = Array.from({ length: 23 }, (_, i) => 12 + i * 25.8);
  return <svg viewBox="0 0 640 600" role="img" aria-label="Illustration: lines from many published sources narrow into a single research question">
    {papers.map((y, i) => { const w = 40 + rnd(i) * 90; return <g key={i}>
      <path className="d-bar" d={`M0 ${y}H${w}`} />
      <path className="d-line" pathLength="1" d={`M${w + 8} ${y}C300 ${y} 300 300 470 300`} />
    </g>; })}
    <path className="d-strong" pathLength="1" d="M470 300H640" />
    <circle className="d-node" cx="470" cy="300" r="15" />
    <text x="0" y="-14">What is already published</text><text x="590" y="262" textAnchor="end">Your question</text>
  </svg>;
}
/* Two groups treated alike except for one variable. */
function Dishes() {
  const dish = (row, i) => { const cx = 90 + i * 152, cy = 100 + row * 215, n = row ? 9 + Math.floor(rnd(i + 3) * 8) : 3 + Math.floor(rnd(i) * 3);
    return <g key={`${row}${i}`}><circle className="d-dish" cx={cx} cy={cy} r="66" />
      {Array.from({ length: n }, (_, k) => { const a = k * 2.4 + i, r = 9 + 44 * Math.sqrt(k / n); return <circle key={k} className={row ? 'd-dot d-dot-test' : 'd-dot'} cx={(cx + Math.cos(a) * r).toFixed(1)} cy={(cy + Math.sin(a) * r).toFixed(1)} r={(4 + rnd(k + i * 9 + row) * 5).toFixed(1)} />; })}</g>; };
  return <svg viewBox="22 0 596 400" role="img" aria-label="Illustration: a row of four control samples above a row of four test samples with more growth">
    <text x="24" y="16">Control</text><text x="24" y="231">One thing changed</text>
    {[0, 1].map(r => [0, 1, 2, 3].map(i => dish(r, i)))}
  </svg>;
}
/* A manuscript page collecting feedback. */
function Manuscript() {
  const lines = Array.from({ length: 17 }, (_, i) => ({ y: 118 + i * 27, w: [5, 11, 16].includes(i) ? 150 + rnd(i) * 90 : 300 + rnd(i) * 34 }));
  return <svg viewBox="0 0 560 620" role="img" aria-label="Illustration: a manuscript page with lines struck out and margin notes added in review">
    <rect className="d-page" x="0" y="0" width="420" height="620" />
    <path className="d-head" d="M42 52H330M42 78H220" />
    {lines.map((l, i) => <path key={i} className="d-text" d={`M42 ${l.y}H${42 + l.w}`} />)}
    <path className="d-mark" pathLength="1" d="M36 172C120 164 200 180 300 170" /><path className="d-mark" pathLength="1" d="M300 170C370 160 400 150 440 150" /><path className="d-mark" pathLength="1" d="M446 138H552M446 156H524" />
    <path className="d-mark" pathLength="1" d="M34 322C24 350 24 392 34 420" /><path className="d-mark" pathLength="1" d="M120 334C220 326 300 342 380 334L440 344" /><path className="d-mark" pathLength="1" d="M446 332H544M446 350H552M446 368H500" />
    <path className="d-mark" pathLength="1" d="M42 512C80 500 160 500 196 512C208 526 160 538 100 536C50 534 26 524 42 512" /><path className="d-mark" pathLength="1" d="M206 516C300 500 380 506 440 512" /><path className="d-mark" pathLength="1" d="M446 504H536" />
  </svg>;
}

// Only what the client's published copy supports; unknowns are said plainly.
const facts = {
  intro: [['Level', 'For students just getting started'], ['Length', 'Confirm on the official site'], ['You work toward', 'A research question and a method']],
  fair: [['Level', 'No prior research experience required'], ['Length', 'Estimated 6–8 weeks, flexible pacing'], ['You work toward', 'A project to present at a science fair']],
  journal: [['Level', 'No prior research experience required'], ['Length', 'Estimated 6–8 weeks, flexible pacing'], ['You work toward', 'A manuscript to submit for review']]
};

function Sheet({ t, tone, art }) {
  return <>
    <span id={t.id} className="sheet-anchor" />
    <article className={`sheet sheet-${t.id} t-${tone}`} data-bar={tone} aria-labelledby={`${t.id}-name`}>
      <div className="sheet-text">
        <h2 id={`${t.id}-name`}>{t.name}</h2>
        <p className="sheet-title question">{t.title}</p>
        <p className="sheet-desc">{t.desc}</p>
        <dl className="facts">{facts[t.id].map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        <h3>Skills to explore</h3>
        <ul>{t.outcomes.map(o => <li key={o}>{o}</li>)}</ul>
        <a className="btn" href={links.student}>Apply on official site<span className="sr-only">: {t.name}</span></a>
      </div>
      <figure className="sheet-art">{art}<figcaption className="small">Illustrative diagram, not research data.</figcaption></figure>
    </article>
  </>;
}

export default function Programs() {
  const ref = useScene((root, { wide }) => {
    const q = gsap.utils.selector(root);
    // The plant's edge rises past the title like a limb.
    gsap.fromTo(q('.limb img'), { yPercent: 8 }, { yPercent: -6, ease: 'none', scrollTrigger: { trigger: q('.limb'), start: 'top top', end: 'bottom top', scrub: true } });
    gsap.fromTo(q('.programs-title span'), { '--w': 62 }, { '--w': 116, duration: 1.1, stagger: 0.07, ease: 'expo.out' });
    const scrub = (sel, end = 'top 5%') => ({ scrollTrigger: { trigger: q(sel), start: 'top 70%', end, scrub: 0.5 }, defaults: { ease: 'none' } });
    gsap.timeline(scrub('.sheet-intro .sheet-art'))
      .fromTo(q('.sheet-intro .d-line'), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1, stagger: { amount: 0.6, from: 'edges' } })
      .fromTo(q('.d-node'), { scale: 0.4, transformOrigin: 'center' }, { scale: 1, duration: 0.3 }, 1.2)
      .fromTo(q('.d-strong'), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.5 }, 1.5);
    gsap.timeline(scrub('.sheet-fair .sheet-art'))
      .fromTo(q('.d-dot'), { scale: 0, transformOrigin: 'center' }, { scale: 1, duration: 0.3, stagger: { amount: 1.4, from: 'random' } });
    gsap.timeline(scrub('.sheet-journal .sheet-art', wide ? 'top 0%' : 'top 5%'))
      .fromTo(q('.d-mark'), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.4, stagger: 0.3 });
  });
  return <div ref={ref}>
    <section className="programs-hero t-amber" data-bar="amber" aria-labelledby="programs-title">
      <figure className="limb"><div><img src="img/lily.webp" width="922" height="922" alt="Golden honeycomb of plant cells curving like the edge of a planet" fetchPriority="high" /><span className="scrim" /></div><Credit id="lily" /></figure>
      <h1 id="programs-title" className="programs-title"><span>Find your</span> <span>research path.</span></h1>
      <div className="programs-lead">
        <p>Three virtual programs, from getting started to presenting your findings. One-on-one research sessions are free.</p>
        <nav aria-label="Programs on this page">{tracks.map(t => <a key={t.id} href={`#${t.id}`}><strong>{t.name}</strong><span>{t.type}</span></a>)}</nav>
      </div>
    </section>
    <div className="sheets">
      <Sheet t={tracks[0]} tone="sand" art={<Funnel />} />
      <Sheet t={tracks[1]} tone="patina" art={<Dishes />} />
      <Sheet t={tracks[2]} tone="mineral" art={<Manuscript />} />
    </div>
    <section className="programs-end t-oxide" data-bar="oxide" aria-label="Program details">
      <p className="question">Applications and current details are on the official MARS site.</p>
      <div className="end-actions"><a className="btn" href={links.student}>Apply on official site</a><a className="btn btn-line" href="faq.html">Read the FAQs first</a></div>
    </section>
  </div>;
}
