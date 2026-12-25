import { useEffect, useRef, useState } from 'react';
import { links, programs, weeks } from '../content';
import { Top } from '../parts';

function Weeks() {
  const [track, setTrack] = useState<'fair' | 'journal'>('fair');
  const [now, setNow] = useState(0);
  const list = useRef<HTMLOListElement>(null);

  // The week nearest the middle of the screen sets the big numeral.
  useEffect(() => {
    const items = [...list.current!.children];
    const seen = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) setNow(items.indexOf(e.target)); });
    }, { rootMargin: '-46% 0px -53% 0px' });
    items.forEach(i => seen.observe(i));
    return () => seen.disconnect();
  }, [track]);

  return (
    <section className="weeks" id="weeks" data-ground="ox">
      <div className="weeks-side">
        <h2>What happens each week</h2>
        <div className="switch" role="group" aria-label="Choose a program">
          <button type="button" aria-pressed={track === 'fair'} onClick={() => setTrack('fair')}>Science Fair</button>
          <button type="button" aria-pressed={track === 'journal'} onClick={() => setTrack('journal')}>High School Journals</button>
        </div>
        <div className="numeral" aria-hidden="true"><div style={{ transform: `translateY(${(-100 / 7) * now}%)` }}>{weeks.fair.map(w => <span key={w.n}>{w.n}</span>)}</div></div>
      </div>
      <ol ref={list} key={track}>
        {weeks[track].map((w, i) => (
          <li key={w.n} className={i === now ? 'now' : ''}>
            <h3><span className="wk"><i>Week </i>{w.n}</span> {w.title}</h3>
            <p>{w.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function Programs() {
  return (
    <>
      <Top marks={3} lines={['Three programs,', 'all online,', 'all with a mentor']}>You don’t have to take them in order. If you’re not sure which one fits, say so on the form.</Top>
      <section className="detail" data-ground="white">
        {programs.map(p => (
          <article key={p.id} id={p.id}>
            <h2>{p.name}</h2>
            <div className="detail-text">
              <p className="lead">{p.what}</p>
              <p>{p.topics}</p>
            </div>
            <dl>
              <div><dt>Choose it if</dt><dd>{p.when}</dd></div>
              <div><dt>You finish with</dt><dd>{p.finish}</dd></div>
              <div><dt>Length</dt><dd>{p.length}</dd></div>
              <div><dt className="sr">Next step</dt><dd><a className="link" href={links.student}>Apply for {p.name}</a></dd></div>
            </dl>
          </article>
        ))}
      </section>
      <Weeks />
      <section className="every" data-ground="butter">
        <h2>Whichever you choose</h2>
        <div><h3>Your own mentor, or a small group</h3><p>One-on-one sessions are free. Small groups, called research pods, share one project and usually work from published papers or existing data.</p></div>
        <div><h3>Guest speakers</h3><p>People who work in science and medicine speak online each month. You can send questions ahead, and recordings go up on social media.</p></div>
        <div><h3>A place to publish</h3><p>Strong work may appear in the Project MARS online journal. Outside journals and science fairs make their own decisions.</p></div>
      </section>
    </>
  );
}
