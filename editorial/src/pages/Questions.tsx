import { faqs, links } from '../content';
import { Top } from '../parts';

export function Questions() {
  return (
    <>
      <Top question lines={['Questions', 'from students', 'and parents']}
        after={<nav className="jump" aria-label="On this page">{faqs.map(g => <a key={g.id} href={`#${g.id}`}>{g.title}</a>)}</nav>}>If yours isn’t here, email <a href={links.email}>med.assoc.research.science@gmail.com</a>.</Top>
      {faqs.map((group, i) => (
        <section className={`faq faq-${group.id}`} id={group.id} data-ground={i === 1 ? 'butter' : 'white'} key={group.id}>
          <h2>{group.title}</h2>
          <div>
            {group.items.map(f => (
              <article key={f.q}>
                <h3>{f.q}</h3>
                <div>
                  <p>{f.a}</p>
                  {f.list && <ul>{f.list.map(l => <li key={l}>{l}</li>)}</ul>}
                  {f.link && <p><a href={f.link[1]}>{f.link[0]}</a></p>}
                </div>
              </article>
            ))}
          </div>
        </section>
      ))}
    </>
  );
}
