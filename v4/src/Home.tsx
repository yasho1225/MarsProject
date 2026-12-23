import { useState, type ChangeEvent, type FormEvent } from 'react';
import { links, programs, questions } from './content';
import { usePen } from './motion';

/** A stroke of the mentor's pen. */
const Stroke = ({ d, time }: { d: string; time?: number }) => <path d={d} pathLength={1} data-time={time} />;

function Ask() {
  const [text, setText] = useState('');
  const write = (e: ChangeEvent<HTMLTextAreaElement>) => {
    const box = e.target;
    box.style.height = 'auto';
    box.style.height = `${box.scrollHeight}px`;
    setText(box.value);
  };
  const send = (e: FormEvent) => {
    e.preventDefault();
    location.href = `mailto:${links.email}?subject=${encodeURIComponent('My research question')}&body=${encodeURIComponent(text.trim())}`;
  };
  return (
    <form className="ask" action={`mailto:${links.email}`} onSubmit={send}>
      <label htmlFor="q">So, what’s your question?</label>
      <textarea id="q" rows={1} name="body" className="hand" value={text} onChange={write} placeholder="Why does…" onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); e.currentTarget.form?.requestSubmit(); } }} enterKeyHint="send" maxLength={200} autoComplete="off" required />
      <button type="submit" className={text.trim() ? 'mark' : undefined}>Email it to Project MARS</button>
      <p>This opens your own email app. Nothing you type is saved here.</p>
    </form>
  );
}

export default function Home() {
  const ref = usePen();
  return (
    <main id="main" ref={ref} tabIndex={-1}>
      <section className="claim">
        <h1>
          <span className="sr">High school students can do real research.</span>
          <span aria-hidden="true">High school students <span className="fix" data-pen="now">can’t<svg viewBox="0 0 200 60"><Stroke d="M4 36C50 25 118 38 197 21" time={0.35} /><Stroke d="M194 33C140 34 76 27 9 45" time={0.3} /><g className="can" transform="translate(-7 2) rotate(-3) scale(.86)"><Stroke d="M50-45C40-56 18-42 17-24C16-6 38-8 57-21" time={0.35} /><Stroke d="M91-45C74-54 58-36 61-21C64-7 82-21 91-43C88-28 88-13 100-15" time={0.35} /><Stroke d="M110-44C113-34 113-24 110-11C114-30 128-49 137-43C146-36 133-12 152-19" time={0.35} /></g></svg></span> do real research.</span>
        </h1>
        <div><p>Project MARS gives you a mentor who’s done it before. It’s free, <span className="nb">one-on-one</span> and online, and you don’t need any experience.</p>
        <p><a className="mark" href={links.apply}>Apply as a student</a></p></div>
      </section>

      <section className="try" id="how" aria-labelledby="try-title">
        <div className="photo">
          <svg viewBox="-50 424 1000 850" preserveAspectRatio="xMinYMid slice" role="img" aria-label="Real human cells under a microscope. Most are packed together. A few long, thin ones sit out at the edge.">
            <defs><linearGradient id="top" x2="0" y2="1"><stop offset=".268" stopColor="#000" /><stop offset=".315" stopColor="#000" stopOpacity="0" /></linearGradient><linearGradient id="fade"><stop offset="0" stopColor="#000" /><stop offset=".04" stopColor="#fff" /></linearGradient><mask id="soft"><rect width="1500" height="1582" fill="url(#fade)" /><rect width="1500" height="1582" fill="url(#top)" /></mask></defs>
            <image href="img/cells.webp" width="1500" height="1582" mask="url(#soft)" />
            <g className="pen">
              <g data-pen="#t1"><Stroke d="M70 572C8 580-18 690 8 790C32 880 120 935 168 905C205 880 150 800 118 730C96 676 98 590 48 578" time={0.9} /><Stroke d="M250 442C205 452 212 560 262 660C300 740 340 832 392 832C440 828 372 720 356 640C342 560 300 440 236 446" time={0.9} /></g>
              <g data-pen="#t2"><text className="hand" x="28" y="1010">so much</text><text className="hand" x="28" y="1072">room here</text><Stroke d="M196 968C216 960 226 944 232 924M218 934L233 922L242 938" time={0.4} /></g>
              <g data-pen="#t3"><Stroke d="M62 604L150 890" time={0.4} /><Stroke d="M44 610L80 598M132 896L168 884" time={0.3} /><Stroke d="M556 1012L652 884" time={0.4} /><Stroke d="M541 1000L571 1024M637 872L667 896" time={0.3} /></g>
            </g>
          </svg>
        </div>
        <div className="talk">
          <div className="intro"><h2 id="try-title">Try it. These are real human cells.</h2><p>Here’s how a first conversation might go.</p></div>
          <div className="turn" id="t1"><p>Why are some of them so long and skinny?</p><p className="note" data-pen=""><span className="hand">Hm. Where are</span> <span className="hand">the long ones?</span></p></div>
          <div className="turn" id="t2"><p>Out at the edge, where there’s more room.</p><p className="note" data-pen=""><span className="hand">Maybe. How could</span> <span className="hand">you find out?</span></p></div>
          <div className="turn" id="t3"><p>Measure them, and compare the edge with the middle?</p><p className="note" data-pen=""><span className="hand">Yes. That’s a</span> <span className="hand">research project.</span></p></div>
        </div>
      </section>

      <section className="plain">
        <p className="job">A mentor asks you <span className="under" data-pen="">the next question.<svg viewBox="0 0 300 14" preserveAspectRatio="none" aria-hidden="true"><Stroke d="M3 8C70 2 160 11 297 4" time={0.6} /></svg></span></p>
        <p>Tell Project MARS what you’re curious about. If you’re accepted, you’re matched with an experienced student researcher, one-on-one or in a small group, and you work on it together until it’s something you can show people. <a href={links.apply}>Apply here</a>.</p>
        <p className="who">High school students in Cumming, Georgia started this. They say more than 150 researchers in 32 states have taken part.</p>
      </section>

      <section className="programs" id="programs">
        <h2>Three ways to start</h2>
        {programs.map((p, i) => (
          <div className="program" key={p.name}>
            <h3>{i === 0 ? <span className="loop" data-pen="">{p.name}<svg viewBox="0 0 400 100" preserveAspectRatio="none" aria-hidden="true"><Stroke d="M300 9C190-4 40 6 12 40C-14 76 90 98 210 95C330 93 402 74 392 44C382 14 270 3 150 13" time={1} /></svg><span className="hand">new? start here</span></span> : p.name}</h3>
            <p>{p.text} <a href={links.apply}>Apply<span className="sr"> for {p.name}</span></a></p>
          </div>
        ))}
      </section>

      <section className="faq" id="questions">
        <h2>Things people ask</h2>
        <dl>{questions.map(([q, a]) => <div key={q}><dt>{q}</dt><dd>{q.startsWith('Does it cost') ? <>It’s <span className="ring">free<svg viewBox="0 0 120 70" preserveAspectRatio="none" aria-hidden="true"><Stroke d="M88 9C50 0 8 12 5 36C3 60 52 68 84 60C116 52 122 24 92 12C80 7 64 7 52 11" time={0.8} /></svg></span>. {a}</> : a}{q.startsWith('What if') && <> See the <a href={links.rules}>science fair rules</a>.</>}</dd></div>)}</dl>
      </section>

      <section className="end" id="join">
        <Ask />
        <ul>
          <li>Ready now? <a className="mark" href={links.apply}>Apply as a student</a></li>
          <li>Done research already? <a href={links.mentor}>Become a mentor</a></li>
          <li>Want this at your school? <a href={links.chapter}>Start a chapter</a></li>
        </ul>
      </section>
    </main>
  );
}
