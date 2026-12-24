import { hydrateRoot } from 'react-dom/client';
import '@fontsource-variable/funnel-display/wght.css';
import '@fontsource-variable/funnel-sans/wght.css';
import './styles/index.css';
import Page from './Page.jsx';
hydrateRoot(document.getElementById('root'), <Page id={document.body.dataset.page} />);
