import { Apply } from '../Layout.jsx';
import { Picture } from '../Picture.jsx';
import { Rows, Section, Steps } from '../Section.jsx';
import ScrollReveal from '../react-bits/ScrollReveal.jsx';
import { facts, groups, programs, steps } from '../content.js';

export default function Home() {
  return (
    <>
      <section className="hero">
        <h1>Free research mentors <br />for high school students</h1>
        <div className="hero-text">
          <p className="lead">Bring a question. Project MARS matches you with someone who has done research and will help you do yours, online and <span className="keep">one-on-one</span>.</p>
          <Apply />
          <p>Run by a nonprofit that high school students started. <b><span className="keep">150+ researchers,</span> <span className="keep">32 states reached.</span></b></p>
        </div>
        <Picture name="microscope" className="microscope" alt="A microscope" eager />
      </section>

      <Section title="The basics" tone="paper">
        <Rows rows={facts.map(([k, v]) => [k, k === 'Your mentor' ? <>{v} <a className="keep" href="join.html#parents">Parents: what to ask first</a></> : v])} />
      </Section>

      <Section title="Three programs" intro="Pick the one that matches where you are.">
        <ul className="picks">
          {programs.map(p => (
            <li key={p.id}>
              <Picture name={p.picture} />
              <div><h3><a href={`programs.html#${p.id}`}>{p.name}</a></h3><p>{p.short}</p></div>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="How it works" tone="paper"><Steps steps={steps.map(([a]) => [a])} /></Section>

      <Section title="The mentors" intro="Name one when you apply.">
        <ul className="list">
          {groups.map(g => <li key={g.id}><h3><a href={`mentors.html#${g.id}`}>{g.name}</a></h3><p>{g.people.map(m => m.name).join(', ')}</p></li>)}
        </ul>
      </Section>

      <Section title="What’s your question?" tone="ink">
        <ScrollReveal tag="p" baseRotation={0} enableBlur={false} baseOpacity={.28} stagger={.12} wordAnimationEnd="top 58%" containerClassName="big">A rough one is fine, and so is just an interest. You don’t need any research experience.</ScrollReveal>
        <Apply />
      </Section>
    </>
  );
}
