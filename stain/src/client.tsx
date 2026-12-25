import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { hydrateRoot } from 'react-dom/client';
import { App } from './App';
import { pages } from './content';
import type { PageId } from './palettes';
import { Scene } from './scene';
import '@fontsource-variable/ysabeau/wght.css';
import './style.css';

const byFile = (path: string): PageId => {
  const file = path.split('/').pop() || 'index.html';
  return (Object.keys(pages) as PageId[]).find(p => pages[p].file === file || pages[p].file === `${file}.html`) ?? 'home';
};

function Site({ first }: { first: PageId }) {
  const [page, setPage] = useState(first);
  const scene = useRef<Scene | null>(null);
  const current = useRef(first);

  useEffect(() => {
    const s = (scene.current = new Scene(first));
    const go = async (to: PageId, hash: string, at?: { x: number; y: number }, y = 0) => {
      if (to !== current.current) {
        current.current = to;
        await s.leave();
        if (current.current !== to) return;
        flushSync(() => setPage(to));
        document.title = pages[to].title;
        s.enter(to, at);
      }
      dispatchEvent(new Event('place'));
      const target = hash && document.getElementById(hash.slice(1));
      s.jump(target || y);
      (target || document.getElementById('main'))?.focus({ preventScroll: true });
    };
    const click = (e: MouseEvent) => {
      const a = (e.target as Element).closest?.<HTMLAnchorElement>('a[data-go]');
      if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const to = a.dataset.go as PageId, hash = new URL(a.href).hash;
      try {
        history.replaceState({ ...history.state, y: scrollY }, '');
        history.pushState({ page: to }, '', a.getAttribute('href'));
      } catch { return; } // where the address can't change, the link opens its page as usual
      e.preventDefault();
      void go(to, hash, e.clientX || e.clientY ? { x: e.clientX, y: e.clientY } : undefined);
    };
    const back = () => { void go(byFile(location.pathname), location.hash, undefined, history.state?.y ?? 0); };
    document.addEventListener('click', click);
    addEventListener('popstate', back);
    return () => { document.removeEventListener('click', click); removeEventListener('popstate', back); s.destroy(); };
  }, [first]);

  useLayoutEffect(() => { scene.current?.measure(); }, [page]);
  return <App page={page} />;
}

const root = document.getElementById('root')!;
hydrateRoot(root, <Site first={root.dataset.page as PageId} />);
