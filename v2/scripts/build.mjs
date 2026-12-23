import { build } from 'vite';
import { readFileSync, writeFileSync, rmSync } from 'node:fs';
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
const fonts = entry.assets.filter(f => /(young-serif-latin-400-normal.*woff2|figtree-latin-wght-normal)/.test(f));
const tags = [
  ...fonts.map(f => `<link rel="preload" as="font" type="font/woff2" href="${f}" crossorigin>`),
  ...entry.css.map(f => `<link rel="stylesheet" href="${f}">`),
  `<script type="module" src="${entry.file}"></script>`
].join('\n  ');
const { render, routes } = await import(pathToFileURL(join(ssr, 'entry-server.js')).href);
for (const route of routes) writeFileSync(join(dist, route.file), html({ route, body: render(route.id), head: { tags, csp: true } }));
console.log(`Built ${routes.length} prerendered pages in dist/`);
