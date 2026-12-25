/** Opens every page of the production build in Chromium: console errors, sideways overflow, broken links, WCAG A/AA rules. Run after `npm run build`. Add a site name to check only that one. */
import { chromium } from 'playwright-core';
import http from 'node:http';
import { existsSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { extname, join, resolve } from 'node:path';
const axe = readFileSync(createRequire(import.meta.url).resolve('axe-core/axe.min.js'), 'utf8');
const T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.jpg': 'image/jpeg', '.txt': 'text/plain' };
const exe = process.env.CHROMIUM ?? (existsSync('/opt/pw-browsers/chromium') ? '/opt/pw-browsers/chromium' : undefined);
const browser = await chromium.launch({ executablePath: exe, args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const routes = ['', 'programs/', 'programs/#journal', 'mentors/', 'about/', 'join/', 'join/#council', 'questions/', 'privacy/'];
const sizes = [[1440, 900], [820, 1180], [390, 844], [320, 640]];
let bad = 0;
const fail = (...a) => { bad++; console.log('FAIL', ...a); };
await Promise.all((process.argv[2] ? [process.argv[2]] : ['cinematic', 'editorial', 'connective']).map(async (site) => {
  const root = resolve('out', site), missing = new Set();
  const server = http.createServer((q, r) => { let f = join(root, decodeURIComponent(q.url.split('?')[0])); if (f.endsWith('/')) f += 'index.html';
    if (!existsSync(f)) { missing.add(q.url); r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': T[extname(f)] ?? 'application/octet-stream' }); r.end(readFileSync(f)); });
  await new Promise((d) => server.listen(0, d));
  const base = `http://127.0.0.1:${server.address().port}/`;
  const links = new Set();
  for (const [w, h] of sizes) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, reducedMotion: w === 820 ? 'reduce' : 'no-preference' });
    await Promise.all(routes.map(async (route) => {
      const page = await ctx.newPage(), at = `${site} ${w} /${route}`;
      page.on('console', (m) => ['error', 'warning'].includes(m.type()) && !/GPU stall|GL Driver/.test(m.text()) && fail(at, m.text().slice(0, 300)));
      page.on('pageerror', (e) => fail(at, e.message.slice(0, 300)));
      await page.goto(base + route); await page.waitForTimeout(1200);
      const n = await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += innerHeight * 0.9) { scrollTo(0, y); await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(r, 90)))); }
        document.querySelectorAll('details').forEach((d) => (d.open = true)); scrollTo(0, 0); await new Promise((r) => setTimeout(r, 1500));
        const W = document.documentElement.clientWidth; return { wide: [...document.querySelectorAll('main *, footer *')].filter((e) => e.getBoundingClientRect().right > W + 1).slice(0, 4).map((e) => e.tagName + '.' + e.className).join(' '), over: document.documentElement.scrollWidth - innerWidth, h1: document.querySelectorAll('h1').length, img: [...document.images].filter((i) => i.complete && !i.naturalWidth && (i.currentSrc || i.getClientRects().length)).length, links: [...document.links].map((a) => a.href) }; });
      if (n.over > 0) fail(at, 'overflow', n.over, n.wide); if (n.h1 !== 1) fail(at, 'h1 count', n.h1); if (n.img) fail(at, 'broken images', n.img);
      n.links.filter((l) => l.startsWith(base)).forEach((l) => links.add(l.split('#')[0]));
      if (w !== 320) { await page.evaluate(axe); const v = await page.evaluate(() => axe.run({ runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] })); 
        v.violations.forEach((x) => fail(at, x.id, x.nodes.length, x.nodes.slice(0, 3).map((k) => k.target.join(' ') + ' ' + (k.any[0]?.message ?? '')).join(' | ').slice(0, 420))); }
      await page.close();
    }));
    await ctx.close();
  }
  for (const l of links) if ((await fetch(l)).status !== 200) fail(site, 'dead link', l);
  if (missing.size) fail(site, 'missing files', [...missing].join(', '));
  server.close();
}));
await browser.close();
console.log(bad ? `${bad} problems` : `All pages pass at ${sizes.map((s) => s[0]).join(', ')} px`);
process.exit(bad ? 1 : 0);
