import type { ReactNode } from 'react';
import { links, programs, steps } from './content';
import letters from './letters.json';
import { usePoster } from './poster';

function Line({ n, id, ink, children }: { n: number; id: string; ink: string; children: ReactNode }) {
  const { text, box, path } = letters[n];
  return (
    <section className={`band ${ink}`} id={id}>
      <h2><a href={`#${id}`}><span className="sr">{text}</span><svg viewBox={box} preserveAspectRatio="none" aria-hidden="true"><path d={path} /></svg></a></h2>
      <div className="more">{children}</div>
    </section>
  );
}

export default function App() {
  const ref = usePoster();
  return (
    <>
      <div className="ruler" aria-hidden="true" />
      <main ref={ref} className="track">
        <h1 className="sr">At Project MARS, high school students get a free mentor to do real research, online and one-on-one.</h1>
        <div className="stage">
          <div className="bar"><p>At Project MARS,</p><a href={links.apply}>Apply</a></div>

          <Line n={0} id="who" ink="pink">
            <div className="two">
              <p className="say">Any high school, anywhere. You don’t need experience, just something you’re curious about.</p>
              <p>High school students in Cumming, Georgia started Project MARS as a nonprofit. They say more than 150 researchers in 32 states have taken part.</p>
            </div>
          </Line>

          <Line n={1} id="mentor" ink="green">
            <div className="cost">
              <p className="zero">$0</p>
              <p className="say">That’s what your <span className="nb">one-on-one</span> sessions cost.</p>
              <p>Your mentor is a student who’s done research before. Ask for someone by name, or get matched with whoever’s free. Science fairs and journals may charge their own fees.</p>
            </div>
          </Line>

          <Line n={2} id="research" ink="black">
            <dl className="three">{programs.map(([name, text]) => <div key={name}><dt>{name}</dt><dd>{text}</dd></div>)}</dl>
          </Line>

          <Line n={3} id="online" ink="pink">
            <ol className="four">{steps.map(([name, text]) => <li key={name}><b>{name}</b><span>{text}</span></li>)}</ol>
          </Line>

          <Line n={4} id="join" ink="green">
            <ul className="doors">
              <li><a href={links.apply}>Apply as a student</a></li>
              <li><a href={links.mentor}>Become a mentor</a></li>
              <li><a href={links.chapter}>Start a chapter</a></li>
              <li><a href={links.email}>Ask a question</a></li>
            </ul>
          </Line>
        </div>
      </main>
      <footer>
        <p>Project MARS is the Medical Association of Research and Science. Planning a study with people, animals or hazardous materials? Get approval and adult supervision first. Here are the <a href={links.rules}>science fair rules</a>.</p>
        <p>An independent design concept by BotWeb, not the <a href={links.official}>official Project MARS website</a>. No cookies or tracking. Details may change, and we haven’t checked their numbers ourselves.</p>
      </footer>
    </>
  );
}
