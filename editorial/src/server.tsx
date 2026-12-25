import { renderToString } from 'react-dom/server';
import { App } from './App';
import type { PageId } from './content';
export { pages } from './content';
export const render = (id: PageId) => renderToString(<App id={id} />);
