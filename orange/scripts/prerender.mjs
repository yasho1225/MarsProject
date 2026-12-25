// Writes the finished page into dist/index.html, so the words are there before (and without) JavaScript.
import { readFileSync, rmSync, writeFileSync } from 'node:fs';
const { render } = await import('../.ssr/entry-server.js');
const file = new URL('../dist/index.html', import.meta.url);
writeFileSync(file, readFileSync(file, 'utf8').replace("<!--app-->", render));
rmSync(new URL('../.ssr', import.meta.url), { recursive: true });
