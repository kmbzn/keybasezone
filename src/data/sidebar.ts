import { getArticleTitle } from '../lib/article-title.mjs';

export type SidebarEntry = { path: string };
export type SidebarSection = { label?: string; collapsible?: boolean; entries: SidebarEntry[] };

const articleModules = import.meta.glob<{ frontmatter?: { title?: string } }>('../content/**/*.md', { eager: true });
const articleMarkdown = import.meta.glob<string>('../content/**/*.md', { eager: true, query: '?raw', import: 'default' });

const sections: SidebarSection[] = [
  {
    label: "Projects",
    collapsible: false,
    entries: [
      { path: "/projects/vscode-matcha/" },
      { path: "/projects/monoscreen/" },
      { path: "/projects/winemoji/" },
      { path: "/projects/dunggeunmo/" },
      { path: "/projects/ubuntu_thumbnails/" },
      { path: "/projects/kakao-clipboard/" },
      { path: "/projects/wine-explorer/" },
      { path: "/projects/no_animation/" },
    ],
  },
  {
    label: "AI",
    entries: [
      { path: "/ai/riemann/" },
      { path: "/ai/php2shell/" },
      { path: "/ai/gemini-4/" },
      { path: "/ai/ai-core/" },
      { path: "/ai/si-executive-order/" },
      { path: "/ai/gpt-6-1-sol/" },
      { path: "/ai/claude-code/" },
      { path: "/ai/claude-opus-5-5/" },
      { path: "/ai/gpt-6-sol-luna/" },
    ],
  },
  {
    label: "Wellness",
    entries: [
      { path: "/wellness/psyllium/" },
      { path: "/wellness/olive-oil/" },
      { path: "/wellness/nasal-irrigation/" },
      { path: "/wellness/ht08/" },
      { path: "/wellness/melatonin/" },
      { path: "/wellness/cervical-abrasion/" },
      { path: "/wellness/barbell-squat/" },
    ],
  },
  {
    label: "Humanities",
    entries: [
      { path: "/humanities/nobel-2026/" },
      { path: "/humanities/nordvik/" },
      { path: "/humanities/north-sentinel/" },
      { path: "/humanities/rongorongo/" },
      { path: "/humanities/baroque/" },
    ],
  },
  {
    label: "Design",
    entries: [
      { path: "/design/liquid-glass/" },
      { path: "/design/google-redesign/" },
      { path: "/design/gerald-genta/" },
      { path: "/design/bauhaus/" },
    ],
  },
  {
    label: "Brands",
    entries: [
      { path: "/brands/nomos/" },
      { path: "/brands/frederique-constant/" },
      { path: "/brands/kz/" },
      { path: "/brands/aestrua/" },
      { path: "/brands/jinhao/" },
      { path: "/brands/desker/" },
    ],
  },
  {
    label: "Finance",
    entries: [
      { path: "/finance/hyundai-zero/" },
      { path: "/finance/shinhan-cheum/" },
      { path: "/finance/sp500-etf/" },
      { path: "/finance/parking-cma/" },
      { path: "/finance/berkshire/" },
      { path: "/finance/bitcoin/" },
    ],
  },
  {
    label: "Products",
    entries: [
      { path: "/products/tweek/" },
      { path: "/products/simplenote/" },
      { path: "/products/roadster/" },
      { path: "/products/audio-interface/" },
      { path: "/products/pinta/" },
      { path: "/products/kurutoga/" },
      { path: "/products/cx31993/" },
      { path: "/products/cleansing-milk/" },
      { path: "/products/fidget/" },
      { path: "/products/thinkpad/" },
      { path: "/products/aeron/" },
    ],
  },
];

export const sidebar = sections;

export function getSidebarEntryTitle(entry: SidebarEntry) {
  const slug = entry.path.replace(/^\/|\/$/g, '');
  const documentPath = `../content/${slug}.md`;
  return getArticleTitle(slug, articleMarkdown[documentPath] || '', articleModules[documentPath]?.frontmatter?.title);
}
