// Checks the built pages: structure, links, facts, contrast and that nothing loads from another site.
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { readFile, readdir } from 'node:fs/promises';
const dist = new URL('../dist/', import.meta.url), files = (await readdir(dist)).filter(f => f.endsWith('.html')), pages = {};
for (const f of files) pages[f] = await readFile(new URL(f, dist), 'utf8');
assert.equal(files.length, 2);
for (const [f, html] of Object.entries(pages)) {
  assert.equal(html.match(/<h1[ >]/g)?.length, 1, f + ': one h1'); assert.match(html, /<html lang="en">/); assert.match(html, /<title>[^<]{8,}<\/title>/); assert.doesNotMatch(html, /<!--(title|desc|app)-->/);
  for (const img of html.match(/<img [^>]*>/g) ?? []) assert.match(img, /alt="/, f + ': alt text');
  for (const [, url] of html.matchAll(/(?:src|srcset|<image [^>]*href)="([^"]+)"/g)) for (const u of url.split(',').map(s => s.trim().split(' ')[0])) { assert.doesNotMatch(u, /^https?:/, 'outside file: ' + u); assert.ok(existsSync(new URL(u, dist)), f + ': missing ' + u); }
  for (const [, href] of html.matchAll(/<a [^>]*href="([^"]+)"/g)) {
    if (/^(https:|mailto:)/.test(href)) continue;
    const [file, hash] = href.split('#'); const target = pages[file || f]; assert.ok(target, f + ': broken link ' + href); if (hash) assert.ok(target.includes(`id="${hash}"`), f + ': no target ' + href);
  }
}
for (const fact of ['High school students can do real research', '>free<', 'one-on-one', 'don’t need any experience', '150', '32', 'They say more than 150', 'not the official Project MARS website']) assert.ok(pages['index.html'].includes(fact), fact);
assert.ok(pages['index.html'].includes('isn’t guaranteed')); assert.ok(pages['credits.html'].includes('CC0'));
const lum = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255).map(v => v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4).reduce((s, v, i) => s + v * [.2126, .7152, .0722][i], 0);
for (const [a, b] of [['#064f6e', '#ffffff'], ['#064f6e', '#f8ed43'], ['#8c4c62', '#ffffff']]) { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p), r = (x + .05) / (y + .05); assert.ok(r >= 4.5, a + b); console.log(a, 'on', b, r.toFixed(1) + ':1'); }
console.log('All checks passed.');
