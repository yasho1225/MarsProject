import { renderToString } from 'react-dom/server';
import App from './App';
import type { PageId } from './App';

export const render = (page: PageId): string => renderToString(<App page={page} />);
