import { hydrateRoot } from 'react-dom/client';
import '@fontsource-variable/stix-two-text/wght.css';
import '@fontsource-variable/hanken-grotesk/wght.css';
import '@fontsource/mynerve/latin-400.css';
import './styles/index.css';
import Layout from './components/Layout.jsx';
// Each page downloads only its own code.
const load = { home: () => import('./pages/Home.jsx'), programs: () => import('./pages/Programs.jsx'), explore: () => import('./pages/Explore.jsx'), mission: () => import('./pages/Mission.jsx'), faq: () => import('./pages/Faq.jsx'), involved: () => import('./pages/Involved.jsx'), notes: () => import('./pages/Notes.jsx') };
const id = document.body.dataset.page, root = document.documentElement;
load[id]()
  .then(({ default: Body }) => hydrateRoot(document.getElementById('root'), <Layout id={id}><Body /></Layout>))
  // Without its scripts the page falls back to the still version, with everything visible.
  .catch(() => root.classList.remove('anim'));
