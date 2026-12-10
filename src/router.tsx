import React, { useEffect, useState } from 'react';

// A tiny client-side router: a handful of pages don't need a routing library.

const NAVIGATE_EVENT = 'app:navigate';

export const normalizePath = (path: string) => (path.length > 1 ? path.replace(/\/+$/, '') : path) || '/';

// Pages are also rendered to HTML at build time (scripts/prerender.mjs), where there is no window
let serverPath = '/';
export const setServerPath = (path: string) => {
  serverPath = normalizePath(path);
};

export const currentPath = () =>
  typeof window === 'undefined' ? serverPath : normalizePath(window.location.pathname);

export const scrollToHash = (hash: string, smooth: boolean) => {
  const id = hash.replace(/^#/, '');
  if (!id) return;
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'start' });
};

/** Go to "/path" or "/path#section" without reloading the page. */
export const navigate = (to: string) => {
  const url = new URL(to, window.location.origin);
  const samePage = normalizePath(url.pathname) === currentPath();

  if (samePage) {
    if (url.hash) {
      history.replaceState(null, '', url.pathname + url.hash);
      scrollToHash(url.hash, true);
    } else {
      history.replaceState(null, '', url.pathname);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    return;
  }

  history.pushState(null, '', url.pathname + url.hash);
  window.dispatchEvent(new Event(NAVIGATE_EVENT));
};

/** The current path; re-renders on navigate() and on the browser's back/forward buttons. */
export const usePath = () => {
  const [path, setPath] = useState(currentPath);

  useEffect(() => {
    const update = () => setPath(currentPath());
    window.addEventListener('popstate', update);
    window.addEventListener(NAVIGATE_EVENT, update);
    return () => {
      window.removeEventListener('popstate', update);
      window.removeEventListener(NAVIGATE_EVENT, update);
    };
  }, []);

  return path;
};

type LinkProps = React.AnchorHTMLAttributes<HTMLAnchorElement> & { to: string };

/** An <a> that navigates inside the app, but still opens in a new tab on Ctrl/Cmd-click. */
export const Link: React.FC<LinkProps> = ({ to, onClick, children, ...rest }) => (
  <a
    href={to}
    onClick={(e) => {
      onClick?.(e);
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      navigate(to);
    }}
    {...rest}
  >
    {children}
  </a>
);
