import { createRoot, hydrateRoot } from 'react-dom/client';
import '@fontsource-variable/mona-sans/wdth.css';
import '@fontsource-variable/source-serif-4/wght.css';
import './site.css';
import { App } from './App';
import { parse } from '../../shared/router';
const el = document.getElementById('root')!;
const app = <App initial={parse(location.pathname, '')} />;
if (el.firstElementChild) hydrateRoot(el, app); else createRoot(el).render(app);
