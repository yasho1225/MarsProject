import { useRef } from 'react';
import { Form, Out } from '../Layout.jsx';
import { Picture } from '../Picture.jsx';
import { PageHead, Section, Steps } from '../Section.jsx';
import { useWidening } from '../motion.js';
import { email, faqs, links, roles, steps } from '../content.js';

function Deadline() {
  const ref = useRef(null);
  useWidening(ref, '.huge');
  return <section className="sec red" ref={ref} aria-label="48 hours"><p className="huge">48 hours</p><p className="lead">That’s how long you have to answer the email that matches you with a mentor. Check your spam folder too.</p></section>;
}

export default function Join() {
  return (
    <>
      <PageHead title="Apply" lead={<>For students in grades 9 to 12. <span className="keep">One-on-one</span> mentoring is free.</>} jump={[['steps', 'How it works'], ['faq', 'Questions'], ['roles', 'Other ways to help']]} picture={<Picture name="clipboard" eager />}>
        <Form href={links.student}>Fill in the student form</Form>
      </PageHead>
      <Section id="steps" title="How it works" tone="paper">
        <Steps steps={steps.map(([a, b], i) => [a, i === 2 ? 'Miss it and your place goes to someone else.' : b])} />
        <p className="after-steps">Working toward a science fair? <a href={links.email}>Ask about timing first</a>.</p>
      </Section>
      <Deadline />
      <Section id="faq" title="Questions">
        <div className="faq">
          {faqs.map(([q, a, list], i) => <details key={q} open={i === 0} id={i === 0 ? 'parents' : undefined}><summary>{q}</summary><p>{a}{/safety/.test(q) && <> Start with the <Out href={links.rules}>ISEF rules for all projects</Out>.</>}</p>{list && <><ul>{list.map(x => <li key={x}>{x}</li>)}</ul><p><a href={`${links.email}?subject=${encodeURIComponent('Questions from a parent')}&body=${encodeURIComponent(list.join('\n\n'))}`}>Email these questions</a> to <span className="mail">{email}</span></p></>}</details>)}
        </div>
        <p className="after-steps">Something else? Write to <a href={links.email}>{email}</a>.</p>
      </Section>
      <Section id="roles" title="Other ways to help" tone="ink">
        <ul className="list">
          {roles.map(r => <li key={r.id} id={r.id}><h3>{r.name}</h3><div><p>{r.body}</p><p><Out href={r.href}>{r.cta}</Out></p></div></li>)}
        </ul>
      </Section>
    </>
  );
}
