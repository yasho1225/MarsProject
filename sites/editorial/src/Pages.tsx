import { useEffect, useRef, useState } from 'react';
import { articles, faqGroups, fields, mentors, org, partner, privacy, role, roles, speakers, team, type FieldId, type RoleId } from '../../shared/content';
import { Email } from '../../shared/Email';
import { Link, useRouter } from '../../shared/router';
import { scrollToEl } from '../../shared/smooth';
import { fieldColor } from './Home';
import { TileMap } from './TileMap';

const key = (n: string) => n.split(' ')[0].toLowerCase();
export function Mentors() {
  const { loc } = useRouter();
  const [f, setF] = useState<FieldId | null>(null);
  const list = f ? mentors.filter((m) => m.fields.includes(f)) : mentors;
  useEffect(() => {
    if (!loc.sub) return;
    const t = setTimeout(() => { const el = document.getElementById('m-' + loc.sub); if (el) { scrollToEl(el, -90, true); el.querySelector<HTMLElement>('h2')?.focus({ preventScroll: true }); } }, 200);
    return () => clearTimeout(t);
  }, [loc.sub]);
  return (
    <>
      <section className="mt-top"><h1 tabIndex={-1}>Mentors</h1><p>Name the mentor you want when you apply. Project MARS places students by availability.</p></section>
      <section className="mt">
        <div className="mt-pick" role="group" aria-label="Filter by field">
          <button aria-pressed={!f} onClick={() => setF(null)}>All fields <b>{mentors.length}</b></button>
          {fields.map((x) => <button key={x.id} aria-pressed={f === x.id} onClick={() => setF(x.id)} style={{ '--c': fieldColor[x.id] } as React.CSSProperties}><i />{x.name} <b>{mentors.filter((m) => m.fields.includes(x.id)).length}</b></button>)}
        </div>
        <div className="mt-list">
          <p className="sr" role="status">{list.length} mentors shown</p>
          {list.map((m) => (
            <article key={m.name} id={'m-' + key(m.name)}>
              <div className="mt-key" aria-hidden="true">{m.fields.map((x) => <i key={x} style={{ background: fieldColor[x] }} />)}</div>
              <h2 tabIndex={-1}>{m.name}</h2>
              <p className="mt-areas">{m.areas}{m.note ? `. ${m.note}.` : ''}</p>
              <p className="mt-bio">{m.bio}</p>
            </article>
          ))}
          <p className="mt-end">Two hours a month is enough to guide a student. <Link className="in" to="join" sub="mentor">Become a mentor</Link></p>
        </div>
      </section>
    </>
  );
}

export function About() {
  return (
    <>
      <section className="ab"><h1 tabIndex={-1}>Research should not wait for college</h1>
        <div><p>Project MARS is the Medical Association of Research and Science. A group of high school students in Cumming, Georgia started it out of a love of scientific inquiry, and a wish to share it.</p><p>It is still led by students, and it is not part of any school or university.</p></div></section>
      <section className="ms"><h2>The mission has three parts</h2>
        <ol><li><b>Open</b> Expand access to STEM research opportunities.</li><li><b>Guide</b> Connect students with mentorship and support.</li><li><b>Gather</b> Build a collaborative scientific community.</li></ol></section>
      <section className="tm"><div><h2>Leadership</h2><dl>{team.map(([n, r]) => <div key={n}><dt>{r}</dt><dd>{n}</dd></div>)}</dl></div><div><h2>Ambassadors</h2><TileMap /></div></section>
      <section className="mo">
        <div><h2>Speaking up for research</h2><p>Project MARS raises awareness of federal research funding cuts, and is working on ways to support the institutions they affect.</p></div>
        <div><h2>Monthly speakers</h2><p>{speakers}</p></div>
        <div><h2>{partner.name}</h2><p>{partner.text}</p></div>
        <div><h2>From the blog</h2>{articles.map((a) => <p key={a.href}><a className="in" href={a.href}>{a.title}</a></p>)}</div>
      </section>
    </>
  );
}

export function Join() {
  const { loc, go } = useRouter();
  const r = role((roles.some((x) => x.id === loc.sub) ? loc.sub : 'student') as RoleId);
  const council = r.id === 'council';
  return (
    <section className="jo">
      <div className="jo-l"><h1 tabIndex={-1}>I want to</h1>
        <div role="group" aria-label="Choose a role">{roles.map((x) => <button key={x.id} aria-pressed={x.id === r.id} onClick={() => go('join', x.id)}>{x.verb}</button>)}</div></div>
      <div className="jo-r" aria-live="polite">
        <h2>{r.name}</h2><p className="jo-line">{r.line}</p>
        <a className="go" href={r.href}>{r.action}</a>
        {!council && <p className="jo-note">Opens a Google Form run by Project MARS. If you are under 18, go through it with a parent or guardian.</p>}
        <div className="jo-sec"><h3>Who</h3><p>{r.who}</p></div>
        <div className="jo-sec"><h3>{r.id === 'student' ? 'You need' : 'You commit to'}</h3><ul>{r.needs.map((x) => <li key={x}>{x}</li>)}</ul></div>
        <div className="jo-sec"><h3>{council ? 'Application' : 'The form asks'}</h3><ul>{r.asks.map((x) => <li key={x}>{x}</li>)}</ul></div>
        <div className="jo-sec"><h3>Then</h3><p>{r.next}</p></div>
      </div>
    </section>
  );
}

function CopyEmail() {
  const [said, setSaid] = useState('');
  const copy = async () => { try { await navigator.clipboard.writeText(org.email); setSaid('Copied'); } catch { setSaid('Select the address to copy it'); } };
  return <div className="cp"><a href={`mailto:${org.email}`}><Email /></a><button className="go go-line" onClick={copy}>Copy address</button><span role="status">{said}</span></div>;
}

export function Questions() {
  const [q, setQ] = useState('');
  const box = useRef<HTMLInputElement>(null);
  const words = q.toLowerCase().split(/\s+/).filter(Boolean);
  // Everyday words lead to the answer that uses the official one.
  const alike: Record<string, string> = { money: 'cost', price: 'cost', pay: 'cost', fee: 'cost', fees: 'cost', expensive: 'cost', grade: 'high school', age: 'high school', eligible: 'who can join', online: 'online', virtual: 'online', time: 'weeks', weeks: 'weeks', publish: 'publish', published: 'publish', publication: 'publish', group: 'pod', team: 'pod', service: 'volunteer', nonprofit: 'nonprofit', animal: 'animals', ethics: 'approvals', tutor: 'mentor', teacher: 'mentor' };
  const hit = (s: string) => words.every((w) => s.toLowerCase().includes(w) || (alike[w] && s.toLowerCase().includes(alike[w])));
  const groups = faqGroups.map((g) => ({ ...g, items: g.items.filter(([a, b]) => hit(a + ' ' + b)) })).filter((g) => g.items.length);
  const n = groups.reduce((s, g) => s + g.items.length, 0);
  return (
    <>
      <section className="qu-top"><h1 tabIndex={-1}><label htmlFor="ask">What do you want to know?</label></h1>
        <div className="qu-box"><input ref={box} id="ask" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Try cost, pod or publish" autoComplete="off" /></div>
        <p role="status">{words.length ? (n ? `${n} ${n === 1 ? 'answer' : 'answers'}` : 'No answers match.') : ''}</p></section>
      <section className="qu">
        {groups.map((g) => <div key={g.name} className="qu-g"><h2>{g.name}</h2><dl>{g.items.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl></div>)}
        {!n && <p className="qu-none">Try another word, or <button className="in" onClick={() => { setQ(''); box.current?.focus(); }}>see every question</button>. You can also write to the team below.</p>}
      </section>
      <section className="ct"><h2>Ask the team</h2><CopyEmail /><p>Or message <a className="in" href={org.instagram}>{org.instagramHandle}</a> on Instagram.</p></section>
    </>
  );
}

export function Privacy() {
  return (
    <section className="pr"><h1 tabIndex={-1}>Privacy and credits</h1><div>
      {privacy.map(([h, t]) => <div key={h}><h2>{h}</h2><p>{t}</p></div>)}
      <h2>Type and code</h2><p>Mona Sans and Source Serif 4, SIL Open Font License. React, Lenis, GSAP with ScrollTrigger, and VariableProximity from React Bits (MIT with Commons Clause). Every graphic is drawn in code from the published information.</p>
      <h2>How the charts are made</h2><p>Each week of the Science Fair and Journal Research schedules was read for the kinds of work it names. A band is wider when that work is the week’s main focus. The introductory course has no published schedule, so its drawing shows order, not time.</p>
      <h2>About this preview</h2><p>Facts come from the official website and forms as read on 25 December 2026. The figures for researchers, hubs and states are published by Project MARS.</p>
    </div></section>
  );
}
