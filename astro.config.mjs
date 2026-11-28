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
    '/ai/riemann-hypothesis': { destination: '/ai/riemann', status: 301 },
    '/brands/nomos-glashutte': { destination: '/brands/nomos', status: 301 },
    '/finance/berkshire-hathaway': { destination: '/finance/berkshire', status: 301 },
    '/finance/hyundai-card-zero': { destination: '/finance/hyundai-zero', status: 301 },
    '/finance/shinhan-card-cheum': { destination: '/finance/shinhan-cheum', status: 301 },
    '/humanities/baroque-music': { destination: '/humanities/baroque', status: 301 },
    '/humanities/north-sentinel-island': { destination: '/humanities/north-sentinel', status: 301 },
    '/products/aeron-chair': { destination: '/products/aeron', status: 301 },
    '/products/cx31993-dac': { destination: '/products/cx31993', status: 301 },
    '/products/fidget-toy': { destination: '/products/fidget', status: 301 },
    '/products/tesla-roadster': { destination: '/products/roadster', status: 301 },
    '/projects/adb-mono-screen': { destination: '/projects/monoscreen', status: 301 },
    '/wellness/psyllium-husk': { destination: '/wellness/psyllium', status: 301 },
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
    '/wellness/adb-mono-screen': { destination: '/projects/monoscreen', status: 301 },
  },
  markdown: {
    remarkPlugins: [remarkDirective, remarkMath, remarkBlogMarkdown],
    rehypePlugins: [rehypeKatex, rehypeSourceAlias],
  },
  integrations: [tailwind()]
});
