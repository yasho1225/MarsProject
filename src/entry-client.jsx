import { hydrateRoot } from 'react-dom/client';
import '@fontsource-variable/host-grotesk/wght.css';
import './styles/index.css';
import Layout from './components/Layout.jsx';
// Each page downloads only its own code.
const load = { home: () => import('./pages/Home.jsx'), programs: () => import('./pages/Programs.jsx'), topics: () => import('./pages/Topics.jsx'), join: () => import('./pages/Join.jsx'), notes: () => import('./pages/Notes.jsx') };
const id = document.body.dataset.page, root = document.documentElement;
load[id]()
  .then(({ default: Body }) => hydrateRoot(document.getElementById('root'), <Layout id={id}><Body /></Layout>))
  // Without its scripts the page falls back to the still version, with everything visible.
  .catch(() => root.classList.remove('anim'));
