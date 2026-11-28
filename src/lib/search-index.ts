import { sidebar } from '../data/sidebar';

// Include the main navigation and standalone pages.
export const searchablePaths = new Set([
  '/',
  '/contents',
  '/mindscape',
  '/musics',
  ...sidebar.flatMap((section) => section.entries.map((entry) => entry.path)),
]);

export function isSearchablePath(pathname: string) {
  return searchablePaths.has(pathname.replace(/\/+$/, '') || '/');
}
