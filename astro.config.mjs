import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import tailwindcss from '@tailwindcss/vite';
import remarkDirective from 'remark-directive';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import remarkBlogMarkdown from './src/lib/remark-blog-markdown.mjs';
import rehypeSourceAlias from './src/lib/rehype-source-alias.mjs';

export default defineConfig({
  site: 'https://kmbzn.com',
  base: '/',
  trailingSlash: 'always',
  // Keep meaningful whitespace between inline elements (Astro 7 defaults to 'jsx').
  compressHTML: true,
  markdown: {
    processor: unified({
      remarkPlugins: [remarkDirective, remarkMath, remarkBlogMarkdown],
      rehypePlugins: [rehypeKatex, rehypeSourceAlias],
    }),
  },
  vite: { plugins: [tailwindcss()] },
});
