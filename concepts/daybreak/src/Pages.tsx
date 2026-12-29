import { useEffect, useState } from 'react';
import { ambassadors, articles, faqGroups, fields, figures, formats, forms, mentors, mentorsIn, org, outputs, partner, privacy, programs, roles, slug, speakers, team, type FieldId, type Program, type RoleId } from '../../shared/content';
import { Email } from '../../shared/Email';
import { Link, useRouter } from '../../shared/router';
import { holdStill } from '../../shared/smooth';
import { Back } from './parts';
import { photo, type PhotoId } from './photos';

/** One program as a row of the calendar. Pick a week to read what happens in it. */
function Row({ p }: { p: Program }) {
  const [now, setNow] = useState(0);
  const cells = p.weeks.length ? p.weeks.map((w) => ({ k: w.label, t: w.title, x: w.text, maybe: w.optional, wide: /and/.test(w.label) })) : [];
  return (
    <section className="row wrap" id={p.id} aria-labelledby={`${p.id}-h`}>
      <div className="row-top"><h2 id={`${p.id}-h`}>{p.name}</h2><div><p className="lead">{p.intro}</p><p className="row-len">{p.weeks.length ? p.length : 'For beginners. Dates and length are not published yet, so ask when you apply.'}</p></div></div>
      {cells.length > 0
        ? <><p className="cal-h">Pick a week to see what you do in it.</p><ol className="cal">{cells.map((c, i) => <li key={c.k} className={`${i === now ? 'is-now' : ''} ${c.maybe ? 'is-maybe' : ''} ${c.wide ? 'is-wide' : ''}`}><button type="button" aria-pressed={i === now} onClick={() => setNow(i)}><span>{c.k}{c.maybe && ', optional'}</span><b>{c.t}</b></button><p>{c.x}</p></li>)}</ol></>
        : <ul className="topics">{p.learn.map((l) => <li key={l}>{l}</li>)}</ul>}
      {p.extra && <p className="note">{p.extra}</p>}
    </section>
  );
}

/** Programs is a calendar: all three on one page, week next to week. */
export function Programs() {
  return (
    <>
      <section className="plain wrap prog-head"><h1 tabIndex={-1}>Three research programs, taught online</h1><a className="btn is-dark" href={forms.student}>Apply as a student</a></section>
      {programs.map((p) => <Row key={p.id} p={p} />)}
      <section className="two wrap" aria-labelledby="two-h"><h2 id="two-h">Work alone with a mentor, or in a group</h2>{formats.map((f) => <div key={f.id}><h3>{f.name}</h3><p className="lead">{f.line}</p><ul>{f.points.map((x) => <li key={x}>{x}</li>)}</ul></div>)}</section>
      <section className="ends"><Back id="dunes" /><div className="wrap"><h2>What you finish with</h2><dl>{outputs.map((o) => <div key={o.name}><dt>{o.name}</dt><dd>{o.text}</dd></div>)}</dl><a className="btn" href={forms.student}>Apply as a student</a></div></section>
    </>
  );
}

/** Short names, so that all fields stand on one line. */
const brief: Partial<Record<FieldId, string>> = { neuro: 'Neuroscience', molecular: 'Molecular biology', physics: 'Physics and policy' };

/** Mentors is a directory: nine names on the color of Mars, and the one you pick is open beside them. */
export function Mentors() {
  const { loc } = useRouter();
  const [field, setField] = useState<FieldId | ''>(fields.some((f) => f.id === loc.sub) ? (loc.sub as FieldId) : '');
  const [who, setWho] = useState(mentors.find((m) => slug(m.name) === loc.sub)?.name ?? mentors[0].name);
  useEffect(() => { const m = mentors.find((x) => slug(x.name) === loc.sub); if (m) { setField(''); setWho(m.name); } }, [loc.sub]);
  const shown = field ? mentorsIn(field) : mentors;
  const pick = (f: FieldId | '') => { setField(f); setWho((f ? mentorsIn(f) : mentors)[0].name); };
  return (
    <div className="rust">
      <section className="wrap dir-head"><h1 tabIndex={-1}>Meet the nine mentors</h1><p className="lead">They are high school and university students who have done research themselves. Name the one you would like on the form.</p></section>
      <section className="wrap" aria-label="Mentors">
        <div className="tabs is-fields" role="group" aria-label="Show mentors by field"><button type="button" aria-pressed={!field} onClick={() => pick('')}>All fields</button>{fields.map((f) => <button key={f.id} type="button" aria-pressed={field === f.id} onClick={() => pick(f.id)}>{brief[f.id] ?? f.name}</button>)}</div>
        <p className="count" role="status">{shown.length} {shown.length === 1 ? 'mentor' : 'mentors'}</p>
        <ul className="dir">{shown.map((m) => { const on = m.name === who, id = `bio-${slug(m.name)}`; return (
          <li key={m.name} id={slug(m.name)} className={on ? 'is-on' : ''}><h2><button type="button" aria-expanded={on} aria-controls={id} onClick={(e) => holdStill(e.currentTarget, () => setWho(m.name))}>{m.name}</button></h2>
            <div className="dir-bio" id={id} hidden={!on}><div><p className="dir-who" aria-hidden="true">{m.name}</p><p className="dir-t">{m.topic}</p>{m.note && <p>{m.note}</p>}<p className="dir-x">{m.bio}</p><a className="btn" href={forms.student}>Apply as a student</a><p className="dir-a"><b>Areas:</b> {m.areas}</p></div></div></li>); })}</ul>
        <p className="note">Mentors are placed by availability. On the form you can say whether you would rather wait for your first choice or start with someone else.</p>
      </section>
      <section className="wrap be"><h2>Want to be a mentor?</h2><p className="lead">It takes two hours a month for each student or pod. You need research experience you can teach from. High school students, university students and professors can all apply.</p><a className="btn" href={forms.mentor}>Apply to mentor</a></section>
    </div>
  );
}

/** About opens on one full photograph, then says who, how many and where. */
export function About() {
  return (
    <>
      <section className="scene"><Back id="slabs" eager /><div className="wrap"><h1 tabIndex={-1}>Run by high school students, for high school students</h1><p>Project MARS is the Medical Association of Research and Science, an independent nonprofit. It is not part of a school, a university or a space agency.</p></div></section>
      <section className="wrap counts" aria-label="Figures reported by Project MARS"><p className="lead">High school students in Cumming, Georgia, started it so that other students could do research too. So far it reports:</p><dl>{figures.map((f) => <div key={f.label}><dt>{f.label}</dt><dd>{f.value}{f.value === 32 ? '' : '+'}</dd></div>)}</dl></section>
      <section className="wrap crew"><h2>The team</h2><dl className="team">{team.map(([n, r]) => <div key={n}><dt>{n}</dt><dd>{r}</dd></div>)}</dl><h3>Ambassadors in ten places</h3><dl className="spots">{ambassadors.map((a) => <div key={a.code}><dt>{a.place}</dt><dd>{a.people.join(', ')}</dd></div>)}</dl></section>
      <section className="also"><div className="wrap"><div><h2>Guest speakers</h2><p>{speakers}</p></div><div><h2>Partner</h2><p>{partner.name}, {partner.full}. {partner.text}</p></div><div><h2>Research blog</h2><ul>{articles.map((a) => <li key={a.href}><a href={a.href}>{a.title}</a></li>)}</ul></div></div></section>
      <section className="wrap asks" id="questions"><h2>Common questions</h2><div className="asks-in">{faqGroups.map((g) => <div key={g.name} className="faq"><h3>{g.name}</h3>{g.items.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>)}</div><p className="note">Something else? Write to <a href={`mailto:${org.email}`}><Email /></a>.</p></section>
    </>
  );
}

/** Join is one screen in two halves: the picture stays, the five ways to join open one at a time. */
export function Join() {
  const { loc } = useRouter();
  const from = (roles.some((x) => x.id === loc.sub) ? loc.sub : 'student') as RoleId;
  const [open, setOpen] = useState<RoleId | ''>(from);
  useEffect(() => setOpen(from), [from]);
  return (
    <section className="door">
      <div className="door-pic"><Back id="ripples" eager /><h1 tabIndex={-1}>Join Project MARS</h1></div>
      <div className="door-main">
        <p className="lead">There are five ways to join. Open one to see who it is for and what the form asks.</p>
        <ul>{roles.map((r) => { const on = open === r.id, web = r.href.startsWith('http'); return (
          <li key={r.id} id={r.id} className={on ? 'is-on' : ''}><h2><button type="button" aria-expanded={on} aria-controls={`${r.id}-p`} onClick={(e) => holdStill(e.currentTarget, () => setOpen(on ? '' : r.id))}>{r.name}</button></h2>
            <div id={`${r.id}-p`} hidden={!on}><p className="door-line">{r.line}</p><p>{r.who}</p><a className="btn" href={r.href}>{r.action}</a><p className="door-s">{web ? 'Opens a Google Form run by Project MARS.' : 'Opens your email app.'}</p>
              <div className="door-cols"><div><h3>What it takes</h3><ul>{r.needs.map((n) => <li key={n}>{n}</li>)}</ul></div><div><h3>{r.asks.length > 1 ? 'What the form asks' : 'The form'}</h3><ul>{r.asks.map((n) => <li key={n}>{n}</li>)}</ul></div></div>
              <h3>What happens next</h3><p>{r.next}</p></div></li>); })}</ul>
        <div className="door-u"><h2>Under 18?</h2><p>Talk to a parent or guardian before you send personal details, and include them when you arrange sessions with a mentor. <Link to="privacy">How your information is handled</Link></p></div>
      </div>
    </section>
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
