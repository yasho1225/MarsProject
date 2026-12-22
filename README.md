# Project MARS website

An independent design concept by BotWeb for Project MARS, the Medical Association of Research and Science. It is not the official MARS website.

The one thing every page must make clear: **free one-on-one research mentorship for high school students, online.**

- `npm ci` installs dependencies
- `npm run dev` starts a hot-reloading server on port 5173
- `npm run build` writes the static site to `dist/`, which is what gets deployed
- `npm test` checks the built site: client facts, links, credits, licenses, privacy settings and contrast

All copy and links are in `src/content.js` and `src/components/Parts.jsx`. Pages are in `src/pages/`, styles in `src/styles/index.css`. Image sources are in `public/assets/research-archive-credit.txt`.
