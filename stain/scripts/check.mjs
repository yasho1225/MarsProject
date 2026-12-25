// After a build: every page exists, inner links land somewhere, and outside links are the expected ones.
import { readFile, access } from 'node:fs/promises';
import assert from 'node:assert/strict';
const files = ['index', 'programs', 'mentors', 'about', 'volunteer', 'questions', 'notes'].map(f => `${f}.html`);
const html = Object.fromEntries(await Promise.all(files.map(async f => [f, await readFile(`dist/${f}`, 'utf8')])));
let links = 0;
for (const [file, text] of Object.entries(html)) {
  assert.equal(text.match(/<h1/g)?.length, 1, `${file}: one h1`);
  assert.doesNotMatch(text, /<!--(title|app|vars|page|label)-->/, `${file}: filled in`);
  for (const [, href] of text.matchAll(/<a [^>]*href="([^"]+)"/g)) {
    links++;
    if (href.startsWith('mailto:')) { assert.match(href, /@gmail\.com$/); continue; }
    if (href.startsWith('https:')) { assert.match(href, /^https:\/\/(docs\.google\.com\/forms\/|144234\.github\.io\/|www\.instagram\.com\/|www\.societyforscience\.org\/|gitlab\.com\/scikit-image\/)/); continue; }
    const [path, hash] = href.split('#');
    if (path && !html[path]) await access(`dist/${path}`);
    if (hash) assert.ok(html[path || file].includes(`id="${hash}"`), `${file}: ${href}`);
  }
}
console.log(`${files.length} pages and ${links} links checked`);
