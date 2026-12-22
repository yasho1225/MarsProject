import Layout from './components/Layout.jsx';
import Home from './pages/Home.jsx';
import Programs from './pages/Programs.jsx';
import Explore from './pages/Explore.jsx';
import Mission from './pages/Mission.jsx';
import Faq from './pages/Faq.jsx';
import Involved from './pages/Involved.jsx';
import Notes from './pages/Notes.jsx';
const pages = { home: Home, programs: Programs, explore: Explore, mission: Mission, faq: Faq, involved: Involved, notes: Notes };
export default function Page({ id }) {
  const Body = pages[id];
  return <Layout id={id}><Body /></Layout>;
}
