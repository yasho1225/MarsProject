// Dev server: hot reload, with every page server-rendered on request.
import { createServer as http } from 'node:http';
import { createServer } from 'vite';
import { html } from './html.mjs';
const vite = await createServer({ appType: 'custom', server: { middlewareMode: true }, base: '/' });
const port = Number(process.env.PORT || 5173);
http((req, res) => vite.middlewares(req, res, async () => {
  try {
    const { render, routes } = await vite.ssrLoadModule('/src/entry-server.jsx');
    const name = new URL(req.url, 'http://x').pathname.slice(1) || 'index.html';
    const route = routes.find(r => r.file === name);
    if (!route) { res.writeHead(404); return res.end('Not found'); }
    const tags = '<link rel="stylesheet" href="/src/styles/index.css"><script type="module" src="/src/entry-client.jsx"></script>';
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(await vite.transformIndexHtml(req.url, html({ route, body: render(route.id), head: { tags, csp: false } })));
  } catch (e) { vite.ssrFixStacktrace(e); console.error(e); res.writeHead(500); res.end(e.stack); }
})).listen(port, () => console.log(`Project MARS dev server: http://localhost:${port}`));
