import { Apply } from '../Layout.jsx';
import { Microscope, Picture } from '../Picture.jsx';
import SplitText from '../react-bits/SplitText.jsx';
import { facts, programs } from '../content.js';

export const Title = ({ text }) => <SplitText tag="h2" text={text} splitType="words" mask delay={30} duration={.5} rootMargin="60px" textAlign="left" className="title" />;

export default function Home() {
  return (
    <>
      <section className="hero">
        <h1>Free research mentors <br />for high school students</h1>
        <div className="hero-text">
          <p className="lead">Bring a question. Project MARS matches you with someone who has done research and will help you do yours, online and <span className="keep">one-on-one</span>.</p>
          <Apply />
          <p>Run by a nonprofit that high school students started. <b>150+ researchers, 32 states reached.</b></p>
        </div>
        <Microscope />
      </section>

      <section className="choose" aria-label="Programs">
        <Title text="Three ways to start" />
        <ul>
          {programs.map(p => (
            <li key={p.id}>
              <Picture name={p.picture} />
              <h3><a href={`programs.html#${p.id}`}>{p.name}</a></h3>
              <p>{p.short}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="facts" aria-labelledby="facts-title">
        <h2 id="facts-title">Before you apply</h2>
        <dl>{facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}{k === 'Your mentor' && <> <a className="keep" href="join.html#parents">Parents: what to ask first</a></>}</dd></div>)}</dl>
      </section>

      <section className="meet" aria-label="Mentors">
        <Picture name="glassware" />
        <div>
          <Title text="Pick a mentor who studies what you like" />
          <p className="lead">Neuroscience, oncology, quantum physics, health disparities, environmental chemistry. Read about nine mentors and name one when you apply.</p>
          <p className="lead"><a href="mentors.html">Meet the mentors</a></p>
        </div>
      </section>

      <section className="close" aria-label="Apply">
        <Title text="What’s your question?" />
        <div>
          <p className="lead">A rough one is fine, and so is just an interest. You don’t need any research experience.</p>
          <Apply />
        </div>
      </section>
    </>
  );
}
