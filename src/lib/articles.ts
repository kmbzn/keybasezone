import { getArticleCover } from './article-cover.mjs';
import { getArticleTitle } from './article-title.mjs';

export interface ArticleFrontmatter {
  title?: string;
  description?: string;
  cover?: string | false;
  listCover?: string;
  category?: boolean | string;
  published?: string;
  pubDate?: string;
  date?: string;
  draft?: boolean;
  // Injected by remark-blog-markdown.
  hasMath?: boolean;
  seoKeywords?: string[];
  seoSections?: string[];
  wordCount?: number;
}

const modules = import.meta.glob<{ default: any; frontmatter?: ArticleFrontmatter }>(
  ['../content/**/*.md', '!../content/**/README.md'],
  { eager: true },
);
const sources = import.meta.glob<string>(
  ['../content/**/*.md', '!../content/**/README.md'],
  { eager: true, query: '?raw', import: 'default' },
);

// Single source for every page and feed, so each document is loaded only once.
export const articles = Object.entries(modules).map(([filePath, module]) => {
  const slug = filePath.replace(/^\.\.\/content\/|\.md$/g, '');
  const markdown = sources[filePath] ?? '';
  const frontmatter = module.frontmatter ?? {};
  return {
    slug,
    markdown,
    frontmatter,
    Content: module.default,
    title: getArticleTitle(slug, markdown, frontmatter.title),
    cover: getArticleCover(slug, frontmatter),
  };
});

const articlesBySlug = new Map(articles.map((article) => [article.slug, article]));

export function getArticle(slug: string) {
  const article = articlesBySlug.get(slug);
  if (!article) throw new Error(`No article found at src/content/${slug}.md`);
  return article;
}
