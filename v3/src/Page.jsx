import Layout from './Layout.jsx';
import Home from './pages/Home.jsx';
import Programs from './pages/Programs.jsx';
import Mentors from './pages/Mentors.jsx';
import Join from './pages/Join.jsx';
import Notes from './pages/Notes.jsx';
const pages = { home: Home, programs: Programs, mentors: Mentors, join: Join, notes: Notes };
export default function Page({ id }) { const View = pages[id]; return <Layout id={id}><View /></Layout>; }
