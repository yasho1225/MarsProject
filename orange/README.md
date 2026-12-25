# Project MARS: the orange

An experimental one-page site for Project MARS. One orange, drawn live in 3D, carries the whole page: it arrives whole,
peels while the four steps go by, opens into nine segments (one for each mentor), is cut in half to show the three
programs from the peel to the core, and comes back at the end with the visitor's own question on its sticker.

    npm install
    npm run dev      # work on it
    npm run build    # type check, bundle and prerender into dist/
    npm run preview  # look at dist/
    npm test         # facts, links and files, after a build

Where things are

- `src/content.ts`: every word of fact, taken from the official site and its forms. Change names, programs and links here.
- `src/style.css`: all layout. A fruit sits on the `[data-spot]` box of its section, so moving the box moves the fruit.
- `src/scroll.ts`: turns the scroll position into numbers from 0 to 1. Nothing takes over the scrolling itself.
- `src/stage.ts`, `src/fruit.ts`: the one canvas, and the shapes. A frame is drawn only when something changed.
- `scripts/textures.py`: makes the fruit textures from one licensed photograph.

With reduced motion each scene shows its resting states without movement. Without WebGL or JavaScript every word and link is still there.
The typed question never leaves the page. Credits and licenses: `public/notes.html` and `public/licenses/`.
