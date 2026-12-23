import { hydrateRoot } from 'react-dom/client';
import '@fontsource-variable/special-gothic/standard.css';
import './styles/index.css';
import Page from './Page.jsx';
hydrateRoot(document.getElementById('root'), <Page id={document.body.dataset.page} />);
