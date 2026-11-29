import { sidebar } from '../data/sidebar';

export function normalizeCanonicalPath(pathname: string) {
  const trimmed = pathname.replace(/\/+$/, '');
  return trimmed ? `${trimmed}/` : '/';
}

// Include the main navigation and standalone pages.
export const searchablePaths = new Set([
  '/',
  '/contents/',
  '/mindscape/',
  '/musics/',
  ...sidebar.flatMap((section) => section.entries.map((entry) => normalizeCanonicalPath(entry.path))),
]);

export function isSearchablePath(pathname: string) {
  return searchablePaths.has(normalizeCanonicalPath(pathname));
}
