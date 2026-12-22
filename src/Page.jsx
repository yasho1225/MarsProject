import Layout from './components/Layout.jsx';
import Home from './pages/Home.jsx';
import Programs from './pages/Programs.jsx';
import Topics from './pages/Topics.jsx';
import Join from './pages/Join.jsx';
import Notes from './pages/Notes.jsx';
const pages = { home: Home, programs: Programs, topics: Topics, join: Join, notes: Notes };
export default function Page({ id }) {
  const Body = pages[id];
  return <Layout id={id}><Body /></Layout>;
}
