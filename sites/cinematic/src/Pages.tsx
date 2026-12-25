import { useEffect, useState } from 'react';
import { ambassadors, articles, faqGroups, fields, mentors, org, partner, privacy, programs, role, roles, speakers, team, type FieldId, type RoleId } from '../../shared/content';
import { Email } from '../../shared/Email';
import { Link, useRouter } from '../../shared/router';
import { fieldSlide } from './Home';
import { Stain } from './Stain';
import { slides, src, srcSet } from './slides';

export function Mentors() {
  const { loc, go } = useRouter();
  const f = fields.some((x) => x.id === loc.sub) ? (loc.sub as FieldId) : null;
  const list = f ? mentors.filter((m) => m.fields.includes(f)) : mentors;
  const s = f ? fieldSlide[f] : slides.nuclei;
  return (
    <>
      <section className="mh">
        <Stain slide={s} alt="" from={[0.2, 0.8]} eager className="mh-art" />
        <div className="mh-text"><h1 tabIndex={-1}>Mentors</h1><p>Nine mentors across six fields, from neuroscience to quantum physics. Name the one you want on your application; Project MARS matches by availability.</p></div>
      </section>
      <section className="ml">
        <div className="ml-filter" role="group" aria-label="Filter by field">
          <button aria-pressed={!f} onClick={() => go('mentors')}>All fields</button>
          {fields.map((x) => <button key={x.id} aria-pressed={f === x.id} onClick={() => go('mentors', x.id)}>{x.name}</button>)}
        </div>
        <div className="ml-list">
          <p className="ml-count" role="status">{f ? `${list.length} ${list.length === 1 ? 'mentor' : 'mentors'} in ${fields.find((x) => x.id === f)!.name.toLowerCase()}` : 'All nine mentors'}</p>
          {list.map((m) => (
            <details key={m.name} name="mentor"><summary><h2>{m.name}</h2><p>{m.areas}</p>{m.note && <span>{m.note}</span>}</summary><p className="ml-bio">{m.bio}</p></details>
          ))}
          <p className="ml-end">Have research experience to share? <Link to="join" sub="mentor" className="lnk">Become a mentor</Link></p>
        </div>
      </section>
    </>
  );
}

export function About() {
  return (
    <>
      <section className="ah">
        <div><h1 tabIndex={-1}>Students opening research to other students</h1>
          <p className="lead">Project MARS is the Medical Association of Research and Science. High schoolers in Cumming, Georgia started it because they loved scientific inquiry and wanted their peers to have the same chance.</p></div>
        <figure><img src={src(slides.villi)} srcSet={srcSet(slides.villi)} sizes="(max-width: 899px) 100vw, 90vw" alt="Villi in the digestive tract, stained rose and blue" width={1700} height={960} /></figure>
      </section>
      <section className="am">
        <h2>The mission</h2>
        <ul><li>Expand access to STEM research</li><li>Connect students with mentors and guidance</li><li>Build a scientific community where people work together</li></ul>
        <p>Project MARS also speaks up for research itself. It raises awareness of federal funding cuts and is working on ways to support the institutions they affect.</p>
      </section>
      <Stain slide={slides.myriophyllum} alt="A water milfoil stem in cross section, its air spaces arranged like spokes" pointer from={[0.35, 0.55]} className="a-band" />
      <section className="at">
        <div><h2>Who runs it</h2><p>Students lead every part of the organization.</p>
          <dl className="at-team">{team.map(([n, r]) => <div key={n}><dt>{n}</dt><dd>{r}</dd></div>)}</dl></div>
        <div><h2>Ambassadors</h2><p>Eighteen students represent Project MARS where they live.</p>
          <dl className="at-amb">{ambassadors.map((a) => <div key={a.code}><dt>{a.place}</dt><dd>{a.people.join(', ')}</dd></div>)}</dl></div>
      </section>
      <section className="ax">
        <div><h2>Guest speakers</h2><p>{speakers}</p></div>
        <div><h2>{partner.name}</h2><p>{partner.text} Its full name is the {partner.full}.</p></div>
        <div><h2>From the blog</h2><ul>{articles.map((a) => <li key={a.href}><a className="lnk" href={a.href}>{a.title}</a></li>)}</ul></div>
      </section>
      <div className="acts pad"><Link to="join" className="btn btn-dye">Ways to join</Link></div>
    </>
  );
}

export function Join() {
  const { loc, go } = useRouter();
  const r = role((roles.some((x) => x.id === loc.sub) ? loc.sub : 'student') as RoleId);
  const art = { student: slides.villi, mentor: slides.pineCambium, chapter: slides.trifolium, ambassador: slides.epithelium, council: slides.pineCork }[r.id];
  const council = r.id === 'council';
  return (
    <section className="jn">
      <div className="jn-side">
        <div className="jn-stick"><h1 tabIndex={-1}>Join Project MARS</h1>
        <div role="group" aria-label="Choose a role" className="jn-roles">{roles.map((x) => <button key={x.id} aria-pressed={x.id === r.id} onClick={() => go('join', x.id)}>{x.name}</button>)}</div></div>
      </div>
      <div className="jn-main" aria-live="polite">
        <Stain slide={art} alt="" from={[0.1, 0.5]} eager className="jn-art" />
        <div className="jn-top"><h2>{r.line}</h2><a className="btn btn-dye" href={r.href}>{r.action}</a></div>
        {!council && <p className="jn-note">Opens Google Forms, run by Project MARS. Under 18? Read it with a parent or guardian.</p>}
        <div className="jn-grid">
          <div><h3>Who it is for</h3><p>{r.who}</p></div>
          <div><h3>{r.id === 'student' ? 'What you need' : 'What you commit to'}</h3><ul>{r.needs.map((x) => <li key={x}>{x}</li>)}</ul></div>
          <div><h3>{council ? 'The application' : 'What the form asks'}</h3><ul>{r.asks.map((x) => <li key={x}>{x}</li>)}</ul></div>
          <div><h3>What happens next</h3><p>{r.next}</p></div>
        </div>
        {r.id === 'student' && <p className="jn-foot">Not sure which program? <Link to="programs" className="lnk">Compare all {programs.length}</Link></p>}
      </div>
    </section>
  );
}

export function CopyEmail() {
  const [said, setSaid] = useState('');
  useEffect(() => { if (!said) return; const t = setTimeout(() => setSaid(''), 2600); return () => clearTimeout(t); }, [said]);
  return (
    <div className="copy">
      <a className="copy-addr" href={`mailto:${org.email}`}><Email /></a>
      <button className="btn btn-line" onClick={() => navigator.clipboard?.writeText(org.email).then(() => setSaid('Address copied'), () => setSaid('Select the address to copy it')) ?? setSaid('Select the address to copy it')}>Copy address</button>
      <span role="status">{said}</span>
    </div>
  );
}

export function Questions() {
  return (
    <>
      <section className="qh"><h1 tabIndex={-1}>Questions</h1></section>
      <section className="qs">
        {faqGroups.map((g) => (
          <div key={g.name} className="qg"><h2>{g.name}</h2><div>{g.items.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></div>
        ))}
      </section>
      <section className="qc"><img src={src(slides.stomata)} srcSet={srcSet(slides.stomata)} sizes="(max-width: 899px) 200vw, 100vw" alt="" loading="lazy" width={2000} height={1128} />
        <div><h2>Still wondering? Write to the team.</h2><CopyEmail /><p>You can also message <a className="lnk" href={org.instagram}>{org.instagramHandle}</a> on Instagram.</p></div></section>
    </>
  );
}

export function Privacy() {
  const used = Object.values(slides);
  return (
    <section className="pv">
      <h1 tabIndex={-1}>Privacy and credits</h1>
      <div className="pv-in">
        {privacy.map(([h, t]) => <div key={h}><h2>{h}</h2><p>{t}</p></div>)}
        <h2>Images</h2>
        <p>Every image is a photograph of a real slide, used under the Unsplash License. They illustrate research fields. They are not Project MARS results.</p>
        <ul className="pv-img">{used.map((s) => <li key={s.file}><a href={s.url}>{s.name}</a>, {s.by}</li>)}</ul>
        <h2>Type and code</h2>
        <p>Hedvig Letters Serif and Figtree, SIL Open Font License. React, Lenis, GSAP with ScrollTrigger, and ScrollReveal from React Bits (MIT with Commons Clause).</p>
        <h2>About this preview</h2>
        <p>Facts come from the official website and forms as read on 25 December 2026. The figures for researchers, hubs and states are published by Project MARS.</p>
      </div>
    </section>
  );
}
