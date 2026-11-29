import { sidebar } from '../data/sidebar';

export function normalizeCanonicalPath(pathname: string) {
  const trimmed = pathname.replace(/\/+$/, '');
  return trimmed ? `${trimmed}/` : '/';
}

const categoryPaths = sidebar
  .filter((section) => section.label)
  .map((section) => `/${section.label!.toLowerCase()}/`);

// Include the main navigation, category hubs, and standalone pages.
export const searchablePaths = new Set([
  '/',
  '/contents/',
  '/mindscape/',
  '/musics/',
  ...categoryPaths,
  ...sidebar.flatMap((section) => section.entries.map((entry) => normalizeCanonicalPath(entry.path))),
]);

export function isSearchablePath(pathname: string) {
  return searchablePaths.has(normalizeCanonicalPath(pathname));
}
