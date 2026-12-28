import { useEffect, useState } from 'react';
import { ambassadors, articles, faqGroups, fields, figures, forms, formats, mentors, mentorsIn, org, outputs, partner, privacy, program, programs, roles, speakers, team, type FieldId, type ProgramId, type RoleId } from '../../shared/content';
import { Email } from '../../shared/Email';
import { Link, useRouter } from '../../shared/router';
import { Layer, Shot } from './parts';
import { photo, type PhotoId } from './photos';

const out = (href: string) => (href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {});

export function Programs() {
  const { loc } = useRouter();
  const id = (programs.some((p) => p.id === loc.sub) ? loc.sub : 'fair') as ProgramId, p = program(id);
  const [open, setOpen] = useState(0);
  useEffect(() => setOpen(0), [id]);
  const rows = p.weeks.length ? p.weeks.map((w) => ({ k: w.label + (w.optional ? ', optional' : ''), t: w.title, x: w.text })) : [];
  return (
    <>
      <section className="strata" aria-labelledby="prog-h">
        <div className="strata-photo"><Shot id="layers" eager sizes="(max-width: 1000px) 100vw, 42vw" caption="Rock layers at Murray Buttes, laid down one after another." /></div>
        <div className="strata-main">
        <h1 tabIndex={-1}>From a question to a paper in six to eight weeks</h1>
        <p className="lead strata-lead">That is the plan for Science Fair and Journal Research. If research is new to you, start with the introduction. Mentors teach all three online.</p>
          <nav className="pick" aria-label="Choose a program">{programs.map((q) => <Link key={q.id} to="programs" sub={q.id} aria-current={q.id === id ? 'true' : undefined}>{q.short}</Link>)}</nav>
          <h2 id="prog-h">{p.name}</h2>
          <p className="lead">{p.intro}</p>
          <dl className="facts"><div><dt>For you if</dt><dd>{p.forWhom}</dd></div><div><dt>Length</dt><dd>{p.length}</dd></div></dl>
          {rows.length > 0
            ? <ol className="layers">{rows.map((r, i) => <Layer key={id + r.k} open={open === i} onToggle={() => setOpen(open === i ? -1 : i)} head={<><span className="layer-k">{r.k}</span><span className="layer-t">{r.t}</span></>}><p>{r.x}</p></Layer>)}</ol>
            : <ul className="plain">{p.learn.map((l) => <li key={l}>{l}</li>)}</ul>}
          {p.extra && <p className="aside">{p.extra}</p>}
          {id === 'intro' && <p className="aside">The introduction has no published week-by-week schedule yet. Ask about length and dates when you apply.</p>}
          {rows.length > 0 && <><h3 className="sub">You also learn</h3><p className="run">{p.learn.join(', ')}.</p></>}
          <p><a className="btn" href={forms.student} {...out(forms.student)}>Apply for a place</a></p>
        </div>
      </section>
      <section className="ways">
        <div className="wrap ways-in">
          <h2>Two ways to work</h2>
          {formats.map((f) => <div key={f.id}><h3>{f.name}</h3><p className="lead">{f.line}</p><ul>{f.points.map((x) => <li key={x}>{x}</li>)}</ul></div>)}
        </div>
      </section>
      <section className="wrap finish">
        <h2>What you finish with</h2>
        <ol>{outputs.map((o) => <li key={o.name}><h3>{o.name}</h3><p>{o.text}</p></li>)}</ol>
      </section>
    </>
  );
}

export function Mentors() {
  const { loc, go } = useRouter();
  const [field, setField] = useState<FieldId | ''>(''), [open, setOpen] = useState('');
  useEffect(() => { if (fields.some((f) => f.id === loc.sub)) setField(loc.sub as FieldId); }, [loc.sub]);
  const shown = field ? mentorsIn(field) : mentors;
  return (
    <>
      <section className="intro wrap">
        <h1 tabIndex={-1}>Nine mentors with research of their own</h1>
        <p className="lead">High school and university students who have done projects themselves. Pick a field to see who works in it, then name the mentor you would like on the form.</p>
      </section>
      <section className="roster wrap" aria-label="Mentors">
        <div className="roster-fields" role="group" aria-label="Filter by field">
          <button type="button" aria-pressed={!field} onClick={() => { setField(''); go('mentors'); }}>Every field</button>
          {fields.map((f) => <button key={f.id} type="button" aria-pressed={field === f.id} onClick={() => { setField(f.id); setOpen(''); }}>{f.name}</button>)}
        </div>
        <div>
          <p className="roster-n" role="status">{shown.length} {shown.length === 1 ? 'mentor' : 'mentors'}{field && ` in ${fields.find((f) => f.id === field)!.name.toLowerCase()}`}</p>
          <ul className="layers is-people">{shown.map((m) => <Layer key={m.name} open={open === m.name} onToggle={() => setOpen(open === m.name ? '' : m.name)} head={<><span className="layer-t">{m.name}</span><span className="layer-k">{m.topic}</span></>}>{m.note && <p className="areas">{m.note}</p>}<p>{m.bio}</p><p className="areas">{m.areas}</p></Layer>)}</ul>
          <p className="aside">Mentors are placed by availability. On the form you can say whether you would rather wait for your first choice or start with someone else.</p>
        </div>
      </section>
      <section className="ways">
        <div className="wrap ways-in is-two">
          <h2>Could you be the tenth?</h2>
          <div><p className="lead">Mentoring takes two hours a month for each student or pod. You need research experience you can teach from, whether you are in high school, at university or a professor.</p><p><a className="btn is-light" href={forms.mentor} {...out(forms.mentor)}>Apply to mentor</a></p></div>
        </div>
      </section>
    </>
  );
}

export function About() {
  const [open, setOpen] = useState('');
  return (
    <>
      <section className="over">
        <Shot id="valley" eager caption="Looking back down from the steepest climb the Curiosity rover had made, June 2023." />
        <h1 tabIndex={-1}>Started by high school students, for high school students</h1>
      </section>
      <section className="wrap over-lead"><p>Project MARS is the Medical Association of Research and Science, an independent nonprofit started in Cumming, Georgia. It is not part of a school, a university or a space agency.</p></section>
      <section className="wrap people" aria-labelledby="team-h">
        <h2 id="team-h">Who runs it</h2>
        <dl className="team">{team.map(([n, r]) => <div key={n}><dt>{n}</dt><dd>{r}</dd></div>)}</dl>
        <h3 className="sub">Ambassadors</h3>
        <dl className="places">{ambassadors.map((a) => <div key={a.code}><dt>{a.place}</dt><dd>{a.people.join(', ')}</dd></div>)}</dl>
        <p className="aside">Project MARS reports {figures.map((f) => `${f.value}${f.value === 32 ? '' : '+'} ${f.label}`).join(', ').replace(/, ([^,]*)$/, ' and $1')}.</p>
      </section>
      <section className="ways">
        <div className="wrap ways-in">
          <h2>Beyond the projects</h2>
          <div><h3>Guest speakers</h3><p>{speakers}</p></div>
          <div><h3>Partner: {partner.name}</h3><p>{partner.full}. {partner.text}</p></div>
          <div className="reads"><h3>From the blog</h3><ul>{articles.map((a) => <li key={a.href}><a className="in" href={a.href} {...out(a.href)}>{a.title}</a><span>{a.topic}</span></li>)}</ul></div>
        </div>
      </section>
      <section className="wrap faq" id="questions" aria-labelledby="faq-h">
        <h2 id="faq-h">Questions people ask first</h2>
        <div>{faqGroups.map((g) => <div key={g.name}><p className="faq-g">{g.name}</p><ul className="layers is-faq">{g.items.map(([q, a]) => <Layer key={q} open={open === q} onToggle={() => setOpen(open === q ? '' : q)} head={<span className="layer-t">{q}</span>}><p>{a}</p></Layer>)}</ul></div>)}
          <p className="aside">Something else? Write to <a className="in" href={`mailto:${org.email}`}><Email /></a>.</p></div>
      </section>
    </>
  );
}

export function Join() {
  const { loc } = useRouter();
  const r = roles.find((x) => x.id === loc.sub) ?? roles[0], id: RoleId = r.id;
  return (
    <>
      <section className="gate">
        <div className="wrap gate-top"><h1 tabIndex={-1}>Five ways in</h1><p className="lead">Pick one to see who it is for and what the form asks, before you open it.</p></div>
        <nav className="gate-pick wrap" aria-label="Choose a role">{roles.map((x) => <Link key={x.id} to="join" sub={x.id} aria-current={x.id === id ? 'true' : undefined}>{x.name}</Link>)}</nav>
        <div className="wrap gate-in" key={id}>
          <div className="gate-head"><h2>{r.line}</h2><p className="lead">{r.who}</p><p><a className="btn is-light" href={r.href} {...out(r.href)}>{r.action}</a></p><p className="small">{r.href.startsWith('http') ? 'Opens a Google Form run by Project MARS.' : 'Opens your email app.'}</p></div>
          <div><h3>What it takes</h3><ul>{r.needs.map((n) => <li key={n}>{n}</li>)}</ul></div>
          {r.asks.length > 1 && <div><h3>What the form asks for</h3><ul>{r.asks.map((n) => <li key={n}>{n}</li>)}</ul></div>}
          <div><h3>What happens next</h3><p>{r.next}</p></div>
        </div>
      </section>
      <section className="wrap minor">
        <h2>Under 18?</h2>
        <p className="lead">Talk to a parent or guardian before you send personal details, and include them in arrangements with a mentor. <Link className="in" to="privacy">How your information is handled</Link></p>
      </section>
    </>
  );
}

const licences = [['special-gothic', 'Special Gothic'], ['react', 'React'], ['lenis', 'Lenis']];
export function Privacy() {
  return (
    <>
      <section className="intro wrap"><h1 tabIndex={-1}>Privacy and photo credits</h1></section>
      <section className="wrap priv">{privacy.map(([h, t]) => <div key={h}><h2>{h}</h2><p>{t}</p></div>)}</section>
      <section className="wrap priv" id="credits">
        <div><h2>Photographs of Mars</h2><p>All pictures are real and come from public NASA, JPL and USGS archives. Project MARS has no connection with NASA, JPL, Caltech, any university or any space agency, and none of them endorses it. The planet appears here as an example of how a question gets answered.</p></div>
        <ul className="credits">{(Object.keys(photo) as PhotoId[]).filter((k) => photo[k].what).map((k) => <li key={k}><h3>{photo[k].what}</h3><p>{photo[k].credit}. <a className="in" href={photo[k].page} {...out(photo[k].page)}>{photo[k].id}</a>.{photo[k].note && ` ${photo[k].note}`}</p></li>)}</ul>
        <div><h2>The stream bed finding</h2><p>R. M. E. Williams and others, “Martian Fluvial Conglomerates at Gale Crater”, Science 340, 2013, pages 1068 to 1072. <a className="in" href="https://doi.org/10.1126/science.1237317" {...out('https://doi.org')}>doi.org/10.1126/science.1237317</a></p></div>
        <div><h2>Type and code</h2><p>Special Gothic is used under the SIL Open Font License. The site is built with React, GSAP and Lenis. The licence texts ship with it: {licences.map(([f, n], i) => <span key={f}>{i ? ', ' : ''}<a className="in" href={`${import.meta.env.BASE_URL}licenses/${f}.txt`}>{n}</a></span>)}.</p></div>
      </section>
    </>
  );
}
