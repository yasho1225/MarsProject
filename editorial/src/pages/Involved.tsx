import { useRef } from 'react';
import { links, roles } from '../content';
import { gsap, useMotion } from '../motion';
import { Apply, Comma } from '../parts';

const grounds = ['butter', 'white', 'ox'];

export function Involved() {
  const ref = useRef<HTMLDivElement>(null);
  // Each role's mark swings as its section passes, so the three sit at different angles.
  useMotion(ref, root => {
    root.querySelectorAll('.role').forEach((section, i) => {
      gsap.fromTo(section.querySelector(':scope > .comma'), { rotate: i ? -28 : 0 }, { rotate: 28, ease: 'none', scrollTrigger: { trigger: section, start: i ? 'top bottom' : 'top top', end: 'bottom top', scrub: 0.6 } });
    });
  });
  return (
    <div ref={ref}>
      {roles.map((r, i) => (
        <section className="role" id={r.id} key={r.id} data-ground={grounds[i]}>
          <Comma />
          {i === 0 && <h1>Three ways to help run Project MARS</h1>}
          <h2>{r.name}</h2>
          <div>
            <p className="lead">{r.body}</p>
            <p><strong>Who can apply:</strong> {r.who.charAt(0).toLowerCase() + r.who.slice(1)}.</p>
            <Apply href={r.href} invert={grounds[i] === 'ox'}>{r.cta}</Apply>
          </div>
        </section>
      ))}
      <section className="partner" data-ground="butter">
        <h2>Working together</h2>
        <div><h3>The HEAL Project</h3><p>Project MARS partners with the Health Education Access League, a student-led group that offers teens free health and STEM resources.</p></div>
        <div><h3>Schools, groups and speakers</h3><p>To suggest a partnership, a guest talk or something else, email <a href={links.email}>med.assoc.research.science@gmail.com</a>.</p></div>
      </section>
    </div>
  );
}
