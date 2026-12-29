import { useState } from 'react';
import { ambassadors, articles, faqGroups, fields, figures, formats, forms, mentors, mentorsIn, org, outputs, partner, privacy, program, programs, role, roles, slug, speakers, team, type FieldId, type ProgramId, type RoleId } from '../../shared/content';
import { Email } from '../../shared/Email';
import { Link, useRouter } from '../../shared/router';
import { Opening } from './parts';
import { photo, type PhotoId } from './photos';

export function Programs() {
  const { loc } = useRouter();
  const id = (programs.some((p) => p.id === loc.sub) ? loc.sub : 'intro') as ProgramId, p = program(id);
  return (
    <>
      <Opening id="dunes" title="Three research programs, taught online" />
      <section className="prog wrap" aria-labelledby="prog-h">
        <nav className="tabs" aria-label="Choose a program">{programs.map((q) => <Link key={q.id} to="programs" sub={q.id} aria-current={q.id === id ? 'true' : undefined}>{q.short}</Link>)}</nav>
        <div className="prog-top" key={id}>
          <h2 id="prog-h">{p.name}</h2>
          <div><p className="lead">{p.intro}</p><p className="prog-len"><b>Length:</b> {p.length}</p><a className="btn is-dark" href={forms.student}>Apply as a student</a></div>
        </div>
        <h3 className="prog-sub">{p.weeks.length ? 'Week by week' : 'What you learn'}</h3>
        {p.weeks.length
          ? <ol className="weeks">{p.weeks.map((w) => <li key={w.label}><p className="weeks-k">{w.label}{w.optional && ' (optional)'}</p><h4>{w.title}</h4><p>{w.text}</p></li>)}</ol>
          : <ul className="weeks is-plain">{p.learn.map((l) => <li key={l}><h4>{l}</h4></li>)}</ul>}
        {p.weeks.length > 0 && <p className="note"><b>You also learn:</b> {p.learn.join(', ').toLowerCase().replace('ai use', 'AI use')}.</p>}
        {p.extra && <p className="note">{p.extra}</p>}
        {id === 'intro' && <p className="note">Dates and length are not published yet. Ask when you apply.</p>}
      </section>
      <section className="dark"><div className="wrap split">
        <h2>Work one‑on‑one, or in a group</h2>
        <div className="pair">{formats.map((f) => <div key={f.id}><h3>{f.name}</h3><p>{f.line}</p><ul>{f.points.map((x) => <li key={x}>{x}</li>)}</ul></div>)}</div>
      </div></section>
      <section className="wrap split pad">
        <h2>What you finish with</h2>
        <dl className="rows">{outputs.map((o) => <div key={o.name}><dt>{o.name}</dt><dd>{o.text}</dd></div>)}</dl>
      </section>
    </>
  );
}

/** On a phone a bio starts at three lines; the rest is one tap away. Everywhere else it is simply open. */
function Bio({ text }: { text: string }) {
  const [all, setAll] = useState(false);
  return <div><p className={all ? '' : 'is-short'}>{text}</p><button type="button" className="more" aria-expanded={all} onClick={() => setAll(!all)}>{all ? 'Read less' : 'Read more'}</button></div>;
}

export function Mentors() {
  const { loc } = useRouter();
  const [field, setField] = useState<FieldId | ''>(fields.some((f) => f.id === loc.sub) ? (loc.sub as FieldId) : '');
  const shown = field ? mentorsIn(field) : mentors;
  return (
    <>
      <section className="plain wrap"><h1 tabIndex={-1}>Meet the nine mentors</h1><p className="lead">They are high school and university students who have done research themselves. Name the one you would like on the form.</p></section>
      <section className="wrap" aria-label="Mentors">
        <div className="tabs is-fields" role="group" aria-label="Show mentors by field"><button type="button" aria-pressed={!field} onClick={() => setField('')}>All fields</button>{fields.map((f) => <button key={f.id} type="button" aria-pressed={field === f.id} onClick={() => setField(f.id)}>{f.name}</button>)}</div>
        <p className="count" role="status">{shown.length} {shown.length === 1 ? 'mentor' : 'mentors'}</p>
        <ul className="bios">{shown.map((m) => <li key={m.name} id={slug(m.name)}><div><h2>{m.name}</h2><p className="bios-t">{m.topic}</p>{m.note && <p className="bios-n">{m.note}</p>}</div><Bio text={m.bio} /></li>)}</ul>
        <p className="note">Mentors are placed by availability. On the form you can say whether you would rather wait for your first choice or start with someone else.</p>
      </section>
      <section className="dark"><div className="wrap split"><h2>Want to be a mentor?</h2><div><p className="lead">It takes two hours a month for each student or pod. You need research experience you can teach from. High school students, university students and professors can all apply.</p><a className="btn" href={forms.mentor}>Apply to mentor</a></div></div></section>
    </>
  );
}

export function About() {
  return (
    <>
      <Opening id="slabs" title="Run by high school students, for high school students" />
      <section className="wrap split pad">
        <h2>Who we are</h2>
        <div className="say"><p>Project MARS is the Medical Association of Research and Science. High school students in Cumming, Georgia, started it so that other students could do research too.</p><p>It is an independent nonprofit. It is not part of a school, a university or a space agency.</p><p>So far it reports {figures.map((f) => `${f.value}${f.value === 32 ? '' : '+'} ${f.label}`).join(', ').replace(/, ([^,]*)$/, ' and $1')}.</p></div>
      </section>
      <section className="wrap split pad is-ruled"><h2>The team</h2><div><dl className="team">{team.map(([n, r]) => <div key={n}><dt>{n}</dt><dd>{r}</dd></div>)}</dl><h3>Ambassadors</h3><dl className="rows is-small">{ambassadors.map((a) => <div key={a.code}><dt>{a.place}</dt><dd>{a.people.join(', ')}</dd></div>)}</dl></div></section>
      <section className="dark"><div className="wrap split"><h2>Also from Project MARS</h2><div className="pair"><div><h3>Guest speakers</h3><p>{speakers}</p></div><div><h3>Partner</h3><p>{partner.name}, {partner.full}. {partner.text}</p></div><div className="is-wide"><h3>Research blog</h3><ul>{articles.map((a) => <li key={a.href}><a href={a.href}>{a.title}</a> <span>{a.topic}</span></li>)}</ul></div></div></div></section>
      <section className="wrap split pad" id="questions"><h2>Common questions</h2><div>{faqGroups.map((g) => <div key={g.name} className="faq"><h3>{g.name}</h3>{g.items.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>)}<p className="note">Something else? Write to <a href={`mailto:${org.email}`}><Email /></a>.</p></div></section>
    </>
  );
}

export function Join() {
  const { loc } = useRouter();
  const r = role((roles.some((x) => x.id === loc.sub) ? loc.sub : 'student') as RoleId), web = r.href.startsWith('http');
  return (
    <>
      <Opening id="ripples" title="Join Project MARS" />
      <section className="wrap prog">
        <nav className="tabs" aria-label="Choose a role">{roles.map((x) => <Link key={x.id} to="join" sub={x.id} aria-current={x.id === r.id ? 'true' : undefined}>{x.name}</Link>)}</nav>
        <div className="prog-top" key={r.id}><h2>{r.line}</h2><div><p className="lead">{r.who}</p><a className="btn is-dark" href={r.href}>{r.action}</a><p className="note">{web ? 'Opens a Google Form run by Project MARS.' : 'Opens your email app.'}</p></div></div>
        <div className="three"><div><h3>What it takes</h3><ul>{r.needs.map((n) => <li key={n}>{n}</li>)}</ul></div><div><h3>{r.asks.length > 1 ? 'What the form asks' : 'The form'}</h3><ul>{r.asks.map((n) => <li key={n}>{n}</li>)}</ul></div><div><h3>What happens next</h3><p>{r.next}</p></div></div>
      </section>
      <section className="dark"><div className="wrap split"><h2>Under 18?</h2><p className="lead">Talk to a parent or guardian before you send personal details, and include them when you arrange sessions with a mentor. <Link to="privacy">How your information is handled</Link></p></div></section>
    </>
  );
}

const licences = [['mona-sans', 'Mona Sans'], ['react', 'React'], ['lenis', 'Lenis']];
export function Privacy() {
  return (
    <>
      <section className="plain wrap"><h1 tabIndex={-1}>Privacy and credits</h1></section>
      <section className="wrap split"><h2>Privacy</h2><dl className="rows is-text">{privacy.map(([h, t]) => <div key={h}><dt>{h}</dt><dd>{t}</dd></div>)}</dl></section>
      <section className="wrap split pad" id="credits"><h2>Pictures</h2><dl className="rows is-text">
        <div><dt>The planet</dt><dd>Drawn in your browser from two public maps by the U.S. Geological Survey: the <a href="https://astrogeology.usgs.gov/search/map/mars_viking_colorized_global_mosaic_232m">Viking color mosaic</a> (NASA/JPL/USGS) and the <a href="https://astrogeology.usgs.gov/search/map/mars_mgs_mola_dem_463m">MOLA elevation map</a> (NASA/JPL/GSFC). The color is warmed and the height of the ground is exaggerated. The sunlight and the haze at the edge are simulated.</dd></div>
        {(Object.keys(photo) as PhotoId[]).map((k) => <div key={k}><dt>{photo[k].what}</dt><dd>{photo[k].credit}, <a href={photo[k].page}>{photo[k].id}</a>. {photo[k].note}</dd></div>)}
        <div><dt>No endorsement</dt><dd>Project MARS has no connection with NASA, JPL, Caltech, the USGS, any university or any space agency, and none of them endorses it. The pictures are here for atmosphere and do not show Project MARS’s own work.</dd></div>
        <div><dt>Type and code</dt><dd>Mona Sans is used under the SIL Open Font License. The site is built with React, GSAP and Lenis. The licence texts ship with it: {licences.map(([f, n], i) => <span key={f}>{i ? ', ' : ''}<a href={`${import.meta.env.BASE_URL}licenses/${f}.txt`}>{n}</a></span>)}.</dd></div>
      </dl></section>
    </>
  );
}
