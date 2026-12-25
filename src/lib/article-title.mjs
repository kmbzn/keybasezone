export function getArticleTitle(slug, markdown) {
  return markdown.match(/^#\s+(.+?)\s*#*\s*$/m)?.[1]
    || slug.split('/').at(-1)?.replaceAll('-', ' ')
    || 'KeyBaseZone';
}
