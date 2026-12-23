import '@fontsource-variable/stix-two-text';
import '@fontsource/nothing-you-could-do/latin-400.css';
import './site.css';
import { hydrateRoot } from 'react-dom/client';
import App from './App';
import type { PageId } from './App';

const root = document.getElementById('root')!;
hydrateRoot(root, <App page={root.dataset.page as PageId} />);
