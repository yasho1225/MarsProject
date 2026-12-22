import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import assert from 'node:assert/strict';
import { routes } from '../src/routes.js';
import { faqs, fields, links, steps, tracks } from '../src/content.js';

const root = new URL('..', import.meta.url).pathname, dist = join(root, 'dist');
const pages = Object.fromEntries(routes.map(r => [r.file, readFileSync(join(dist, r.file), 'utf8')]));
const text = Object.values(pages).join('\n').replace(/<!--.*?-->/g, '').replace(/<span class="nowrap">(.*?)<\/span>/g, '$1').replace(/<\/?(b|em)>/g, '').replace(/&amp;/g, '&').replace(/&#x27;/g, "'");

// Every page: protections, one h1, and local links that resolve (including #targets).
for (const [file, html] of Object.entries(pages)) {
  assert(html.includes('noindex') && html.includes('no-referrer') && html.includes("form-action 'none'"), 'Missing privacy protections: ' + file);
  assert.equal(html.match(/<h1[ >]/g)?.length, 1, 'Expected one h1: ' + file);
  for (const [, ref] of html.matchAll(/(?:href|src)="((?!https?:|mailto:)[^"]+)"/g)) {
    const [path, hash] = ref.split('#');
    assert(!path || existsSync(join(dist, path)), `${file}: missing ${ref}`);
    if (hash) assert((pages[path || file] || '').includes(`id="${hash}"`), `${file}: no target for ${ref}`);
  }
  for (const [tag] of html.matchAll(/<img[^>]*>/g)) assert(/ alt="/.test(tag), 'Image without alt: ' + tag);
}
// Client content must be present in the static HTML, word for word.
const must = [...tracks.flatMap(t => [t.name, t.type, t.title, t.desc, ...t.outcomes]), ...steps.flatMap(s => [s.word, s.title, s.desc, s.note]), ...fields.flatMap(f => f.slice(0, 2)), ...faqs.flat(), '150+', 'states impacted', '40+', 'not independently verified', 'Not the official MARS website', 'No prior research experience required.'];
for (const s of must) assert(text.includes(s), 'Client content missing: ' + s);
for (const [k, url] of Object.entries(links)) assert(text.includes(url), 'Destination missing: ' + k);
assert(!text.includes('docs.google.com/forms'), 'No direct application-data forms in private preview');
// No custom data handling in our own source.
const walk = d => readdirSync(d).flatMap(f => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : [p]; });
const src = walk(join(root, 'src'));
for (const f of src.filter(f => /\.jsx?$/.test(f))) assert(!/(localStorage|sessionStorage|document\.cookie|fetch\(|XMLHttpRequest)/.test(readFileSync(f, 'utf8')), 'Unexpected data handling: ' + f);
// Every shipped image has a provenance entry.
const credits = readFileSync(join(dist, 'assets/research-archive-credit.txt'), 'utf8');
for (const f of readdirSync(join(dist, 'img'))) assert(credits.includes(f.replace(/-s?\.webp$|\.webp$|-s\.webp$/, '').replace(/-s$/, '')), 'Uncredited image: ' + f);
for (const f of ['licenses/react.txt', 'licenses/lenis.txt', 'licenses/motion.txt', 'licenses/react-bits.txt', 'fonts/stix-two-text-OFL.txt', 'fonts/hanken-grotesk-OFL.txt', 'fonts/mynerve-OFL.txt']) assert(existsSync(join(dist, f)), 'Missing license: ' + f);

// Contrast of ink and accent on every ground.
const css = src.filter(f => f.endsWith('.css')).map(f => readFileSync(f, 'utf8')).join('\n');
const lum = h => { const c = h.slice(1).match(/../g).map(x => parseInt(x, 16) / 255).map(v => v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4); return .2126 * c[0] + .7152 * c[1] + .0722 * c[2]; };
for (const [, name, bg, fg, hot] of css.matchAll(/^\.t-(\w+) \{ --bg: var\(--(\w+)\); --fg: (#\w{6}); --hot: (#\w{6})/gm)) {
  const ground = css.match(new RegExp(`--${bg}: (#\\w{6})`))[1];
  for (const c of [fg, hot]) { const [a, b] = [lum(ground), lum(c)].sort((x, y) => y - x), r = (a + .05) / (b + .05); assert(r >= 4.5, `${name}: ${c} on ${ground} is ${r.toFixed(2)}:1`); console.log(`${name} ${c} ${r.toFixed(1)}:1`); }
}
assert(!/transition:\s*all/.test(css), 'Unbounded transition');
assert(css.includes('prefers-reduced-motion'), 'Missing reduced-motion handling');
console.log('All checks passed.');
