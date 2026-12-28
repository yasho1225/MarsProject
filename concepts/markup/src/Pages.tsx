import { ambassadors, articles, faqGroups, org, partner, privacy, role, roles, team, type RoleId } from '../../shared/content';
import { Email } from '../../shared/Email';
import { Link, useRouter } from '../../shared/router';
import { Cut, Hand, Mark, useInk } from './Pen';

export function Join() {
  const { loc } = useRouter();
  const r = role((roles.some((x) => x.id === loc.sub) ? loc.sub : 'student') as RoleId);
  return (
    <section className="join wrap">
      <h1 tabIndex={-1}>I want to</h1>
      <nav className="join-verbs" aria-label="Ways to take part">{roles.map((x) => <Link key={x.id} to="join" sub={x.id} aria-current={x.id === r.id ? 'true' : undefined}>{x.verb.toLowerCase()}<Mark kind="loop" /></Link>)}</nav>
      <div className="join-body" key={r.id}>
        <div className="join-about"><h2>{r.name}</h2><p className="join-line">{r.line}</p><h3>Who it is for</h3><p>{r.who}</p><h3>What it takes</h3><ul>{r.needs.map((n) => <li key={n}>{n}</li>)}</ul></div>
        <div className="form-sheet"><h3>{r.id === 'council' ? 'How to apply' : 'What the form asks'}</h3><ul>{r.asks.map((a) => <li key={a}>{a}</li>)}</ul><p className="form-next"><Hand>{r.id === 'council' ? 'Write to us first.' : 'Have these ready.'}</Hand></p><a className="btn" href={r.href}>{r.action}</a><p className="fine">{r.next}{r.href.includes('google') && ' The form opens on Google Forms. If you are under 18, look at it with a parent or guardian first.'}</p></div>
      </div>
    </section>
  );
}

export function About() {
  const [el, ink] = useInk<HTMLHeadingElement>(undefined, 0);
  return (
    <>
      <section className="about wrap">
        <h1 tabIndex={-1} ref={el} className={ink}><span className="vh">Project MARS is run by high school students.</span><span aria-hidden="true">Project MARS is run by <Cut>professors.</Cut> <Hand>high school students</Hand></span></h1>
        <div className="about-text"><p>The Medical Association of Research and Science began with a group of high school students in Cumming, Georgia, who wanted other students to be able to do research too. It is an independent nonprofit, and it is not part of any school or university.</p><p>Everything happens online, so a student can take part from anywhere.</p></div>
        <div className="about-aims"><h2>What we work toward</h2><ul><li>Expand access to STEM research opportunities</li><li>Connect students with mentorship and guidance</li><li>Build a collaborative scientific community</li></ul></div>
      </section>
      <section className="people"><div className="wrap people-in">
        <h2>The people</h2>
        <dl className="team">{team.map(([n, j]) => <div key={n}><dt>{n}</dt><dd>{j}</dd></div>)}</dl>
        <div className="amb"><h3>Ambassadors</h3><dl>{ambassadors.map((a) => <div key={a.code}><dt>{a.place}</dt><dd>{a.people.join(', ')}</dd></div>)}</dl></div>
        <p className="people-more">Partner: {partner.name}, {partner.full}. {partner.text}</p>
      </div></section>
      <section className="faq wrap" id="questions">
        <h2>Questions people ask</h2>
        {faqGroups.map((g) => <div key={g.name} className="faq-g"><h3>{g.name}</h3><div>{g.items.map(([q, a]) => <details key={q}><summary>{q}<Mark kind="caret" /></summary><p>{a}</p></details>)}</div></div>)}
      </section>
      <section className="write wrap">
        <h2>Something else? Write to us.</h2>
        <p><a className="write-mail" href={`mailto:${org.email}`}><Email /></a></p>
        <div className="write-blog"><h3>From the research blog</h3><ul>{articles.map((a) => <li key={a.href}><a href={a.href}>{a.title}</a><span>{a.topic}</span></li>)}</ul></div>
      </section>
    </>
  );
}

const licences = [['stix-two-text', 'STIX Two Text'], ['libre-franklin', 'Libre Franklin'], ['nothing-you-could-do', 'Nothing You Could Do'], ['react', 'React'], ['lenis', 'Lenis']];
export function Privacy() {
  return (
    <section className="priv wrap">
      <h1 tabIndex={-1}>Privacy and credits</h1>
      <div className="priv-in"><h2>Privacy</h2><div>{privacy.map(([h, t]) => <div key={h}><h3>{h}</h3><p>{t}</p></div>)}</div></div>
      <div className="priv-in"><h2>Figures</h2><div>
        <h3>What they are</h3><p>The nine figures are simplified models computed in your browser. They illustrate a mentor’s published research area. They are not a mentor’s own data, and none of them is medical advice.</p>
        <h3>What they are based on</h3><p>Nerve cell: A. L. Hodgkin and A. F. Huxley, The Journal of Physiology, 1952. Maternal deaths: <a className="in" href="https://www.cdc.gov/nchs/data/hestat/hestat113.htm">National Center for Health Statistics, Maternal Mortality Rates in the United States, 2024</a>. The rates are for people who are not Hispanic, except the Hispanic rate. The other figures use general textbook principles, with sizes and speeds chosen for clarity.</p>
        <h3>Example questions</h3><p>The questions on the home page were written for this site. They are not student projects.</p></div></div>
      <div className="priv-in"><h2>Type and code</h2><div><p>STIX Two Text, a typeface made for scientific publishing, Libre Franklin and Nothing You Could Do are used under the SIL Open Font License. The site is built with React, GSAP and Lenis. The licence texts ship with it: {licences.map(([f, n], i) => <span key={f}>{i ? ', ' : ''}<a className="in" href={`${import.meta.env.BASE_URL}licenses/${f}.txt`}>{n}</a></span>)}.</p>
        <h3>Design preview</h3><p>This is not the official website. The current one is at <a className="in" href={org.official}>projectmars.squarespace.com</a>. Facts and figures are the organization’s own and should be confirmed before launch. <Link className="in" to="about">About Project MARS</Link></p></div></div>
    </section>
  );
}
