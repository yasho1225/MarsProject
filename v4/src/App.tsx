import Credits from './Credits';
import Home from './Home';
import { links } from './content';

export type PageId = 'home' | 'credits';
export default function App({ page }: { page: PageId }) {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="bar">
        <a className="name" href="index.html">Project MARS</a>
        <nav aria-label="Main"><a href="index.html#programs">Programs</a><a href="index.html#questions">FAQ</a><a href={links.apply}>Apply</a></nav>
      </header>
      {page === 'home' ? <Home /> : <Credits />}
      <footer className="foot">
        <p>Medical Association of Research and Science</p>
        <p><a href={`mailto:${links.email}`}>Email</a> <a href={links.official}>Official website</a> <a href="credits.html">Photo credit and privacy</a></p>
        <p>An independent design concept by BotWeb. This is not the official Project MARS website.</p>
      </footer>
    </>
  );
}
