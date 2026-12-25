import { Fragment, useEffect, useState, type ReactNode } from 'react';
import SplitText from './reactbits/SplitText';
import type { PageId } from './palettes';
import { email, faqs, fields, links, mentors, nav, pages, programs, roles, posts, steps, team, type Field } from './content';

const Go = ({ to, hash = '', children, className }: { to: PageId; hash?: string; children: ReactNode; className?: string }) =>
  <a href={pages[to].file + hash} data-go={to} className={className}>{children}</a>;
const Out = ({ href, children, className }: { href: string; children: ReactNode; className?: string }) =>
  <a href={href} target="_blank" rel="noopener noreferrer" className={className}>{children}</a>;
const Mail = () => <a href={`mailto:${email}`} className="mail">{email.split(/(?<=[.@])(?=research|gmail)/).map((part, i) => <Fragment key={part}>{i > 0 && <wbr />}{part}</Fragment>)}</a>;
const Heading = ({ text }: { text: string }) =>
  <SplitText tag="h2" text={text} splitType="lines" mask from={{ yPercent: 105 }} to={{ yPercent: 0 }} duration={0.9} delay={90} ease="expo.out" textAlign="left" rootMargin="-60px" />;

function Label({ page }: { page: PageId }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="label" data-open={open || undefined} onKeyDown={e => { if (e.key === 'Escape') setOpen(false); }}>
      <Go to="home" className="mark">Project MARS</Go>
      <button type="button" className="toggle" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
      <nav id="nav" aria-label="Main" onClick={() => setOpen(false)}>
        {nav.map(([id, name]) => <a key={id} href={pages[id].file} data-go={id} aria-current={id === page ? 'page' : undefined}>{name}</a>)}
      </nav>
      <Out href={links.student} className="button apply">Apply</Out>
    </header>
  );
}

const Foot = () => (
  <footer className="foot">
    <div><p>Project MARS is the Medical Association of Research and Science, an independent <span className="nb">501(c)(3)</span> nonprofit.</p></div>
    <ul>
      <li><Mail /></li>
      <li><Out href={links.instagram}>Instagram</Out></li>
      <li><Out href={links.blog}>Research blog</Out></li>
      <li><Go to="notes">Privacy and credits</Go></li>
    </ul>
  </footer>
);

function Home() {
  return (
    <>
      <section className="hero" data-shot="hero">
        <h1>Free research mentoring for high school students</h1>
        <p className="lead">Meet online, one-on-one, with a mentor who has done research. Learn the basics, enter a science fair or write a paper.</p>
        <p className="acts"><Out href={links.student} className="button">Apply as a student</Out><Go to="programs">See the programs</Go></p>
        <p className="small">For grades 9 to 12. No experience needed.</p>
        <p className="credit small">A real lily of the valley stem under a microscope. <span className="by-mouse">Move across it</span><span className="by-touch">Touch it</span> to stain the cells.</p>
      </section>

      <section className="steps" data-shot="steps" id="how">
        <div className="hold">
          <Heading text="How it works" />
          <ol>{steps.map(([name, body]) => <li key={name}><h3>{name}</h3><p>{body}</p></li>)}</ol>
        </div>
      </section>

      <section className="three" aria-labelledby="three">
                <div className="strip" aria-hidden="true" />
        {programs.map((p, i) => (
          <article key={p.id} data-shot={['outline', 'rings', 'full'][i]}>
            <div>
              {!i && <h2 id="three">Three programs</h2>}
              <h3>{p.name}</h3>
              <p className="when">{p.when}.</p>
              <p>{p.what}</p>
              <dl><div><dt>You finish with</dt><dd>{p.finish}.</dd></div>{p.time && <div><dt>Time</dt><dd>{p.time}</dd></div>}</dl>
              <p><Go to="programs" hash={p.weeks ? `#weeks-${p.id}` : `#${p.id}`}>{p.weeks ? 'See it week by week' : 'What you’ll learn'}</Go></p>
            </div>
          </article>
        ))}
      </section>

      <section className="names">
        <div className="intro"><Heading text="Nine mentors to learn from" /><p>Each has done research in the field they mentor. Name the one you’d like when you apply.</p></div>
        <ul>{mentors.map(m => <li key={m.name}><Go to="mentors" hash={`#${m.name.toLowerCase()}`}><b>{m.name}</b><span>{m.short}</span></Go></li>)}</ul>
        <p><Go to="mentors">Read about each mentor</Go></p>
      </section>

      <section className="who">
        <div>
          <Heading text="Started by high school students, and still run by them" />
          <p className="lead">Project MARS began in Cumming, Georgia. It has grown to more than 150 researchers and 40 recruitment hubs, and has reached 32 states.</p>
          <p><Go to="about">About Project MARS</Go></p>
        </div>
        <div className="doors">
          <h3>If you’re a parent</h3>
          <p>Sessions are online and one-on-one mentoring is free. Most mentors are students themselves, so it’s worth asking how they’re screened.</p>
          <p><Go to="questions" hash="#parents">Answers for parents</Go></p>
          <h3>If you’d like to help</h3>
          <p>Mentors give about two hours a month for each student. You can also start a chapter or be an ambassador.</p>
          <p><Go to="volunteer">Ways to volunteer</Go></p>
        </div>
      </section>

      <section className="close" data-shot="close">
        <Heading text="What the application asks" />
        <ul><li>Your grade</li><li>What you’re curious about</li><li>When you’re free</li><li>A mentor you’d like, if you have one in mind</li><li>One-on-one or a small group</li></ul>
        <p className="acts"><Out href={links.student} className="button">Apply as a student</Out><Go to="questions">Read the questions</Go></p>
      </section>
    </>
  );
}

const Top = ({ page, title, children }: { page: PageId; title: string; children: ReactNode }) => (
  <section className="top" data-shot={page}><h1>{title}</h1><div className="lead">{children}</div></section>
);

const planned = programs.filter(p => p.weeks);
function Weeks() {
  const [plan, setPlan] = useState('fair');
  useEffect(() => {
    const read = () => { const id = location.hash.replace('#weeks-', ''); if (planned.some(p => p.id === id)) setPlan(id); };
    read();
    addEventListener('place', read);
    return () => removeEventListener('place', read);
  }, []);
  return (
    <section className="weeks" data-shot="weeks" aria-labelledby="weeks">
      {planned.map(p => <span key={p.id} id={`weeks-${p.id}`} />)}
      <div className="hold">
        <div className="bar">
          <h2 id="weeks">Week by week</h2>
          <div className="filter" role="group" aria-label="Choose a program">
            {planned.map(p => <button key={p.id} type="button" aria-pressed={plan === p.id} onClick={() => setPlan(p.id)}>{p.name}</button>)}
          </div>
        </div>
        {planned.map(p => (
          <ol key={p.id} hidden={plan !== p.id} aria-label={p.name}>{p.weeks!.map(([t, b], i) => <li key={t}><span>Week {i + 1}</span><h3>{t}</h3><p>{b}</p></li>)}</ol>
        ))}
      </div>
    </section>
  );
}

const Programs = () => (
  <>
    <Top page="programs" title="Three programs, one mentor beside you"><p>All of them are online. You also hear from guest speakers in science and medicine each month.</p></Top>
    <div className="body">
      {programs.map(p => (
        <section key={p.id} id={p.id} className="program">
          <div className="main">
            <h2>{p.name}</h2>
            <p className="when">{p.when}.</p>
            <p>{p.what}</p>
          </div>
          <dl><div><dt>You finish with</dt><dd>{p.finish}.</dd></div>{p.time && <div><dt>Time</dt><dd>{p.time}</dd></div>}<div><dt>You learn</dt><dd>{p.learn}</dd></div></dl>
        </section>
      ))}
    </div>
    <Weeks />
    <section className="last"><h2>Not sure which one?</h2><p>Start with Introduction to Research, or say so on the form.</p><p className="acts"><Out href={links.student} className="button">Apply as a student</Out></p></section>
  </>
);

function Mentors() {
  const [field, setField] = useState<Field | null>(null);
  const pick = (f: Field | null) => { setField(f); dispatchEvent(new CustomEvent('relist')); };
  const shown = mentors.filter(m => !field || m.tags.includes(field));
  return (
    <>
      <Top page="mentors" title="Mentors who have done the work"><p>Mentors only take as many students as they have time for. Name your first choice on the form.</p></Top>
      <div className="body listed" data-shot="list" id="list">
        <div className="filter" role="group" aria-label="Show mentors by subject">
          <button type="button" aria-pressed={!field} onClick={() => pick(null)}>Everyone</button>
          {fields.map(([id, name]) => <button key={id} type="button" aria-pressed={field === id} onClick={() => pick(id)}>{name}</button>)}
        </div>
        <p className="sr" role="status">{shown.length} mentors shown</p>
        <ul className="people">{shown.map(m => <li key={m.name} id={m.name.toLowerCase()}><h2>{m.name}</h2><div><h3>{m.field}</h3><p>{m.body}</p></div></li>)}</ul>
      </div>
        <section className="last"><h2>Done research yourself?</h2><p>Mentoring takes about two hours a month for each student.</p><p className="acts"><Out href={links.mentor} className="button">Apply to mentor</Out><Out href={links.student}>Apply as a student</Out></p></section>
    </>
  );
}

const About = () => (
  <>
    <Top page="about" title="Research shouldn’t have to wait for college"><p>Project MARS exists so that any student, whatever their background, can do science with someone to guide them.</p></Top>
    <section className="reach" data-shot="reach" aria-label="Reach so far">
      <div className="hold">
        <p><b>150+</b> researchers</p><p><b>32</b> states</p><p><b>40+</b> recruitment hubs</p>
        <p className="key">One stained cell for each.</p>
      </div>
    </section>
    <div className="body">
      <section className="program plain">
        <h2>How it started</h2>
        <div><p>A group of high school students in Cumming, Georgia, loved asking scientific questions and wanted other students to have the chance too. They set up the Medical Association of Research and Science, or Project MARS.</p><p>It’s an independent <span className="nb">501(c)(3)</span> nonprofit, not part of a school or university. It also campaigns to raise awareness of cuts to federal research funding.</p></div>
      </section>
      <section className="program plain"><h2>Who runs it</h2><ul className="team">{team.map(([n, r]) => <li key={n}><b>{n.replace(' ', '\u00a0')}</b><span>{r}</span></li>)}</ul></section>
      <section className="program plain"><h2>On the research blog</h2><ul className="posts">{posts.map(([t, href]) => <li key={t}><Out href={href}>{t}</Out></li>)}<li><Out href={links.blog} className="button">Open the blog</Out></li></ul></section>
    </div>
  </>
);

const Volunteer = () => (
  <>
    <Top page="volunteer" title="Help another student start"><p>There are three ways to volunteer. Each has a short application.</p></Top>
    <div className="roles">
      {roles.map(r => (
        <section key={r.id} id={r.id}>
          <h2>{r.name}</h2>
          <div><p className="when">{r.who}</p><p>{r.body}</p><p className="acts"><Out href={r.href} className="button">{r.cta}</Out></p></div>
        </section>
      ))}
    </div>
    <section className="last"><h2>Want to ask first?</h2><p>Email <Mail /></p></section>
  </>
);

const Questions = () => (
  <>
    <Top page="questions" title="Questions, answered"><p>If yours isn’t here, email <Mail /></p></Top>
    <div className="body">
      {faqs.map(g => (
        <section key={g.title} id={g.title.toLowerCase().split(' ')[0]} className="asks">
          <h2>{g.title}</h2>
          <div>{g.items.map(f => (
            <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p>{f.list && <ul>{f.list.map(l => <li key={l}>{l}</li>)}</ul>}{f.link && <p><Out href={f.link[1]}>{f.link[0]}</Out></p>}</details>
          ))}</div>
        </section>
      ))}
      <section className="next" data-shot="end"><h2>Ready to start?</h2><p>The form asks for your grade, your interests and when you’re free.</p><p className="acts"><Out href={links.student} className="button">Apply as a student</Out><Go to="programs">Compare the programs</Go></p></section>
    </div>
  </>
);

const Notes = () => (
  <>
    <Top page="notes" title="Privacy and credits"><p>This site sets no cookies and collects nothing about you.</p></Top>
    <div className="body prose">
      <h2>Privacy</h2><p>There’s no tracking and no form on this site. The application forms are Google Forms, so what you write there goes to Google and Project MARS.</p>
      <h2>Accessibility</h2><p>You can use every page with a keyboard. If your device asks for reduced motion, the pictures stay still. If something doesn’t work for you, email <Mail /></p>
      <h2>The microscope image</h2><p>It’s one quarter of a lily of the valley stem, cut across and imaged with a confocal fluorescence microscope by Genevieve Buckley at Monash Micro Imaging in 2018. It’s shared under CC0 in the <Out href={links.data}>scikit-image data collection</Out>. The cells, their shapes and their walls are real. The colors are ours, some loose cells past the edge were left out, and it isn’t a Project MARS result. As the stem turns, part of it may briefly appear mirrored.</p>
      <h2>Type and software</h2><p>The typeface is Ysabeau by Christian Thalmann (SIL Open Font License). The site is built with React, GSAP, Lenis and the SplitText component from React Bits. <a href="licenses/licenses.txt">Read the licenses</a></p>
    </div>
  </>
);

const views: Record<PageId, () => ReactNode> = { home: Home, programs: Programs, mentors: Mentors, about: About, volunteer: Volunteer, questions: Questions, notes: Notes };
export function App({ page }: { page: PageId }) {
  const View = views[page];
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <canvas id="stage" aria-hidden="true" />
      <Label page={page} />
      <main id="main" tabIndex={-1} key={page}><View /><Foot /></main>
    </>
  );
}
