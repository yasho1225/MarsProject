import type { PageId } from './content';
import { useLenis } from './motion';
import { Header, Closing } from './parts';
import { Home } from './pages/Home';
import { Programs } from './pages/Programs';
import { Mentors } from './pages/Mentors';
import { Involved } from './pages/Involved';
import { Questions } from './pages/Questions';
import { Privacy } from './pages/Privacy';

const views = { home: Home, programs: Programs, mentors: Mentors, involved: Involved, questions: Questions, privacy: Privacy };

export function App({ id }: { id: PageId }) {
  useLenis();
  const View = views[id];
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header current={id} />
      <main id="main" tabIndex={-1}><View /></main>
      <Closing page={id} />
    </>
  );
}
