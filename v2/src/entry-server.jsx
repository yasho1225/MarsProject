import { renderToString } from 'react-dom/server';
import Page from './Page.jsx';
export { routes } from './routes.js';
export const render = id => renderToString(<Page id={id} />);
