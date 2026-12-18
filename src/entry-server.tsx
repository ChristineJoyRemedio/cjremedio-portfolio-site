// Used only at build time by scripts/prerender.mjs to write the page's HTML into dist/index.html,
// so search engines, link previews and AI agents that don't run JavaScript can still read it.
import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';

export function render(): string {
  return renderToString(
    <StrictMode>
      <App />
    </StrictMode>
  );
}
