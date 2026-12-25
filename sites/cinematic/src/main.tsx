import { createRoot, hydrateRoot } from 'react-dom/client';
import '@fontsource/hedvig-letters-serif/latin-400.css';
import '@fontsource-variable/figtree/wght.css';
import './site.css';
import { App } from './App';
import { parse } from '../../shared/router';
const el = document.getElementById('root')!;
const app = <App initial={parse(location.pathname, '')} />;
if (el.firstElementChild) hydrateRoot(el, app); else createRoot(el).render(app);
