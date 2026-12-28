import { renderToString } from 'react-dom/server';
import { App } from './App';
import type { Route } from '../../shared/content';
export const render = (route: Route) => renderToString(<App initial={{ route, sub: '' }} />);
