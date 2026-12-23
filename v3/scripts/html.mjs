// The document shell shared by the build and the dev server.
export const html = ({ route, body, head }) => `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="${route.theme}">
  <meta name="robots" content="noindex, nofollow, noarchive">
  <meta name="referrer" content="no-referrer">
  ${head.csp ? `<meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'none'; form-action 'none'; frame-src 'none'">` : ''}
  <title>${route.title}</title>
  <meta name="claude:search" content="Project MARS version 3, a redesign preview for the nonprofit that gives high school students free research mentors. Covers the three programs, the mentors and what they study, how to apply as a student, and the ways to volunteer. Illustrated with simple objects made in Blender.">
  <meta name="description" content="${route.description}">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${route.title}">
  <meta property="og:description" content="${route.description}">
  <link rel="icon" href="assets/favicon.svg" type="image/svg+xml">
  <script src="boot.js"></script>
  ${head.tags}
</head>
<body data-page="${route.id}">
<div id="root">${body}</div>
</body>
</html>
`;
