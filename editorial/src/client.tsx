import { hydrateRoot } from 'react-dom/client';
import '@fontsource-variable/libre-caslon-condensed/wght.css';
import '@fontsource-variable/schibsted-grotesk/wght.css';
import './styles/base.css';
import './styles/home.css';
import './styles/pages.css';
import { App } from './App';
import type { PageId } from './content';
hydrateRoot(document.getElementById('root')!, <App id={document.body.dataset.page as PageId} />);
