import { sidebar } from '../data/sidebar';

// Include the main navigation and the standalone introduction linked from home.
export const searchablePaths = new Set([
  '/',
  '/contents',
  '/mindscape',
  ...sidebar.flatMap((section) => section.entries.map((entry) => entry.path)),
]);

export function isSearchablePath(pathname: string) {
  return searchablePaths.has(pathname.replace(/\/+$/, '') || '/');
}
