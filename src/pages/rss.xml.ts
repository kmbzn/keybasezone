import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { getArticleCover } from '../lib/article-cover.mjs';
import { getArticleTitle } from '../lib/article-title.mjs';
import {
  getContentLastModifiedTimestamp,
  getContentLastModifiedTimestamps,
  getContentPublicationTimestamp,
  getContentPublicationTimestamps,
} from '../lib/content-dates.mjs';

interface MarkdownFrontmatter {
  title?: string;
  description?: string;
  cover?: string;
  published?: string | Date;
  pubDate?: string | Date;
  date?: string | Date;
  draft?: boolean;
}

interface MarkdownModule {
  frontmatter?: MarkdownFrontmatter;
}

function parseValidDate(value: string | Date | undefined): Date | null {
  if (!value) return null;
  const date = value instanceof Date ? value : new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

function createExcerpt(markdown: string, fallback: string): string {
  const withoutFrontmatter = markdown.replace(/^---[\s\S]*?---\s*/, '');
  const plainText = withoutFrontmatter
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/^#{1,6}\s+.*$/gm, ' ')
    .replace(/^:::+.*$/gm, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/[*_~`>#]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  if (!plainText) return fallback;
  return plainText.length > 180 ? `${plainText.slice(0, 177).trimEnd()}...` : plainText;
}

export const GET: APIRoute = (context) => {
  const site = context.site ?? new URL('https://kmbzn.com');
  const rssUrl = new URL('/rss.xml', site).href;
  const documents = import.meta.glob<MarkdownModule>('../content/**/*.md', { eager: true });
  const publicationTimestamps = getContentPublicationTimestamps();
  const lastModifiedTimestamps = getContentLastModifiedTimestamps();

  const items = Object.entries(documents)
    .filter(([filePath, module]) => {
      if (filePath.endsWith('/README.md')) return false;
      if (module.frontmatter?.draft === true) return false;
      const slug = filePath.split('/content/')[1].replace(/\.md$/, '');
      return slug.includes('/');
    })
    .map(([filePath, module]) => {
      const slug = filePath.split('/content/')[1].replace(/\.md$/, '');
      const markdownPath = path.join(process.cwd(), 'src/content', `${slug}.md`);
      const markdown = readFileSync(markdownPath, 'utf8');
      const frontmatter = module.frontmatter ?? {};
      const title = getArticleTitle(slug, markdown, frontmatter.title);
      const cover = getArticleCover(slug, markdown, frontmatter);
      const description = cover.deck.trim() || createExcerpt(markdown, title);
      const pubDate =
        parseValidDate(getContentPublicationTimestamp(publicationTimestamps, slug)) ??
        parseValidDate(frontmatter.published ?? frontmatter.pubDate ?? frontmatter.date) ??
        parseValidDate(getContentLastModifiedTimestamp(lastModifiedTimestamps, slug)) ??
        statSync(markdownPath).mtime;

      return {
        slug,
        title,
        description,
        pubDate,
        link: `/${slug}/`,
        categories: cover.category ? [cover.category] : undefined,
      };
    })
    .sort((a, b) => b.pubDate.getTime() - a.pubDate.getTime() || a.slug.localeCompare(b.slug));

  const lastBuildDate = items[0]?.pubDate;
  const customData = [
    '<language>ko-kr</language>',
    `<atom:link href="${rssUrl}" rel="self" type="application/rss+xml" />`,
    ...(lastBuildDate ? [`<lastBuildDate>${lastBuildDate.toUTCString()}</lastBuildDate>`] : []),
  ].join('');

  return rss({
    title: 'KeyBaseZone',
    description: '컴퓨터 과학부터 디자인과 일상까지. 직접 익히고 써 본 것들을 한곳에 모았습니다.',
    site,
    trailingSlash: true,
    xmlns: {
      atom: 'http://www.w3.org/2005/Atom',
    },
    customData,
    items: items.map(({ title, description, pubDate, link, categories }) => ({
      title,
      description,
      pubDate,
      link,
      categories,
    })),
  });
};
