import lastModified from '../data/content-last-modified.json';
import firstPublished from '../data/content-first-published.json';

const contentPath = (slug) => `src/content/${slug}.md`;

// Full ISO timestamps, or '' when the article is not in the snapshot yet.
export const getLastModifiedTimestamp = (slug) => lastModified[contentPath(slug)] ?? '';
export const getPublicationTimestamp = (slug) => firstPublished[contentPath(slug)] ?? '';

export const latestContentDate = [...Object.values(lastModified), ...Object.values(firstPublished)]
  .map((timestamp) => timestamp.slice(0, 10))
  .sort()
  .at(-1) ?? '';
