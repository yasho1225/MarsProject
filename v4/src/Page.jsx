import Home from './Home.jsx';
import Notes from './Notes.jsx';
const pages = { home: Home, notes: Notes };
export default function Page({ id }) { const View = pages[id]; return <View />; }
