import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import assert from 'node:assert/strict';
import { routes } from '../src/routes.js';
import { facts, faqs, links, mentors, programs, questions, roles, steps } from '../src/content.js';
import { COUNT, figures } from '../src/figures.js';

const root = new URL('..', import.meta.url).pathname, dist = join(root, 'dist');
const pages = Object.fromEntries(routes.map(r => [r.file, readFileSync(join(dist, r.file), 'utf8')]));
const text = Object.values(pages).join('\n').replace(/<!--.*?-->/g, '').replace(/<\/?b>/g, '').replace(/&amp;/g, '&').replace(/<!-- -->/g, '').replace(/&#x27;/g, "'");

// Every page: protections, one h1, and local links that resolve (including #targets).
for (const [file, html] of Object.entries(pages)) {
  assert(html.includes('noindex') && html.includes('no-referrer') && html.includes("form-action 'none'"), 'Missing privacy protections: ' + file);
  assert.equal(html.match(/<h1[ >]/g)?.length, 1, 'Expected one h1: ' + file);
  for (const [, ref] of html.matchAll(/(?:href|src)="((?!https?:|mailto:)[^"]+)"/g)) {
    const [path, hash] = ref.split('#');
    assert(!path || existsSync(join(dist, path)), `${file}: missing ${ref}`);
    if (hash) assert((pages[path || file] || '').includes(`id="${hash}"`), `${file}: no target for ${ref}`);
  }
}
// All content is in the static HTML, and every destination is linked.
const must = [...programs.flatMap(p => [p.name, p.short, p.lead, p.finish, p.time || '', ...p.learn]), ...steps.flat(), ...facts.flat(), ...faqs.flat(2), ...mentors.flatMap(m => [m.name, m.field, m.body]), ...questions.flatMap(q => [q.ask, q.body]), ...roles.flatMap(r => [r.name, r.body]), 'not independently verified', 'not the official Project MARS website'];
for (const s of must) assert(text.includes(s), 'Content missing: ' + s);
for (const [k, url] of Object.entries(links)) assert(text.includes(url), 'Destination missing: ' + k);

// Every figure uses exactly the 150 dots, at any size.
for (const [name, f] of Object.entries(figures)) for (const [w, h] of [[1280, 380], [620, 520], [350, 354], [390, 600], [2400, 900]]) {
  const dots = f.layout(w, h);
  assert.equal(dots.length, COUNT, `${name} has ${dots.length} dots at ${w}x${h}`);
  assert(dots.every((p, i) => [p.x, p.y, p.r, ...f.drift(p, i, 1)].every(Number.isFinite) && p.r > 0), `${name} has a bad dot at ${w}x${h}`);
}
const walk = d => readdirSync(d).flatMap(f => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : [p]; });
const src = walk(join(root, 'src'));
for (const f of src.filter(f => /\.jsx?$/.test(f))) assert(!/(localStorage|sessionStorage|document\.cookie|fetch\(|XMLHttpRequest)/.test(readFileSync(f, 'utf8')), 'Unexpected data handling: ' + f);
for (const f of ['licenses/react.txt', 'licenses/lenis.txt', 'licenses/react-bits.txt', 'fonts/special-gothic-OFL.txt']) assert(existsSync(join(dist, f)), 'Missing license: ' + f);

// Contrast, including text dimmed over the ground.
const css = readFileSync(join(root, 'src/styles/index.css'), 'utf8');
const rgb = n => css.match(new RegExp(`--${n}: (#\\w{6})`))[1].slice(1).match(/../g).map(x => parseInt(x, 16));
const lum = c => { const [r, g, b] = c.map(v => (v /= 255) <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4); return .2126 * r + .7152 * g + .0722 * b; };
const over = (a, b, o) => a.map((v, i) => v * o + b[i] * (1 - o));
for (const [fg, bg, o = 1] of [['ink', 'ground'], ['ink', 'ground', .7], ['ground', 'ink'], ['paper', 'ink'], ['paper', 'red']]) {
  const [a, b] = [lum(over(rgb(fg), rgb(bg), o)), lum(rgb(bg))].sort((x, y) => y - x), r = (a + .05) / (b + .05);
  assert(r >= 4.5, `${fg} on ${bg} is ${r.toFixed(2)}:1`); console.log(`${fg}${o < 1 ? ' at ' + o * 100 + '%' : ''} on ${bg} ${r.toFixed(1)}:1`);
}
assert(!/transition:\s*all/.test(css), 'Unbounded transition');
assert(css.includes('prefers-reduced-motion'), 'Missing reduced-motion handling');
console.log('All checks passed.');
