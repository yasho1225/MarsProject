import { Form, Out } from '../Layout.jsx';
import { Picture } from '../Picture.jsx';
import { email, faqs, links, roles, steps } from '../content.js';

const [lead, ...rest] = roles;

export default function Join() {
  return (
    <>
      <section className="apply" aria-labelledby="apply-title">
        <div className="apply-text">
          <h1 id="apply-title">Apply with a question, or just an interest</h1>
          <p className="lead">For students in grades 9 to 12. One-on-one mentoring is free.</p>
          <ol>{steps.map(([a, b]) => <li key={a}><b>{a}</b> {b}</li>)}</ol>
          <Form href={links.student}>Fill in the student form</Form>
          <p>No closing date or matching time is published. If you’re working toward a fair, <a href={links.email}>write first</a>.</p>
        </div>
        <Picture name="clipboard" eager />
      </section>
      <section className="faq" id="faq" aria-labelledby="faq-title">
        <h2 id="faq-title">Questions about joining</h2>
        <div>
          {faqs.map(([q, a, list], i) => <details key={q} open={i === 0} id={i === 0 ? 'parents' : undefined}><summary>{q}</summary><p>{a}{/safety/.test(q) && <> Start with the <Out href={links.rules}>ISEF rules for all projects</Out>.</>}</p>{list && <><ul>{list.map(x => <li key={x}>{x}</li>)}</ul><p><a href={`${links.email}?subject=${encodeURIComponent('Questions from a parent')}&body=${encodeURIComponent(list.join('\n\n'))}`}>Email these questions</a> to {email}</p></>}</details>)}
          <p className="faq-more">Something else? Write to <a href={links.email}>{email}</a>.</p>
        </div>
      </section>
      <section className="roles dark" id="roles" aria-labelledby="roles-title">
        <h2 id="roles-title">Other ways to help</h2>
        <div>
          <article id={lead.id} className="role-lead">
            <h3>{lead.name}</h3>
            <div><p>{lead.body}</p><Form href={lead.href}>{lead.cta}</Form></div>
          </article>
          <ul>
            {rest.map(r => <li key={r.id} id={r.id}><h3>{r.name}</h3><p>{r.body} <Out href={r.href}>{r.cta}</Out></p></li>)}
          </ul>
        </div>
      </section>
    </>
  );
}
