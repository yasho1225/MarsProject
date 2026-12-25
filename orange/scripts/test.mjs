// Checks the built page: facts, links, files. Run after `npm run build`.
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
const dist = new URL('../dist/', import.meta.url);
const html = readFileSync(new URL('index.html', dist), 'utf8');
const text = html.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<[^>]+>/g, ' ').replace(/&#x27;/g, "'");
for (const must of ['Do real research', 'grades 9 to 12', 'free research mentor', '48 hours', 'Introduction to Research', 'Science Fair', 'High School Journals', '501(c)(3)', 'Cumming, Georgia', '150 researchers', '40 recruitment hubs', '32 states', 'For parents', 'isn’t guaranteed'])
  assert.ok(text.includes(must), `missing: ${must}`);
const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]));
for (const [, href] of html.matchAll(/href="([^"]+)"/g)) {
  if (href.startsWith('#')) assert.ok(ids.has(href.slice(1)), `no target for ${href}`);
  else if (!/^(https:|mailto:|data:)/.test(href)) assert.ok(existsSync(new URL(href.replace(/^\.\//, ''), dist)), `missing file ${href}`);
}
assert.equal((html.match(/<h1/g) || []).length, 1);
for (const a of html.matchAll(/<a [^>]*target="_blank"[^>]*>/g)) assert.match(a[0], /noopener/);
for (const t of ['rind.webp', 'rind-n.webp', 'segment.webp', 'slice.webp']) assert.ok(readdirSync(new URL('tex/', dist)).includes(t), t);
console.log('ok');
