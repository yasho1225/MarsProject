import { Apply, Out } from '../Layout.jsx';
import { Picture } from '../Picture.jsx';
import { PageHead, Rows, Section } from '../Section.jsx';
import { links, programs } from '../content.js';

export default function Programs() {
  return (
    <>
      <PageHead title="Programs" lead="There are three, all online, and every one comes with a mentor. If you’ve never done research, start with the first." className="head-plain" jump={[...programs.map(p => [p.id, p.name]), ['work', 'How you’ll work']]} />
      {programs.map((p, i) => (
        <Section key={p.id} id={p.id} title={p.name} className="program" tone={i % 2 ? 'ground' : 'paper'} aside={<Picture name={p.picture} eager={!i} />}>
          <p className="lead">{p.lead}</p>
          <Rows rows={[
            ['You work on', <ul key="learn">{p.learn.map(x => <li key={x}>{x}</li>)}</ul>],
            ['You finish with', p.finish],
            ['Time', p.time || <span key="time">Length varies. <a className="keep" href={links.email}>Ask how long it runs</a></span>],
            ...(p.id === 'journal' ? [['Examples', <Out key="blog" href={links.blog}>The Project MARS research blog</Out>]] : [])
          ]} />
        </Section>
      ))}
      <Section id="work" title="How you’ll work" tone="ink">
        <Rows rows={[
          ['One-on-one', 'You and a mentor meet online and work on your project, free.'],
          ['Research pods', <span key="pods">A small group with similar interests works on one project, usually a literature review or existing data. Pods open in cycles, and the <Out href={links.student}>student form</Out> shows whether one is open. <a href={links.email}>Ask whether pods are free</a>.</span>],
          ['Monthly talks', 'People working in science and medicine speak live online, and you can send them questions in advance.']
        ]} />
        <Apply />
      </Section>
    </>
  );
}
