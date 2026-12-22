import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { links } from '../content.js';
import { Apply, Numbers } from '../components/Layout.jsx';
import { Arrow, Mark, Note } from '../components/Pen.jsx';

const Hero = () => <section className="hero t-paper"><div className="wrap" data-in>
  <h1>
    <span>You bring <br className="phone" />the <Mark at={.5}>question.</Mark></span>{' '}
    <span>MARS brings <br className="phone" />the mentor.</span>
  </h1>
  <p className="hero-note"><Note at={1}>Even a rough one!</Note><Arrow to="left" at={1.5} /></p>
  <div className="hero-text">
    <p className="lead">Project MARS is a student-led organization that gives high school students free <span className="nowrap">one-on-one</span> research mentorship, online.</p>
    <div className="actions"><Apply /><a className="more" href="#how">See how it works</a></div>
  </div>
  <figure className="hero-photo"><img src="img/mentor.webp" srcSet="img/mentor-s.webp 900w, img/mentor.webp 2000w" sizes="(max-width: 899px) 100vw, 60vw" width="2000" height="1333" alt="Two people work through a problem together at a laptop" fetchPriority="high" /></figure>
</div></section>;

/** The problem and the answer, as one edited sentence. */
const Edit = () => <section className="edit t-legal" aria-labelledby="edit-title"><div className="wrap" data-in>
  <h2 id="edit-title">To do research, you need <Mark as="del" kind="strike" at={.4}>experience,</Mark> <Mark as="del" kind="strike" at={.9}>a lab nearby</Mark> <Mark as="del" kind="strike" at={1.4}>and money.</Mark> <Note as="ins" at={2}>a question.</Note></h2>
  <div className="edit-facts">
    <p>Project MARS works to remove the barriers that keep students out of scientific research.</p>
    <ul><li>No prior research experience required.</li><li>Programs are virtual, so you can join from home.</li><li>One-on-one sessions are free.</li></ul>
  </div>
</div></section>;

const drafts = [
  ['Bring a rough question.', 'Tell MARS what you’re curious about when you apply. It doesn’t need to sound scientific yet.',
    <><p className="draft-big">Why am I so <Mark kind="ring" at={.3}>forgetful</Mark> when I’m <Mark at={1.1}>tired?</Mark></p>
      <Note className="n-a" at={.7}>What kind of memory?</Note><Note className="n-b" at={1.5}>How little sleep?</Note></>],
  ['Sharpen it with a mentor.', <>If you’re accepted, you may have <span className="nowrap">one-on-one</span> sessions or join a small research pod, depending on availability. Together you choose a question you can actually investigate.</>,
    <><p className="draft-big">How does sleep shape memory?</p>
      <p>Method: compare findings from <Mark at={.4}>published</Mark> neuroscience studies.</p><Note className="n-c" at={.9}>Yes. Start with what’s already known.</Note></>],
  ['Weigh the evidence.', 'Read closely, compare results and get feedback as you go. A mentor asks the questions you haven’t thought of yet.',
    <><p>For each study, write down:</p><ol><li>Who took part?</li><li>How was memory measured?</li><li>Do the results <Mark kind="ring" at={.3}>agree?</Mark></li></ol>
      <Note className="n-c" at={.9}>If they don’t, that’s the interesting part. Say why.</Note></>],
  ['Share what you found.', 'Work toward a paper, a virtual presentation or a science fair project.',
    <><p className="draft-big">How Does Sleep Shape Memory?</p><p>A review of the evidence<br />by <Mark at={.4}>you</Mark></p>
      <Note className="n-c" at={.9}>This is ready. Go show people.</Note></>]
];
/** Four drafts of one question. Each new page settles on top of the last. */
function Drafts() {
  const box = useRef(null);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia(box);
    mm.add('(prefers-reduced-motion: no-preference) and (min-width: 900px) and (min-height: 600px)', () => {
      const pages = gsap.utils.toArray('.draft');
      pages.slice(0, -1).forEach((page, i) => gsap.to(page.firstElementChild, { rotation: [-2.4, 1.8, -1.6][i], y: -10, ease: 'none', scrollTrigger: { trigger: pages[i + 1], start: 'top bottom', end: 'top 20%', scrub: true } }));
    });
    return () => mm.revert();
  }, []);
  return <section className="drafts t-graph" id="how" aria-labelledby="how-title"><div className="wrap">
    <h2 id="how-title">How one question becomes real research</h2>
    <div className="drafts-grid" ref={box}>{drafts.flatMap(([title, text, page], i) => [
      <div key={title} className="drafts-step" style={{ '--row': i + 1 }}><div><h3>{title}</h3><p>{text}</p></div></div>,
      <div key={i} className="draft" style={{ '--row': i + 1 }} data-in><div className="draft-page"><p className="draft-label">{['First draft', 'Second draft', 'Reading notes', 'Final paper'][i]}</p>{page}</div></div>
    ])}</div>
    <p className="small drafts-foot">A made-up example to show the process, not a real student’s project.</p>
  </div></section>;
}

const Paths = () => <section className="paths t-eraser" aria-labelledby="paths-title"><div className="wrap">
  <h2 id="paths-title" className="sr">Programs</h2>
  <p>New to this? Start with <a href="programs.html#intro">Introduction to Research.</a></p>
  <p>Want to run an experiment? Get ready for a <a href="programs.html#fair">Science Fair.</a></p>
  <p>Rather write? Try <a href="programs.html#journal">High School Journal Research.</a></p>
  <Numbers />
</div></section>;

const Join = () => <section className="join t-paper" aria-labelledby="join-title"><div className="wrap" data-in>
  <img src="img/writing.webp" width="1300" height="866" alt="A student writes in a notebook at a wooden table" loading="lazy" />
  <div>
    <h2 id="join-title">What do <Mark at={.3}>you</Mark> want to know?</h2>
    <Apply />
    <p className="small">You’ll apply on the official Project MARS website. If you’re under 18, look through the form with a parent or guardian first.</p>
    <p className="join-others">Already have research experience? <a href={links.mentor}>Become a mentor.</a><br />Want MARS at your school? <a href={links.chapter}>Start a chapter.</a></p>
  </div>
</div></section>;

export default function Home() {
  return <><Hero /><Edit /><Drafts /><Paths /><Join /></>;
}
