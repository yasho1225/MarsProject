import { hydrateRoot } from 'react-dom/client';
import './styles/index.css';
import Layout from './components/Layout.jsx';
// Each page downloads only its own code.
const load = { home: () => import('./pages/Home.jsx'), programs: () => import('./pages/Programs.jsx'), explore: () => import('./pages/Explore.jsx'), mission: () => import('./pages/Mission.jsx'), faq: () => import('./pages/Faq.jsx'), involved: () => import('./pages/Involved.jsx'), notes: () => import('./pages/Notes.jsx') };
const id = document.body.dataset.page;
load[id]().then(({ default: Body }) => hydrateRoot(document.getElementById('root'), <Layout id={id}><Body /></Layout>));
