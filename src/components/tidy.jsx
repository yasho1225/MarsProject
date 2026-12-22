/** Keeps "one-on-one" from splitting across lines. */
export const tidy = text => text.split(/(one-on-one)/i).map((s, i) => (i % 2 ? <span key={i} className="nowrap">{s}</span> : s));
