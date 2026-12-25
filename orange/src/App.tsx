import { useEffect, useRef, useState } from 'react';
import type { CSSProperties, PointerEvent as RPointer } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SplitText from './react-bits/SplitText.jsx';
import { email, faqs, links, mentors, programs, roles, steps, team } from './content';
import { HOLD, goTo, startScroll, wire } from './scroll';
import type { Stage } from './stage';

const BASE = import.meta.env.BASE_URL;
const SAMPLE = 'Does an orange lose vitamin C?';
const out = { target: '_blank', rel: 'noopener noreferrer' };

function Logo() {
  return (
    <svg className="logo" viewBox="0 0 128 90" role="img" aria-label="Project MARS, back to top">
      <ellipse cx="64" cy="45" rx="63" ry="44" fill="var(--ink)" />
      <ellipse cx="64" cy="45" rx="58" ry="39.4" fill="none" stroke="var(--g)" strokeWidth="1.4" />
      <text x="64" y="28" textAnchor="middle" fontSize="13" fontWeight="600" fill="var(--g)">Project</text>
      <text x="63" y="59" textAnchor="middle" fontSize="35" fontWeight="700" letterSpacing="-1.2" fill="var(--g)">MARS</text>
    </svg>
  );
}

const NAV = [['Mentors', '#meet'], ['Programs', '#programs'], ['About', '#about'], ['Questions', '#questions']];

function Header({ ground }: { ground: string }) {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpen(false); button.current?.focus(); } };
    const wide = matchMedia('(min-width: 1101px)'), close = () => setOpen(false);
    addEventListener('keydown', key); wide.addEventListener('change', close);
    return () => { removeEventListener('keydown', key); wide.removeEventListener('change', close); };
  }, [open]);
  return (
    <header className={`top on-${open ? "green" : ground}`} data-open={open || undefined}>
      <a href="#top" className="home" onClick={() => setOpen(false)}><Logo /></a>
      <nav aria-label="Main" id="menu">
        {NAV.map(([t, h]) => <a key={h} href={h} onClick={() => setOpen(false)}>{t}</a>)}
      </nav>
      <a className="btn small" href={links.student} {...out}>Apply</a>
      <button ref={button} className="burger" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
    </header>
  );
}

/** Lets a finger or mouse spin a fruit, with a little momentum. */
function useSpin(stage: React.RefObject<Stage | null>, key: 'drag' | 'endDrag') {
  const d = useRef({ on: false, x: 0, v: 0 });
  return {
    onPointerDown: (e: RPointer<HTMLElement>) => { d.current = { on: true, x: e.clientX, v: 0 }; e.currentTarget.setPointerCapture(e.pointerId); if (stage.current) gsap.killTweensOf(stage.current.S, key); },
    onPointerMove: (e: RPointer<HTMLElement>) => {
      const s = stage.current?.S; if (!d.current.on || !s) return;
      const r = e.currentTarget.offsetWidth / 2, dx = (e.clientX - d.current.x) / r; d.current.x = e.clientX; d.current.v = dx; s[key] += dx;
    },
    onPointerUp: () => {
      const s = stage.current?.S; if (!d.current.on || !s) return; d.current.on = false;
      // Come to rest with the label facing out again.
      const land = Math.round((s[key] + d.current.v * 14) / (Math.PI * 2)) * Math.PI * 2;
      gsap.to(s, { [key]: land, duration: 1.4, ease: 'power3.out' });
    },
    onPointerCancel: () => { d.current.on = false; if (stage.current) gsap.to(stage.current.S, { [key]: 0, duration: 0.8 }); }
  };
}

export default function App() {
  const stage = useRef<Stage | null>(null);
  const field = useRef<HTMLTextAreaElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null), ring = useRef<HTMLDivElement>(null), line = useRef<HTMLSpanElement>(null);
  const [ground, setGround] = useState('pink');
  const [live, setLive] = useState(false);
  const [step, setStep] = useState(0);
  const [program, setProgram] = useState(0);
  const [pick, setPick] = useState(0);
  const [question, setQuestion] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let alive = true, unwire = () => {};
    const stopScroll = startScroll(reduced);
    const go = (s: Stage | null) => {
      unwire(); unwire = wire(s, reduced, { step: setStep, program: setProgram, ground: setGround });
      ScrollTrigger.refresh();
    };
    go(null);
    setLive(true); root.classList.remove('flat');
    const flat = () => { root.classList.add('flat'); setLive(false); ScrollTrigger.refresh(); };
    // The words are usable before the fruit arrives.
    import('./stage').then(async ({ createStage, narrow }) => {
      await document.fonts.load('700 80px "Familjen Grotesk"').catch(() => {});
      if (!alive || !canvas.current) return;
      const s = createStage(canvas.current, BASE, reduced, () => {
        canvas.current?.classList.add('ready');
        if (!reduced) gsap.to(s.S, { roll: 1, duration: scrollY > innerHeight ? 0 : 1.7, ease: 'power3.out' });
        // One small nudge, to show that it turns.
        if (!reduced && scrollY < 40) gsap.to(s.S, { drag: -0.55, duration: 0.7, delay: 2.6, repeat: 1, yoyo: true, ease: 'sine.inOut' });
      });
      stage.current = s;
      s.print('brand', { bg: '#123B2B', fg: '#F8BDC9', small: 'Project', big: 'MARS', foot: 'free mentors' });
      s.print('ask', { bg: '#FFF3F2', fg: '#123B2B', big: SAMPLE });
      s.hooks.names = (points, shown) => {
        const box = ring.current; if (!box) return;
        box.style.setProperty('--shown', String(shown));
        box.classList.toggle('live', shown > 0.5);
        if (narrow()) return;
        points.forEach((p, i) => {
          const b = box.children[i] as HTMLElement;
          const shift = p.side > 0.25 ? 0 : p.side < -0.25 ? -100 : -50;
          b.style.transform = `translate(${p.x.toFixed(1)}px, ${p.y.toFixed(1)}px) translate(${shift}%, -50%)`;
        });
      };
      s.hooks.anchor = (x, y) => { line.current?.style.setProperty('--x', `${x}px`); line.current?.style.setProperty('--y', `${y}px`); };
      canvas.current.addEventListener('webglcontextlost', flat);
      go(s);
    }).catch(flat);
    // The first orange turns a little towards the pointer, so it is clear that it can be handled.
    const look = (e: PointerEvent) => {
      if (reduced || e.pointerType !== 'mouse' || !stage.current || scrollY > innerHeight) return;
      gsap.to(stage.current.S, { look: (e.clientX / innerWidth - 0.5) * 0.7, duration: 0.9, ease: 'power3.out', overwrite: 'auto' });
    };
    addEventListener('pointermove', look, { passive: true });
    return () => { alive = false; removeEventListener('pointermove', look); unwire(); stopScroll(); stage.current?.dispose(); stage.current = null; };
  }, []);

  useEffect(() => { if (stage.current) { stage.current.S.pick = pick; } }, [pick]);
  useEffect(() => {
    const f = field.current; if (f) { f.style.height = 'auto'; f.style.height = `${f.scrollHeight + 3}px`; }
    const t = setTimeout(() => stage.current?.print('ask', { bg: '#FFF3F2', fg: '#123B2B', big: question.trim() || SAMPLE }), 60);
    return () => clearTimeout(t);
  }, [question]);

  const heroSpin = useSpin(stage, 'drag'), endSpin = useSpin(stage, 'endDrag');
  const toProgram = (i: number) => {
    const s = document.getElementById('programs')!;
    const room = s.offsetHeight - innerHeight;
    goTo(s.getBoundingClientRect().top + scrollY + room * (i / 3 + 0.1) * HOLD);
  };
  // Tabbing to a name before the orange has opened goes to where it is open.
  const showWheel = () => {
    if (ring.current?.classList.contains('live') || document.documentElement.classList.contains('flat')) return;
    const s = document.getElementById('mentors')!;
    goTo(s.getBoundingClientRect().top + scrollY + (s.offsetHeight - innerHeight) * 0.8);
  };
  // A click on the fruit picks the segment under it.
  const pickAt = (e: React.MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect(), x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2;
    const turn = Math.atan2(x, -y) / (Math.PI * 2);
    setPick(((Math.round(turn * 9) % 9) + 9) % 9);
  };
  const copy = () => navigator.clipboard?.writeText(question.trim()).then(() => { setCopied(true); setTimeout(() => setCopied(false), 1800); }).catch(() => {});
  const m = mentors[pick];

  return (
    <>
      <a className="skip" href="#start">Skip to content</a>
      <Header ground={ground} />
      <canvas ref={canvas} className="stage" aria-hidden="true" />

      <main id="top">
        <section className="hero on-pink" data-ground="pink">
          <h1 aria-label="Do real research in high school">
            <SplitText tag="span" className="l1" text="Do real research" splitType="words" mask trigger="load" textAlign="left" delay={70} duration={0.9} from={{ yPercent: 110 }} to={{ yPercent: 0 }} ease="expo.out" />
            <SplitText tag="span" className="l2" text="in high school" splitType="words" mask trigger="load" textAlign="left" delay={70} duration={0.9} from={{ yPercent: 110 }} to={{ yPercent: 0 }} ease="expo.out" />
          </h1>
          <div className="spot" data-spot="hero" {...heroSpin} aria-hidden="true" />
          <div className="pitch">
            <p>Project MARS pairs students in grades 9 to 12 with a free research mentor, one-on-one and online. You don’t need experience, just something you want to find out.</p>
            <div className="row"><a className="btn" href={links.student} {...out}>Apply as a student</a><a className="more" href="#programs">See the programs</a></div>
          </div>
        </section>

        <section id="start" className="how on-pink" data-ground="pink">
          <div className="pin">
            <div className="words">
              <h2>From first question to first session</h2>
              <ol>
                {steps.map(([t, b], i) => <li key={t} data-on={i === step || undefined}><h3>{t}</h3><p>{b}</p></li>)}
              </ol>
            </div>
            <div className="spot" data-spot="how" aria-hidden="true" />
          </div>
        </section>

        <section id="mentors" className="mentors on-green" data-ground="green">
          <span id="meet" className="aim" />
          <div className="pin">
            <div className="wheel">
              <div className="spot" data-spot="mentors" onClick={pickAt} aria-hidden="true" />
              <div className="names" ref={ring} role="group" aria-label="Mentors">
                {mentors.map((x, i) => <button key={x.name} aria-pressed={i === pick} onClick={() => setPick(i)} onFocus={showWheel}>{x.name}</button>)}
              </div>
            </div>
            <div className="words">
              <h2>Nine mentors who have done the work</h2>
              <p className="lead">Name the one you’d like when you apply. If they’re full, we’ll suggest someone else or you can wait.</p>
              <div className="who" aria-live="polite">
                <div key={m.name}><h3>{m.name}</h3><p className="field">{m.field}</p><p>{m.body}</p></div>
                <noscript>{mentors.slice(1).map(x => <div key={x.name}><h3>{x.name}</h3><p className="field">{x.field}</p><p>{x.body}</p></div>)}</noscript>
              </div>
            </div>
          </div>
        </section>

        <section id="programs" className="programs on-pale" data-ground="pale">
          <h2>Three programs, from the peel to the core</h2>
          <div className="pin" data-spot="programs">
            <span className="flood" aria-hidden="true" />
            <span className="line" ref={line} aria-hidden="true" />
            <div className="panels">
              {programs.map((p, i) => (
                <article key={p.id} data-on={i === program || undefined} inert={live && i !== program} style={{ '--i': i } as CSSProperties}>
                  <h3>{p.name}</h3>
                  <div>
                    <p className="cue">{p.cue}</p>
                    <p>{p.body}</p>
                    <dl><div><dt>Time</dt><dd>{p.time}</dd></div><div><dt>You finish with</dt><dd>{p.end}</dd></div></dl>
                  </div>
                </article>
              ))}
            </div>
            <div className="depth" role="group" aria-label="Choose a program">
              {programs.map((p, i) => <button key={p.id} aria-pressed={i === program} aria-label={p.name} onClick={() => toProgram(i)}>{p.short}</button>)}
            </div>
          </div>
        </section>

        <section id="about" className="about on-orange" data-ground="orange">
          <div className="story">
            <h2>Started by high school students, still run by students</h2>
            <div>
              <p>Project MARS is the Medical Association of Research and Science, a 501(c)(3) nonprofit. It began in Cumming, Georgia, when a group of high schoolers decided research should be open to everyone, whatever their background.</p>
              <p className="sofar">So far that adds up to more than 150 researchers and 40 recruitment hubs across 32 states.</p>
              <p>We also run The HEAL Project, a health education group, and host monthly talks by people working in science and medicine.</p>
              <ul className="team">{team.map(([n, r]) => <li key={n}><b>{n}</b> {r}</li>)}</ul>
            </div>
          </div>
          <div className="help">
            <h2>Help someone else get started</h2>
            {roles.map(r => (
              <a key={r.name} href={r.href} {...out}>
                <span className="say">{r.say}</span><span className="do">{r.name}</span><span className="body">{r.body}</span>
              </a>
            ))}
          </div>
        </section>

        <section id="questions" className="faq on-pale" data-ground="pale">
          <div>
            <h2>Good questions</h2>
            <aside>
              <h3>For parents</h3>
              <p>Sessions are online, and most mentors are students themselves. Before the first one, it’s fine to ask us who will be on the call, how messages work and whether you can sit in.</p>
              <p><a href={links.email}>{email}</a></p>
            </aside>
            <div className="spot" data-spot="curl" aria-hidden="true" />
          </div>
          <div className="list">{faqs.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
        </section>

        <section id="ask" className="ask on-pink" data-ground="pink">
          <div className="spot" data-spot="end" {...endSpin} aria-hidden="true" />
          <div className="words">
            <h2><label htmlFor="q">What do you want to find out?</label></h2>
            <textarea id="q" ref={field} rows={1} value={question} maxLength={70} autoComplete="off" placeholder={SAMPLE} onChange={e => setQuestion(e.target.value.replace(/\s*\n\s*/g, ' '))} aria-describedby="q-note" />
            <p id="q-note">Your question goes on the sticker and stays on this screen. Nothing is saved or sent.</p>
            <div className="row">
              <a className="btn" href={links.student} {...out}>Apply as a student</a>
              {question.trim() && <button className="more" onClick={copy}>{copied ? 'Copied' : 'Copy it for the form'}</button>}
            </div>
          </div>
        </section>
      </main>

      <footer className="on-green" data-ground="green">
        <p className="big"><a href={links.email}>{email}</a></p>
        <ul>
          <li><a href={links.instagram} {...out}>Instagram</a></li>
          <li><a href={links.blog} {...out}>Research blog</a></li>
          <li><a href="notes.html">Privacy and credits</a></li>
        </ul>
        <p>© 2026 Project MARS, Medical Association of Research and Science</p>
      </footer>
    </>
  );
}
