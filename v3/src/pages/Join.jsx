import { Form, Out } from '../Layout.jsx';
import { Picture } from '../Picture.jsx';
import { PageHead, Section, Steps } from '../Section.jsx';
import { email, faqs, links, roles, steps } from '../content.js';

export default function Join() {
  return (
    <>
      <PageHead title="Apply" lead="For students in grades 9 to 12. One-on-one mentoring is free. Come with a question, or just an interest." jump={[['steps', 'How it works'], ['faq', 'Questions'], ['roles', 'Other ways to help']]} picture={<Picture name="clipboard" eager />}>
        <Form href={links.student}>Fill in the student form</Form>
      </PageHead>
      <Section id="steps" title="How it works" tone="paper">
        <Steps steps={steps} />
        <p className="after-steps">No closing date or matching time is published. If you’re working toward a fair, <a href={links.email}>write first</a>.</p>
      </Section>
      <Section id="faq" title="Questions">
        <div className="faq">
          {faqs.map(([q, a, list], i) => <details key={q} open={i === 0} id={i === 0 ? 'parents' : undefined}><summary>{q}</summary><p>{a}{/safety/.test(q) && <> Start with the <Out href={links.rules}>ISEF rules for all projects</Out>.</>}</p>{list && <><ul>{list.map(x => <li key={x}>{x}</li>)}</ul><p><a href={`${links.email}?subject=${encodeURIComponent('Questions from a parent')}&body=${encodeURIComponent(list.join('\n\n'))}`}>Email these questions</a> to {email}</p></>}</details>)}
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
