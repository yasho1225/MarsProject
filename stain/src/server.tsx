import { renderToString } from 'react-dom/server';
import { App } from './App';
import { pages } from './content';
import { stains, type PageId } from './palettes';
export const render = (page: PageId) => renderToString(<App page={page} />);
export { pages, stains };
