// Checks the built page: facts, links, structure, contrast, and that nothing loads from another site.
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
const dist = new URL('../dist/', import.meta.url), html = await readFile(new URL('index.html', dist), 'utf8');
assert.equal(html.match(/<h1[ >]/g)?.length, 1); assert.equal(html.match(/<h2[ >]/g)?.length, 5); assert.doesNotMatch(html, /<!--app-->/);
for (const [, u] of html.matchAll(/(?:src|<link [^>]*href)="([^"]+)"/g)) { assert.doesNotMatch(u, /^https?:/); assert.ok(existsSync(new URL(u, dist)), u); }
for (const [, h] of html.matchAll(/<a [^>]*href="([^"]+)"/g)) assert.ok(h[0] === '#' ? html.includes(`id="${h.slice(1)}"`) : /^(https:|mailto:)/.test(h), h);
for (const fact of ['high school students', 'free mentor', 'one-on-one</span> sessions', '$0', 'don’t need experience', '6 to 8 weeks', 'Journals decide', 'If you’re accepted', '150', '32 states', 'haven’t checked their numbers', 'not the <a']) assert.ok(html.includes(fact), fact);
const lum = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255).map(v => v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4).reduce((s, v, i) => s + v * [.2126, .7152, .0722][i], 0);
for (const c of ['#fdd4bd', '#f37f94', '#afd472']) { const r = (lum(c) + .05) / (lum('#111314') + .05); assert.ok(r >= 4.5); console.log('#111314 on', c, r.toFixed(1) + ':1'); }
console.log('All checks passed.');
