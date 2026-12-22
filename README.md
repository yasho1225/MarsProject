# Project MARS website

An independent design concept by BotWeb for Project MARS, the Medical Association of Research and Science. It is not the official MARS website.

- `npm ci` installs dependencies
- `npm run dev` starts a hot-reloading server on port 5173
- `npm run build` writes the static site to `dist/`, which is what gets deployed
- `npm test` checks the built site: client facts, links, credits, licenses, privacy settings and contrast

Client copy and links are in `src/content.js`. Pages are in `src/pages/`, styles in `src/styles/index.css`. Image sources are in `public/assets/research-archive-credit.txt`.
