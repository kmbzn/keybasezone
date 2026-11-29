import type { APIRoute } from 'astro';
import { getCategoryHubs } from '../data/categories';
import {
  getContentLastModifiedDate,
  getContentLastModifiedTimestamps,
  getContentPublicationDate,
  getContentPublicationDates,
} from '../lib/content-dates.mjs';
import { searchablePaths } from '../lib/search-index';

export const GET: APIRoute = ({ site }) => {
  if (!site) throw new Error('Astro site must be configured for the sitemap');
  const escapeXml = (value: string) => value.replace(/[<>&"']/g, (character) => ({
    '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;', "'": '&apos;',
  }[character]!));

  const lastModifiedTimestamps = getContentLastModifiedTimestamps();
  const publicationDates = getContentPublicationDates();
  const categoryDates = new Map(getCategoryHubs().map((category) => [category.slug, category.latestDate]));
  const latestSiteDate = [...lastModifiedTimestamps.values(), ...publicationDates.values()]
    .map((timestamp) => timestamp.slice(0, 10))
    .filter(Boolean)
    .sort()
    .at(-1) || '';

  const urls = [...searchablePaths].map((pathname) => {
    const slug = pathname.replace(/^\/|\/$/g, '');
    let lastmod = latestSiteDate;
    if (slug && slug !== 'contents') {
      lastmod = categoryDates.get(slug)
        || getContentLastModifiedDate(lastModifiedTimestamps, slug)
        || getContentPublicationDate(publicationDates, slug)
        || latestSiteDate;
    }
    const locTag = `<loc>${escapeXml(new URL(pathname, site).href)}</loc>`;
    const lastmodTag = lastmod ? `<lastmod>${escapeXml(lastmod)}</lastmod>` : '';
    return `<url>${locTag}${lastmodTag}</url>`;
  }).join('\n');

  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
