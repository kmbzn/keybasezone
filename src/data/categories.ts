import { readFileSync } from 'node:fs';
import path from 'node:path';
import { getArticleCover } from '../lib/article-cover.mjs';
import { getArticleTitle } from '../lib/article-title.mjs';
import {
  getContentLastModifiedDate,
  getContentLastModifiedTimestamps,
  getContentPublicationDate,
  getContentPublicationDates,
  getContentPublicationTimestamp,
  getContentPublicationTimestamps,
} from '../lib/content-dates.mjs';
import { sidebar } from './sidebar';

const categoryDescriptions: Record<string, string> = {
  projects: '리눅스, macOS, 안드로이드 유틸리티와 폰트·도구 제작 및 시스템 설정 프로젝트 기록입니다.',
  ai: 'AI 모델 동향, 벤치마크, 보안 이슈와 실사용 워크플로우를 정리한 글 모음입니다.',
  wellness: '수면, 영양, 구강·호흡기 관리와 운동 등 건강과 웰니스에 관한 기록입니다.',
  humanities: '역사, 지리, 언어, 음악 등 인문학과 문화의 맥락을 읽는 글 모음입니다.',
  design: 'UI, 아이콘, 타이포그래피, 산업 디자인과 조형 사조에 대한 관찰 기록입니다.',
  brands: '시계, 만년필, 가구, 오디오, 뷰티 등 브랜드의 철학과 라인업을 살펴본 글입니다.',
  finance: '신용카드, 파킹통장, ETF, 가치투자, 가상자산 등 금융과 투자에 관한 기록입니다.',
  products: '직접 사용해 본 하드웨어, 소프트웨어와 일상 도구의 실사용 리뷰 모음입니다.',
};

export type CategoryArticle = {
  path: string;
  slug: string;
  title: string;
  description: string;
  coverImage: string;
  publishedAt: string;
  publicationTimestamp: string;
  updatedAt: string;
};

export type CategoryHub = {
  slug: string;
  label: string;
  path: string;
  description: string;
  articles: CategoryArticle[];
  latestDate: string;
};

export function getCategoryHubs(): CategoryHub[] {
  const documents = import.meta.glob<{ frontmatter?: { title?: string; description?: string; cover?: string; listCover?: string; published?: string } }>('../content/**/*.md', { eager: true });
  const publicationDates = getContentPublicationDates();
  const publicationTimestamps = getContentPublicationTimestamps();
  const lastModifiedTimestamps = getContentLastModifiedTimestamps();

  return sidebar
    .filter((section): section is typeof section & { label: string } => Boolean(section.label))
    .map((section) => {
      const categorySlug = section.label.toLowerCase();
      const articles = section.entries.map((entry) => {
        const slug = entry.path.replace(/^\/|\/$/g, '');
        const markdownPath = path.join(process.cwd(), 'src/content', `${slug}.md`);
        const markdown = readFileSync(markdownPath, 'utf8');
        const module = documents[`../content/${slug}.md`];
        const frontmatter = module?.frontmatter;
        const cover = getArticleCover(slug, markdown, frontmatter);
        const publicationTimestamp = getContentPublicationTimestamp(publicationTimestamps, slug)
          || (frontmatter?.published ? `${frontmatter.published}T00:00:00` : '');
        const publishedAt = getContentPublicationDate(publicationDates, slug) || frontmatter?.published || '';
        const updatedAt = getContentLastModifiedDate(lastModifiedTimestamps, slug);
        return {
          path: entry.path,
          slug,
          title: getArticleTitle(slug, markdown, frontmatter?.title),
          description: cover.deck,
          coverImage: frontmatter?.listCover ?? cover.coverImage,
          publishedAt,
          publicationTimestamp,
          updatedAt,
        };
      });

      const latestDate = articles
        .flatMap((article) => [article.updatedAt, article.publishedAt])
        .filter(Boolean)
        .sort()
        .at(-1) || '';

      return {
        slug: categorySlug,
        label: section.label,
        path: `/${categorySlug}/`,
        description: categoryDescriptions[categorySlug] ?? `${section.label} 분야의 기록 모음입니다.`,
        articles,
        latestDate,
      };
    });
}
