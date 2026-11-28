import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import remarkDirective from 'remark-directive';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import remarkBlogMarkdown from './src/lib/remark-blog-markdown.mjs';
import rehypeSourceAlias from './src/lib/rehype-source-alias.mjs';

export default defineConfig({
  site: 'https://kmbzn.com',
  base: '/',
  trailingSlash: 'ignore',
  redirects: {
    '/design/google-icon-redesign-2026': { destination: '/design/google-redesign', status: 301 },
    '/finance/parking-account-cma': { destination: '/finance/parking-cma', status: 301 },
    '/humanities/nobel-prize-2026': { destination: '/humanities/nobel-2026', status: 301 },
    '/projects/clipboard_image_kakaotalk_ubuntu': { destination: '/projects/kakao-clipboard', status: 301 },
    '/projects/wine_without_explorer': { destination: '/projects/wine-explorer', status: 301 },
    '/wellness/extra-virgin-olive-oil': { destination: '/wellness/olive-oil', status: 301 },
    '/os/clipboard_image_kakaotalk_ubuntu': { destination: '/projects/kakao-clipboard', status: 301 },
    '/os/dunggeunmo': { destination: '/projects/dunggeunmo', status: 301 },
    '/os/no_animation': { destination: '/projects/no_animation', status: 301 },
    '/os/ubuntu_thumbnails': { destination: '/projects/ubuntu_thumbnails', status: 301 },
    '/os/wine_without_explorer': { destination: '/projects/wine-explorer', status: 301 },
    '/os/winemoji': { destination: '/projects/winemoji', status: 301 },
    '/wellness/adb-mono-screen': { destination: '/projects/adb-mono-screen', status: 301 },
  },
  markdown: {
    remarkPlugins: [remarkDirective, remarkMath, remarkBlogMarkdown],
    rehypePlugins: [rehypeKatex, rehypeSourceAlias],
  },
  integrations: [tailwind()]
});
