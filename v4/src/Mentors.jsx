import { useRef } from 'react';
import { groups } from './content.js';
import { useTallest } from './motion.js';
import Stack from './react-bits/Stack.jsx';

export const mentors = groups.flatMap(g => g.people);
const cards = mentors.map(m => (
  <div className="card" key={m.name}>
    <h3>{m.name}</h3>
    <p className="card-field">{m.field}</p>
    <p>{m.body}</p>
    <p className="hand">{m.ask}</p>
  </div>
));

/** Pick a name and that card comes to the top, or swipe through the pile. */
export default function Mentors({ front, setFront }) {
  const deck = useRef(null);
  // The pile is as tall as its longest card, at any width and text size.
  useTallest(deck, '.card');
  // On a phone the names sit under the cards, so a picked card is brought back into view.
  const pick = i => { setFront(i); deck.current.scrollIntoView({ block: 'nearest' }); };
  const step = e => {
    const by = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!by) return;
    const names = [...e.currentTarget.querySelectorAll('button')];
    const next = (names.indexOf(e.target) + by + names.length) % names.length;
    names[next].focus({ preventScroll: true });
    pick(next);
  };
  return (
    <div className="mentors">
      <div className="names" onKeyDown={step}>
        {groups.map(g => (
          <div key={g.id} role="group" aria-label={g.name}>
            <p>{g.name}</p>
            <ul>{g.people.map(m => {
              const i = mentors.indexOf(m);
              return <li key={m.name}><button type="button" aria-pressed={front === i} onClick={() => pick(i)}>{m.name}</button></li>;
            })}</ul>
          </div>
        ))}
      </div>
      <div className="pile"><div className="deck" ref={deck}>
        <Stack cards={cards} front={front} onChange={setFront} label="Mentor cards. Use the left and right arrow keys to change card." layout="pile" visible={4} spread={.32} depth={0} radius={6} shadow={false} tilt={10} threshold={70} />
      </div><a className="ask button" href="#form">Ask for {mentors[front].name}</a></div>
    </div>
  );
}
