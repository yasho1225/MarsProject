import { build } from 'vite';
import { readFileSync, readdirSync, writeFileSync, rmSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { html } from './html.mjs';

const root = resolve(import.meta.dirname, '..');
const dist = join(root, 'dist'), ssr = join(root, 'node_modules/.ssr');
await Promise.all([
  build({ root, logLevel: 'warn' }),
  build({ root, logLevel: 'warn', publicDir: false, build: { ssr: 'src/entry-server.jsx', outDir: ssr, emptyOutDir: true, manifest: false, rollupOptions: { input: 'src/entry-server.jsx' } }, ssr: { noExternal: true } })
]);
const manifest = JSON.parse(readFileSync(join(dist, '.vite/manifest.json'), 'utf8'));
rmSync(join(dist, '.vite'), { recursive: true });
const entry = manifest['src/entry-client.jsx'];
const fonts = entry.assets.filter(f => /special-gothic-latin-standard-normal/.test(f));
const tags = [
  ...fonts.map(f => `<link rel="preload" as="font" type="font/woff2" href="${f}" crossorigin>`),
  ...entry.css.map(f => `<link rel="stylesheet" href="${f}">`),
  `<script type="module" src="${entry.file}"></script>`
].join('\n  ');
// Each object's renders become one file. Only the still that the page itself shows stays a picture.
const pages = [];
const { render, routes } = await import(pathToFileURL(join(ssr, 'entry-server.js')).href);
for (const route of routes) { const page = html({ route, body: render(route.id), head: { tags, csp: true } }); pages.push(page); writeFileSync(join(dist, route.file), page); }
for (const dir of ['objects', 'objects/small']) {
  const files = readdirSync(join(dist, dir)).filter(f => f.endsWith('.webp')).sort(), read = f => readFileSync(join(dist, dir, f));
  for (const name of new Set(files.map(f => f.replace(/-\d+\.webp$/, '')))) writeFileSync(join(dist, dir, `${name}.js`), `export default ${JSON.stringify(files.filter(f => f.startsWith(name + '-')).map(f => 'data:image/webp;base64,' + read(f).toString('base64')))};\n`);
  for (const f of files) if (!pages.some(p => p.includes(`${dir}/${f}`))) rmSync(join(dist, dir, f));
}
console.log(`Built ${routes.length} prerendered pages in dist/`);
