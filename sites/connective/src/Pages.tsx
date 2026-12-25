import { Fragment, useEffect, useRef, useState, type ReactNode } from 'react';
import { gsap } from 'gsap';
import { ambassadors, articles, faqGroups, fields, formats, forms, mentors, org, outputs, partner, privacy, programs, role, roles, speakers, team, type FieldId, type ProgramId, type RoleId } from '../../shared/content';
import { Email } from '../../shared/Email';
import { Pic } from '../../shared/Pic';
import { Link, useRouter } from '../../shared/router';
import { reduced } from '../../shared/smooth';
import { roleSlide, useIso } from './Home';
import { pic, slides, type Slide } from './slides';

/** Every inner page opens on its own horizon: a slide lying along the foot of the sky. */
function Horizon({ s, title, children, kind = '' }: { s: Slide; title: string; children?: ReactNode; kind?: string }) {
  const root = useRef<HTMLElement>(null);
  useIso(() => {
    if (reduced()) return;
    const c = gsap.context(() => {
      gsap.from('.hz-art', { yPercent: 14, opacity: 0, duration: 1.3, ease: 'power3.out' });
      gsap.to('.hz-art img', { yPercent: 9, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true } });
    }, root);
    return () => c.revert();
  }, []);
  return (
    <section className={`hz ${kind}`} ref={root}>
      <div className="hz-in"><h1 tabIndex={-1}>{title}</h1>{children}</div>
      <div className="hz-art" aria-hidden="true"><img {...pic(s)} alt="" /></div>
    </section>
  );
}

/** A wide strip of tissue between two parts of a page. */
function Band({ s }: { s: Slide }) {
  const root = useRef<HTMLDivElement>(null);
  useIso(() => {
    if (reduced()) return;
    const c = gsap.context(() => { gsap.fromTo('img', { yPercent: -9 }, { yPercent: 9, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true } }); }, root);
    return () => c.revert();
  }, [s]);
  return <div className="band" ref={root} aria-hidden="true"><Pic {...pic(s)} alt="" /></div>;
}

const programBand = { intro: slides.bud, fair: slides.blood, journal: slides.collagen };
const joinBand: Record<RoleId, Slide> = { student: slides.cells, mentor: slides.neuron, chapter: slides.growth, ambassador: slides.waves, council: slides.bud };
const programSlide = { intro: slides.growth, fair: slides.muscle, journal: slides.waves };
export function Programs() {
  const { loc, go } = useRouter();
  const id = (programs.some((p) => p.id === loc.sub) ? loc.sub : 'intro') as ProgramId;
  const p = programs.find((x) => x.id === id)!;
  const weeks = useRef<HTMLElement>(null);
  useIso(() => {
    if (reduced() || !weeks.current) return;
    const c = gsap.context(() => { gsap.fromTo('.wks ol', { '--grow': 0 }, { '--grow': 1, ease: 'none', scrollTrigger: { trigger: '.wks ol', start: 'top 70%', end: 'bottom 60%', scrub: 0.3 } }); }, weeks);
    return () => c.revert();
  }, [id]);
  return (
    <>
      <Horizon s={programSlide[id]} title="Programs" kind="hz-prog" key={id}>
        <div className="tabs" role="group" aria-label="Choose a program">{programs.map((x) => <button key={x.id} aria-pressed={x.id === id} onClick={() => go('programs', x.id)}>{x.name}</button>)}</div>
      </Horizon>
      <section className="pg">
        <p className="lead">{p.intro}</p>
        <dl className="pg-facts"><div><dt>Best if</dt><dd>{p.forWhom}</dd></div><div><dt>Length</dt><dd>{p.weeks.length ? p.length : 'Ask when you apply. No fixed length is published.'}</dd></div><div><dt>Where</dt><dd>Online, from home</dd></div></dl>
        <div className="pg-learn"><h2>What you practice</h2><ul>{p.learn.map((l) => <li key={l}>{l}</li>)}</ul></div>
      </section>
      {p.weeks.length > 0 && (
        <section className="wks" ref={weeks} key={'w' + id}>
          <h2>Week by week</h2>
          <ol>{p.weeks.map((w) => <li key={w.label}><p>{w.label}{w.optional ? ', optional' : ''}</p><div><h3>{w.title}</h3><p>{w.text}</p></div></li>)}</ol>
          {p.extra && <p className="wks-extra">{p.extra}</p>}
        </section>
      )}
      <Band s={programBand[id]} />
      <section className="same">
        <h2>In every program</h2>
        <div className="same-two">{formats.map((f) => <div key={f.id}><h3>{f.name}</h3><p className="same-line">{f.line}</p><ul>{f.points.map((x) => <li key={x}>{x}</li>)}</ul></div>)}</div>
        <div className="same-two"><div><h3>What you hand in</h3><ul>{outputs.map((o) => <li key={o.name}><b>{o.name}.</b> {o.text}</li>)}</ul></div><div><h3>Guest speakers</h3><p>{speakers}</p></div></div>
        <div className="acts"><a className="btn btn-red" href={forms.student}>Apply as a student</a><Link to="join" sub="student" className="btn btn-line">See what the form asks</Link></div>
      </section>
    </>
  );
}

export function Mentors() {
  const { loc, go } = useRouter();
  const f = fields.some((x) => x.id === loc.sub) ? (loc.sub as FieldId) : null;
  const list = f ? mentors.filter((m) => m.fields.includes(f)) : mentors;
  return (
    <>
      <Horizon s={slides.neuron} title="Mentors" kind="hz-side"><p>Name the mentor you want when you apply. Project MARS matches students by availability.</p></Horizon>
      <section className="mt">
        <p className="mt-pick"><label htmlFor="field">Show mentors in</label> <span><select id="field" value={f ?? ''} onChange={(e) => go('mentors', e.target.value)}><option value="">all six fields</option>{fields.map((x) => <option key={x.id} value={x.id}>{x.name.toLowerCase()}</option>)}</select></span></p>
        <p className="sr" role="status">{list.length} mentors shown</p>
        <div className="mt-list">{list.map((m, i) => <Fragment key={m.name}>{i === 4 && <Band s={slides.collagen} />}<article><h2>{m.name}</h2>{m.note && <p className="mt-note">{m.note}</p>}<p className="mt-areas">{m.areas}</p><p className="mt-bio">{m.bio}</p></article></Fragment>)}</div>
        <p className="mt-end">Have research experience to share? <Link to="join" sub="mentor" className="lnk">Become a mentor</Link></p>
      </section>
    </>
  );
}

export function About() {
  return (
    <>
      <Horizon s={slides.ridge} title="Students opening research to other students" kind="hz-long" />
      <section className="ab">
        <p className="lead">Project MARS is the Medical Association of Research and Science. High schoolers in Cumming, Georgia started it out of a love of scientific inquiry. It is an independent nonprofit, not part of any school or university.</p>
        <div className="ab-mission"><h2>The mission</h2><ul><li>Expand access to STEM research</li><li>Connect students with mentors and guidance</li><li>Build a scientific community where people work together</li></ul>
          <p>Project MARS also raises awareness of federal research funding cuts, and is working on ways to support the institutions they affect.</p></div>
      </section>
      <Band s={slides.waves} />
      <section className="crew">
        <div><h2>Who runs it</h2><dl>{team.map(([n, r]) => <div key={n}><dt>{n}</dt><dd>{r}</dd></div>)}</dl></div>
        <div><h2>Ambassadors</h2><dl>{ambassadors.map((a) => <div key={a.code}><dt>{a.place}</dt><dd>{a.people.join(', ')}</dd></div>)}</dl></div>
      </section>
      <section className="more">
        <div><h2>Guest speakers</h2><p>{speakers}</p></div>
        <div><h2>{partner.name}</h2><p>{partner.text} Its full name is the {partner.full}.</p></div>
        <div><h2>From the blog</h2><ul>{articles.map((a) => <li key={a.href}><a className="lnk" href={a.href}>{a.title}</a></li>)}</ul></div>
      </section>
      <section className="ask"><Pic {...pic(slides.pinkfib)} alt="" /><div><h2>Take part</h2><p>Join as a student, mentor, chapter founder, ambassador or council member.</p><Link to="join" className="btn btn-red">Ways to join</Link></div></section>
    </>
  );
}

export function Join() {
  const { loc, go } = useRouter();
  const r = role((roles.some((x) => x.id === loc.sub) ? loc.sub : 'student') as RoleId);
  const council = r.id === 'council';
  return (
    <>
      <Horizon s={roleSlide[r.id]} title="Join" kind="hz-ring" key={r.id}>
        <div className="tabs" role="group" aria-label="Choose a role">{roles.map((x) => <button key={x.id} aria-pressed={x.id === r.id} onClick={() => go('join', x.id)}>{x.name}</button>)}</div>
      </Horizon>
      <section className="jn">
        <div className="jn-top"><h2>{r.line}</h2><p>{r.who}</p><a className="btn btn-red" href={r.href}>{r.action}</a>
          {!council && <p className="small">Opens Google Forms, run by Project MARS. Under 18? Read it with a parent or guardian.</p>}</div>
        <Band s={joinBand[r.id]} />
        <div className="jn-grid">
          <div><h3>{r.id === 'student' ? 'What you need' : 'What you commit to'}</h3><ul>{r.needs.map((x) => <li key={x}>{x}</li>)}</ul></div>
          <div><h3>{council ? 'The application' : 'What the form asks'}</h3><ul>{r.asks.map((x) => <li key={x}>{x}</li>)}</ul></div>
          <div><h3>What happens next</h3><p>{r.next}</p>{r.id === 'student' && <p><Link to="programs" className="lnk">Compare the three programs</Link></p>}</div>
        </div>
      </section>
    </>
  );
}

function CopyEmail() {
  const [said, setSaid] = useState('');
  useEffect(() => { if (!said) return; const t = setTimeout(() => setSaid(''), 2600); return () => clearTimeout(t); }, [said]);
  const copy = async () => { try { await navigator.clipboard.writeText(org.email); setSaid('Address copied'); } catch { setSaid('Select the address to copy it'); } };
  return <div className="copy"><a href={`mailto:${org.email}`}><Email /></a><button className="btn btn-line" onClick={copy}>Copy address</button><span role="status">{said}</span></div>;
}

export function Questions() {
  return (
    <>
      <Horizon s={slides.wmuscle} title="Questions" kind="hz-side hz-flip" />
      <section className="qs">
        {faqGroups.map((g) => <div key={g.name}><h2>{g.name}</h2><div>{g.items.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></div>)}
      </section>
      <section className="ask"><Pic {...pic(slides.waves)} alt="" /><div><h2>Write to the team</h2><CopyEmail /><p>Or message <a className="lnk" href={org.instagram}>{org.instagramHandle}</a> on Instagram.</p></div></section>
    </>
  );
}

export function Privacy() {
  return (
    <section className="pv">
      <h1 tabIndex={-1}>Privacy and credits</h1>
      {privacy.map(([h, t]) => <div key={h}><h2>{h}</h2><p>{t}</p></div>)}
      <h2>Images</h2>
      <p>Every image is a photograph of a real slide, used under the Unsplash License. In two of them the glass was cleaned away and the stain warmed slightly, so the tissue can sit over color. They are not Project MARS results.</p>
      <ul>{Object.values(slides).map((s) => <li key={s.file}><a href={s.url}>{s.name}</a>, {s.by}</li>)}</ul>
      <h2>Type and code</h2>
      <p>Marcellus and Instrument Sans, SIL Open Font License. React, Lenis, GSAP with ScrollTrigger, and ScrollReveal from React Bits (MIT with Commons Clause).</p>
      <h2>About this preview</h2>
      <p>Facts come from the official website and forms as read on 25 December 2026. The figures for researchers, hubs and states are published by Project MARS.</p>
    </section>
  );
}
