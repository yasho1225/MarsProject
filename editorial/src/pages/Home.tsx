import { useRef, useState } from 'react';
import { files, links, mentors, programs, steps } from '../content';
import { gsap, turnCommas, useMotion } from '../motion';
import { Apply, Comma, Steps } from '../parts';
import SplitText from '../react-bits/SplitText';
import ScrollReveal from '../react-bits/ScrollReveal';

function Hero() {
  const ref = useRef<HTMLElement>(null);
  useMotion(ref, root => {
    // The wrappers carry the CSS entrance, so scroll moves only the marks inside. The left one is upside down: +16 lifts it.
    const [left, right] = root.querySelectorAll('.mark .comma');
    gsap.to(left, { yPercent: 16, ease: 'none', scrollTrigger: { trigger: root, start: 'top top', end: 'bottom top', scrub: 0.6 } });
    gsap.to(right, { yPercent: 16, ease: 'none', scrollTrigger: { trigger: root, start: 'top top', end: 'bottom top', scrub: 0.6 } });
  }, '(min-width: 860px)');
  return (
    <section className="hero" data-ground="butter" ref={ref}>
      <Steps lines={['Free research mentoring', 'for high school students,', 'one-on-one and online']} narrow={['Free research', 'mentoring for high', 'school students,', 'one-on-one', 'and online']} />
      <div className="between">
        <div className="mark opening"><Comma /></div>
        <div className="between-words">
          <p>Work with a mentor who has done research. Learn the basics, enter a science fair or write for a journal. It’s for grades 9 to 12, and you don’t need experience.</p>
          <div className="actions"><Apply /><a className="link" href="#programs">See the programs</a></div>
        </div>
        <div className="mark ending"><Comma /></div>
      </div>
    </section>
  );
}

function ProgramList() {
  const ref = useRef<HTMLElement>(null);
  useMotion(ref, root => {
    turnCommas([...root.querySelectorAll('.program .comma')]);
    gsap.fromTo(root.querySelector(':scope > .comma'), { rotate: -120 }, { rotate: 0, ease: 'none', scrollTrigger: { trigger: root, start: 'top 60%', end: 'bottom 90%', scrub: 0.6 } });
  });
  return (
    <section className="programs" id="programs" data-ground="white" ref={ref}>
      <Comma />
      <h2>Three programs, depending on where you’re starting</h2>
      <ol>
        {programs.map((p, i) => (
          <li className="program" key={p.id}>
            <h3><a href={`${files.programs}#${p.id}`}>{p.name}</a>{i < 2 && <>&#8288;<Comma /></>}</h3>
            <div className="program-text">
              <p><strong>{p.when}</strong> {p.what}</p>
              <p className="lead">You finish with {p.finish.charAt(0).toLowerCase() + p.finish.slice(1)}.</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

const split = (text: string) => text.split(' ').map((w, i) => (
  <span key={i}>{i > 0 && ' '}<span className="scroll-reveal-word"><span className="scroll-reveal-piece">{w}</span></span></span>
));

function MentorText() {
  const said = mentors.filter(m => m.line);
  const [who, setWho] = useState<string | null>(null);
  const active = said.find(m => m.name === who);
  return (
    <section className="said" data-ground="ox">
      <h2>Your mentor has done this before</h2>
      <div className={`said-text${who ? ' focused' : ''}`}>
        <ScrollReveal enableBlur={false} baseOpacity={0.6} baseRotation={0} stagger={0.06} wordAnimationEnd="bottom 95%">
          {said.map(m => (
            <span key={m.name}>
              <a href={`${files.mentors}#${m.name.toLowerCase()}`} className={who === m.name ? 'on' : ''}
                onPointerEnter={e => { if (e.pointerType === 'mouse') setWho(m.name); }} onPointerLeave={() => setWho(null)}
                onFocus={() => setWho(m.name)} onBlur={() => setWho(null)}>{split(`${m.name} ${m.line}.`)}</a>{' '}
            </span>
          ))}
        </ScrollReveal>
      </div>
      <div className="said-foot">
        <p aria-live="polite">{active ? <><strong>{active.name}</strong>{active.field}</> : <>Most mentors are high school, college or graduate students. You can name one when you apply, and Project MARS matches you with someone who has time.</>}</p>
        <a className="link" href={files.mentors}>Meet all nine mentors</a>
      </div>
    </section>
  );
}

function Joining() {
  const ref = useRef<HTMLElement>(null);
  useMotion(ref, root => turnCommas([...root.querySelectorAll('.verb .comma')]));
  return (
    <section className="joining" data-ground="white" ref={ref}>
      <h2>How you join</h2>
      <ol>
        {steps.map(([verb, text], i) => (
          <li key={verb}>
            <h3 className="verb">{verb}{i < steps.length - 1 && <Comma />}</h3>
            <p>{text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

function About() {
  return (
    <section className="about" data-ground="butter">
      <h2><SplitText text="High school students in Cumming, Georgia started Project MARS, and students still run it" tag="span" splitType="lines" mask textAlign="left"
        from={{ yPercent: 105 }} to={{ yPercent: 0 }} ease="expo.out" duration={0.9} delay={90} threshold={0.05} rootMargin="0px" /></h2>
      <div className="about-main">
        <p>It’s an independent 501(c)(3) nonprofit. The name is short for Medical Association of Research and Science. The aim is to open research to any student, whatever their background.</p>
        <p className="lead">So far it counts more than 150 researchers and 40 recruitment hubs, and has reached 32 states.</p>
      </div>
      <div className="about-parents">
        <h3>If you’re a parent</h3>
        <p>Sessions are online, and one-on-one mentoring is free. Mentors are mostly students themselves, so it’s worth asking how they’re screened before the first session.</p>
        <a className="link" href={`${files.questions}#parents`}>Read answers for parents</a>
      </div>
      <div className="about-help">
        <h3>If you’d like to help</h3>
        <p><a href={links.mentor}>Mentor a student</a>, <a href={links.chapter}>start a chapter</a> or <a href={links.ambassador}>become an ambassador</a>. Mentors give about two hours a month.</p>
        <a className="link" href={files.involved}>See what each role involves</a>
      </div>
    </section>
  );
}

export function Home() {
  return <><Hero /><ProgramList /><MentorText /><Joining /><About /></>;
}
