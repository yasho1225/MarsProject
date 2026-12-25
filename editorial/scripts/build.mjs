import { build } from 'vite';
import { readFileSync, writeFileSync, rmSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const root = resolve(import.meta.dirname, '..');
const dist = join(root, 'dist');
const ssr = join(root, 'node_modules/.ssr');

await build({ root, logLevel: 'warn' });
await build({ root, logLevel: 'warn', publicDir: false, build: { ssr: 'src/server.tsx', outDir: ssr, emptyOutDir: true, manifest: false, rollupOptions: { input: 'src/server.tsx' } } });

const manifest = JSON.parse(readFileSync(join(dist, '.vite/manifest.json'), 'utf8'));
rmSync(join(dist, '.vite'), { recursive: true });
const entry = manifest['src/client.tsx'];
const fonts = entry.assets.filter(f => /-latin-wght-normal/.test(f));
const { render, pages } = await import(pathToFileURL(join(ssr, 'server.js')).href);

for (const page of pages) {
  writeFileSync(join(dist, page.file), `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>${page.title}</title>
<meta name="claude:search" content="${page.search}">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="description" content="${page.description}">
<meta name="robots" content="noindex">
<meta name="theme-color" content="#f2e394">
<link rel="icon" type="image/svg+xml" href="favicon.svg">
${fonts.map(f => `<link rel="preload" as="font" type="font/woff2" href="${f}" crossorigin>`).join('\n')}
${entry.css.map(f => `<link rel="stylesheet" href="${f}">`).join('\n')}
<noscript><style>.split-parent{visibility:visible!important}</style></noscript>
</head>
<body data-page="${page.id}">
<div id="root">${render(page.id)}</div>
<script type="module" src="${entry.file}"></script>
</body>
</html>
`);
}
console.log(`Built ${pages.length} pages in dist/`);
