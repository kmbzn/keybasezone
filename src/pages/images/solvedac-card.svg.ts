import type { APIRoute } from 'astro';
import snapshot from '../../data/solvedac-card.svg?raw';

const referenceUrl = 'https://github-readme-solvedac.hyp3rflow.vercel.app/api/?handle=kmbzn24';

const darkMode = `
  @media (prefers-color-scheme: dark) {
    [data-testid="card-bg"] { fill: #010000; stroke: none; }
    .header { fill: #fff; }
    .bio, .item-title, .item-number { color: #fff; }
  }
`;

export const GET: APIRoute = async () => {
  let card = snapshot;
  try {
    const response = await fetch(referenceUrl, { signal: AbortSignal.timeout(5000) });
    if (response.ok && response.headers.get('content-type')?.startsWith('image/svg+xml')) {
      const svg = await response.text();
      if (svg.includes('data-testid="card-bg"') && svg.includes('class="header"')) {
        card = svg;
      }
    }
  } catch {
    // Keep the reference snapshot available during upstream outages.
  }

  return new Response(card.replace(/Hangyang/g, 'Hanyang').replace('</style>', `${darkMode}</style>`), {
    headers: { 'Content-Type': 'image/svg+xml; charset=utf-8' },
  });
};
