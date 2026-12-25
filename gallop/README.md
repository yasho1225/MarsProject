# Project MARS: in motion

An experimental one-page site for Project MARS. The page is built on Eadweard Muybridge's animal motion experiments of
1878 and 1879: real research that answered a question nobody could settle by looking. His own silhouettes walk, run and
leap as you scroll, one gait for each program.

    npm install
    npm run dev      # work on it
    npm run build    # type check, bundle and prerender into dist/

- `src/content.ts`: every fact and link, from the official site and its forms.
- `src/App.tsx`, `src/Weeks.tsx`, `src/Mentors.tsx`: the page.
- `src/motion.ts`: all scroll motion (Lenis, GSAP ScrollTrigger). Nothing takes over scrolling. An animal's frame comes
  from the distance it has covered, so its feet don't slide.
- `src/animals.ts`: the drawings, made by `scripts/trace.py` from the Library of Congress scans named there.
- `src/react-bits/`: VariableProximity from React Bits (MIT + Commons Clause).

With reduced motion every scene is a normal, still section. Without JavaScript every word and link is there.
Sources, all "no known restrictions on publication": loc.gov items 97502309, 2018694809 to 2018694812.
