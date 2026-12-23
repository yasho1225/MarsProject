import { readFile, rm, writeFile } from 'node:fs/promises';
import { render } from '../.ssr/entry-server.js';

const pages = {
  home: ['index.html', 'Project MARS: free research mentorship for high school students', 'Project MARS offers high school students free one-on-one research mentorship, online. No experience needed.'],
  credits: ['credits.html', 'Photo credit and privacy | Project MARS', 'Where the photograph comes from, and how this site treats your privacy.'],
};
const dist = new URL('../dist/', import.meta.url), shell = await readFile(new URL('index.html', dist), 'utf8');
for (const [page, [file, title, desc]] of Object.entries(pages)) {
  const html = shell.replace('<!--title-->', title).replace('<!--desc-->', desc).replace('data-page="home"', `data-page="${page}"`).replace('<!--app-->', () => render(page));
  await writeFile(new URL(file, dist), html);
}
await rm(new URL('../.ssr', import.meta.url), { recursive: true });
