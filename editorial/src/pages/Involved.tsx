import { links, roles } from '../content';
import { Apply, Top } from '../parts';

export function Involved() {
  return (
    <>
      <Top lines={['Mentor a student,', 'start a chapter,', 'spread the word']}>Project MARS runs on volunteers. Each role has its own short application.</Top>
      <section className="roles" data-ground="white">
        {roles.map(r => (
          <article key={r.id} id={r.id}>
            <h2>{r.name}</h2>
            <div>
              <p className="lead">{r.body}</p>
              <p><strong>Who can apply:</strong> {r.who.charAt(0).toLowerCase() + r.who.slice(1)}.</p>
              <Apply href={r.href}>{r.cta}</Apply>
            </div>
          </article>
        ))}
      </section>
      <section className="partner" data-ground="butter">
        <h2>Working together</h2>
        <div><h3>The HEAL Project</h3><p>Project MARS partners with the Health Education Access League, a student-led group that offers teens free health and STEM resources.</p></div>
        <div><h3>Schools, groups and speakers</h3><p>To suggest a partnership, a guest talk or something else, email <a href={links.email}>med.assoc.research.science@gmail.com</a>.</p></div>
      </section>
    </>
  );
}
