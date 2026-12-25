// Builds the browser files once, then writes every page as finished HTML.
import { build } from 'vite';
import { readFile, writeFile, rm } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';

await build({ logLevel: 'warn' });
await build({ logLevel: 'warn', build: { ssr: 'src/server.tsx', outDir: '.ssr', emptyOutDir: true, copyPublicDir: false } });
const { render, pages, stains } = await import(pathToFileURL(`${process.cwd()}/.ssr/server.js`));
const shell = await readFile('dist/index.html', 'utf8');
const esc = s => s.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');
for (const [id, p] of Object.entries(pages)) {
  const s = stains[id];
  const fill = {
    title: esc(p.title), search: esc(p.search), description: esc(p.description), label: s.label, page: id, app: render(id),
    vars: `--paper:${s.paper};--ink:${s.ink};--label:${s.label};--soft:${s.soft};--sheath:${s.sheath}`
  };
  await writeFile(`dist/${p.file}`, shell.replace(/<!--(\w+)-->/g, (m, k) => fill[k] ?? m));
}
await rm('.ssr', { recursive: true });
console.log(`Wrote ${Object.keys(pages).length} pages to dist/`);
