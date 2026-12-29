import { createRoot, hydrateRoot } from 'react-dom/client';
import '@fontsource-variable/special-gothic/wdth.css';
import './site.css';
import { App } from './App';
import { parse } from '../../shared/router';
const el = document.getElementById('root')!;
const app = <App initial={parse(location.pathname, '')} />;
if (el.firstElementChild) hydrateRoot(el, app); else createRoot(el).render(app);
