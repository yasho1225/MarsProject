import { useRef } from 'react';
import { useSectionMotion } from './motion.js';
import SplitText from './react-bits/SplitText.jsx';

/** Every section on every page: its title on the left, its content on the right. On a phone the title sits on top. */
export function Section({ id, title, intro, tone = 'ground', className = '', aside, children }) {
  const ref = useRef(null);
  useSectionMotion(ref);
  return (
    <section ref={ref} id={id} className={`sec ${tone} ${className}`} aria-label={title}>
      <div className="sec-head">
        <SplitText tag="h2" text={title} splitType="words" mask delay={30} duration={.5} rootMargin="60px" textAlign="left" className="title" />
        {intro && <p>{intro}</p>}
        {aside}
      </div>
      <div className="sec-body">{children}</div>
    </section>
  );
}

/** The top of every inner page: what it is, one line about it, and what is on it. */
export function PageHead({ title, lead, jump, picture, className = '', children }) {
  return (
    <header className={`head${picture ? ' head-picture' : ''} ${className}`}>
      <div>
        <h1>{title}</h1>
        <p className="lead">{lead}</p>
        {children}
        {jump && <nav aria-label="On this page"><ul>{jump.map(([id, name]) => <li key={id}><a href={`#${id}`}>{name}</a></li>)}</ul></nav>}
      </div>
      {picture}
    </header>
  );
}

/** Label and value, one per row. */
export const Rows = ({ rows }) => <dl className="rows">{rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>;
export const Steps = ({ steps }) => <ol className="steps">{steps.map(([a, b]) => <li key={a}><h3>{a}</h3>{b && <p>{b}</p>}</li>)}</ol>;
