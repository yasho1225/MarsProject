import { createContext, useCallback, useContext, useEffect, useRef, useState, type AnchorHTMLAttributes, type ReactNode } from 'react';
import { meta, routes, type Route } from './content';

/**
 * Small router with two modes.
 * path: /programs/ style URLs, prerendered for search engines. Used for a real deployment.
 * hash: #programs style URLs, so the whole site runs from one file. Used for the private previews.
 * Both support a sub-target, such as programs + journal, which pages read as `sub`.
 */
const HASH = import.meta.env.VITE_ROUTER === 'hash';
const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');
export interface Loc { route: Route; sub: string }

export function parse(path: string, hash: string): Loc {
  const raw = hash.replace(/^#/, '');
  if (HASH) {
    const [r, ...s] = raw.split('-');
    return routes.includes(r as Route) ? { route: r as Route, sub: s.join('-') } : { route: 'home', sub: '' };
  }
  const r = path.replace(BASE, '').replace(/^\/|\/$/g, '') || 'home';
  return { route: routes.includes(r as Route) ? (r as Route) : 'home', sub: raw };
}
export const hrefTo = (route: Route, sub = '') =>
  HASH ? `#${route}${sub ? '-' + sub : ''}` : `${BASE}/${route === 'home' ? '' : route + '/'}${sub ? '#' + sub : ''}`;

type Transition = (swap: () => void) => void;
const Ctx = createContext<{ loc: Loc; go: (r: Route, sub?: string) => void }>({ loc: { route: 'home', sub: '' }, go: () => {} });
export const useRouter = () => useContext(Ctx);

/** Where to land after going back or forward. Pages read it once, after they have been laid out. null means "start at the top". */
export const arrival: { y: number | null } = { y: null };
const spots: Record<string, number> = {};
let here = 'start';

export function Router({ initial, transition, children }: { initial: Loc; transition?: Transition; children: ReactNode }) {
  const [loc, setLoc] = useState(initial);
  const cur = useRef(initial);
  const run = useRef(transition);
  run.current = transition;

  const show = useCallback((next: Loc) => {
    const same = next.route === cur.current.route;
    if (same && next.sub === cur.current.sub) return;
    cur.current = next;
    const swap = () => setLoc(next);
    if (same || !run.current) swap(); else run.current(swap);
  }, []);
  const go = useCallback((route: Route, sub = '') => {
    spots[here] = scrollY; arrival.y = null; here = `${Date.now()}`;
    try { history.pushState({ k: here }, '', hrefTo(route, sub)); } catch { location.hash = hrefTo(route, sub); }
    show({ route, sub });
  }, [show]);

  useEffect(() => {
    try { history.scrollRestoration = 'manual'; } catch { /* some embedded previews refuse this */ }
    const read = (e?: Event) => {
      if (e?.type === 'popstate') { spots[here] = scrollY; here = (e as PopStateEvent).state?.k ?? 'start'; arrival.y = spots[here] ?? null; }
      if (HASH && location.hash === '#main') return;
      show(parse(location.pathname, location.hash));
    };
    read();
    addEventListener('popstate', read);
    addEventListener('hashchange', read);
    return () => { removeEventListener('popstate', read); removeEventListener('hashchange', read); };
  }, [show]);
  useEffect(() => {
    document.title = meta[loc.route].title;
    document.querySelector('meta[name=description]')?.setAttribute('content', meta[loc.route].description);
  }, [loc.route]);
  return <Ctx.Provider value={{ loc, go }}>{children}</Ctx.Provider>;
}

export function Link({ to, sub, onClick, ...rest }: { to: Route; sub?: string } & AnchorHTMLAttributes<HTMLAnchorElement>) {
  const { go, loc } = useRouter();
  return (
    <a {...rest} href={hrefTo(to, sub)} aria-current={rest['aria-current'] ?? (!sub && loc.route === to ? 'page' : undefined)}
      onClick={(e) => {
        onClick?.(e);
        if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
        e.preventDefault();
        go(to, sub);
      }} />
  );
}
