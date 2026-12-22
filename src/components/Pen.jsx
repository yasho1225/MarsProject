/* The mentor's pen. Every mark is decoration on readable text, so the drawings are hidden from assistive technology. */
const paths = {
  under: ['0 0 200 14', 'M2 7C38 3 84 8 122 5S186 3 198 6C160 7 118 9 74 12'],
  strike: ['0 0 200 24', 'M2 13C46 7 128 15 198 8M194 15C138 12 66 19 10 17'],
  ring: ['0 0 200 80', 'M148 9C96-2 14 8 7 40C2 72 70 78 118 75C170 72 198 56 194 34C190 12 138 3 80 11']
};
export const Mark = ({ kind = 'under', at = 0, as: Tag = 'span', children }) => <Tag className={`mark mark-${kind}`} style={{ '--at': `${at}s` }}>
  {children}<svg viewBox={paths[kind][0]} preserveAspectRatio="none" aria-hidden="true"><path d={paths[kind][1]} pathLength="1" /></svg>
</Tag>;

/** Handwriting. `at` is when it starts, in seconds after its group comes into view. */
export const Note = ({ at = 0, className = '', as: Tag = 'span', children }) => <Tag className={`note ${className}`} style={{ '--at': `${at}s` }}>{children}</Tag>;

const arrows = {
  down: ['0 0 60 80', 'M46 4C50 34 38 58 12 72M30 74L11 73L15 54'],
  left: ['0 0 90 50', 'M86 8C64 40 36 42 8 30M24 44L7 30L25 20'],
  up: ['0 0 60 80', 'M48 76C52 46 40 22 14 9M32 7L13 8L17 27']
};
export const Arrow = ({ to = 'down', at = 0, className = '' }) => <svg className={`arrow ${className}`} style={{ '--at': `${at}s` }} viewBox={arrows[to][0]} aria-hidden="true"><path d={arrows[to][1]} pathLength="1" /></svg>;
/** A loose circle drawn over a picture. */
export const Loop = ({ at = 0, className = '' }) => <svg className={`arrow ${className}`} style={{ '--at': `${at}s` }} viewBox={paths.ring[0]} preserveAspectRatio="none" aria-hidden="true"><path d={paths.ring[1]} pathLength="1" /></svg>;
