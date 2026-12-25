/**
 * Builds both sites into out/.
 *   node scripts/build.mjs            real pages for every route, prerendered, for any static host
 *   node scripts/build.mjs --preview  single-page build with # routes, marked noindex, for private previews
 * Optional: SITE_URL=https://example.org adds canonical links, absolute social images and a sitemap.
 */
import { build } from 'vite';
import { cpSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const preview = process.argv.includes('--preview');
const url = (process.env.SITE_URL ?? '').replace(/\/$/, '');
process.env.VITE_ROUTER = preview ? 'hash' : 'path';
process.env.SITE_BASE ??= preview ? './' : '/';
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

for (const site of ['cinematic', 'editorial', 'connective']) {
  const dir = resolve(root, site), out = resolve(root, 'out', site);
  await build({ root: dir, configFile: resolve(dir, 'vite.config.ts'), logLevel: 'warn' });
  mkdirSync(resolve(out, 'licenses'), { recursive: true });
  for (const [from, to] of [['shared/REACT-BITS-LICENSE.md', 'react-bits.txt'], ['node_modules/react/LICENSE', 'react.txt'], ['node_modules/lenis/LICENSE', 'lenis.txt'],
    ...(site === 'cinematic' ? [['node_modules/@fontsource/hedvig-letters-serif/LICENSE', 'hedvig-letters-serif.txt'], ['node_modules/@fontsource-variable/figtree/LICENSE', 'figtree.txt']]
      : site === 'connective' ? [['node_modules/@fontsource/marcellus/LICENSE', 'marcellus.txt'], ['node_modules/@fontsource-variable/instrument-sans/LICENSE', 'instrument-sans.txt']]
      : [['node_modules/@fontsource-variable/mona-sans/LICENSE', 'mona-sans.txt'], ['node_modules/@fontsource-variable/source-serif-4/LICENSE', 'source-serif-4.txt']])]) cpSync(resolve(root, from), resolve(out, 'licenses', to));
  // The Latin fonts are asked for early, so headlines do not change shape after the first paint.
  const fonts = readdirSync(resolve(out, 'assets')).filter((f) => /-latin-(400|wght|full|standard|wdth)-normal.*\.woff2$/.test(f))
    .map((f) => `<link rel="preload" href="${process.env.SITE_BASE}assets/${f}" as="font" type="font/woff2" crossorigin>`).join('');
  const shell = readFileSync(resolve(out, 'index.html'), 'utf8').replace('<!--head-->', fonts + '<!--head-->');
  if (preview) {
    writeFileSync(resolve(out, 'index.html'), shell.replace('<!--head-->', `<meta name="robots" content="noindex"><meta name="claude:search" content="Project MARS website redesign preview, ${{ cinematic: 'Version 1 cinematic', editorial: 'Version 2 editorial', connective: 'Version 3 connective' }[site]}">`));
    continue;
  }
  const ssr = resolve(root, '.ssr', site);
  await build({ root: dir, configFile: resolve(dir, 'vite.config.ts'), logLevel: 'warn', build: { ssr: 'src/entry-server.tsx', outDir: ssr, emptyOutDir: true, copyPublicDir: false } });
  const { render } = await import(pathToFileURL(resolve(ssr, 'entry-server.js')).href);
  const { meta, routes } = await import(pathToFileURL(resolve(root, 'shared/content.ts')).href);
  for (const r of routes) {
    const path = r === 'home' ? '/' : `/${r}/`, m = meta[r];
    const head = [
      `<meta property="og:type" content="website"><meta property="og:site_name" content="Project MARS">`,
      `<meta property="og:title" content="${esc(m.title)}"><meta property="og:description" content="${esc(m.description)}">`,
      `<meta property="og:image" content="${url}${process.env.SITE_BASE}og.jpg"><meta property="og:image:alt" content="Project MARS"><meta name="twitter:card" content="summary_large_image">`,
      url && `<link rel="canonical" href="${url}${path}"><meta property="og:url" content="${url}${path}">`,
      r === 'home' && `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'Organization', name: 'Project MARS', alternateName: 'Medical Association of Research and Science', email: 'med.assoc.research.science@gmail.com', sameAs: ['https://www.instagram.com/project_mars09/'], ...(url && { url }) })}</script>`,
    ].filter(Boolean).join('\n');
    const html = shell.replace(/<title>.*?<\/title>/, `<title>${esc(m.title)}</title>`).replace(/(<meta name="description" content=")[^"]*/, `$1${esc(m.description)}`)
      .replace('./favicon.svg', process.env.SITE_BASE + 'favicon.svg').replace('<!--head-->', head).replace('<!--app-->', () => render(r));
    const file = resolve(out, '.' + path, 'index.html');
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, html);
    if (r === 'home') writeFileSync(resolve(out, '404.html'), html.replace('<head>', '<head><meta name="robots" content="noindex">'));
  }
  writeFileSync(resolve(out, 'robots.txt'), `User-agent: *\nAllow: /\n${url ? `Sitemap: ${url}/sitemap.xml\n` : ''}`);
  if (url) writeFileSync(resolve(out, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${routes.map((r) => `<url><loc>${url}${r === 'home' ? '/' : `/${r}/`}</loc></url>`).join('')}</urlset>`);
}
rmSync(resolve(root, '.ssr'), { recursive: true, force: true });
console.log(`Built ${preview ? 'preview' : 'production'} sites in out/`);
