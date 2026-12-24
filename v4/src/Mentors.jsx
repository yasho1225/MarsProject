import { useEffect, useRef, useState } from 'react';
import { groups } from './content.js';
import { useTallest } from './motion.js';
import Stack from './react-bits/Stack.jsx';

const mentors = groups.flatMap(g => g.people);
const cards = mentors.map(m => (
  <div className="card" key={m.name}>
    <h3>{m.name}</h3>
    <p className="card-field">{m.field}</p>
    <p>{m.body}</p>
  </div>
));

/** Pick a name and that card comes to the top, or swipe through the pile. */
export default function Mentors({ asked }) {
  const [front, setFront] = useState(0);
  const deck = useRef(null);
  // Dealt a moment after the jump, so the card lands while you are looking at the pile.
  useEffect(() => {
    if (!asked) return;
    const wait = setTimeout(() => setFront(mentors.findIndex(m => m.name === asked.name)), 900);
    return () => clearTimeout(wait);
  }, [asked]);
  // The pile is as tall as its longest card, at any width and text size.
  useTallest(deck, '.card');
  // On a phone the names sit under the cards, so a picked card is brought back into view.
  const pick = i => { setFront(i); deck.current.scrollIntoView({ block: 'nearest' }); };
  return (
    <div className="mentors">
      <div className="names">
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
      <div className="deck" ref={deck}>
        <Stack cards={cards} front={front} onChange={setFront} label="Mentor cards. Use the left and right arrow keys to change card." layout="pile" visible={4} spread={.32} depth={0} radius={6} shadow={false} tilt={10} threshold={70} />
      </div>
    </div>
  );
}
