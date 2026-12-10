// Build-time entry: renders a page to HTML in Node (see scripts/prerender.mjs).
import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';
import { setServerPath } from './router';

export { PAGES, SITE_URL, homeStructuredData } from './seo';

export const render = (route: string) => {
  setServerPath(route);
  return renderToString(
    <StrictMode>
      <App />
    </StrictMode>
  );
};
