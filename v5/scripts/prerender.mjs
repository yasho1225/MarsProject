import { readFile, rm, writeFile } from 'node:fs/promises';
import { render } from '../.ssr/entry-server.js';
const page = new URL('../dist/index.html', import.meta.url);
await writeFile(page, (await readFile(page, 'utf8')).replace('<!--app-->', () => render()));
await rm(new URL('../.ssr', import.meta.url), { recursive: true });
