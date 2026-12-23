import '@fontsource/chango/latin-400.css';
import '@fontsource-variable/familjen-grotesk';
import './site.css';
import { hydrateRoot } from 'react-dom/client';
import App from './App';

hydrateRoot(document.getElementById('root')!, <App />);
