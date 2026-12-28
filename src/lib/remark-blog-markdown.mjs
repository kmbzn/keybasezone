import path from 'node:path';

const containerLabels = {
  info: 'INFO', note: 'NOTE', tip: 'TIP', warning: 'WARNING', caution: 'CAUTION',
  danger: 'DANGER', error: 'ERROR', important: 'IMPORTANT',
};

const ignoredHeadingKeywords = new Set(['참고', '출처', '참고 출처', '참고 자료', '요약', '결론', '마무리']);

function textContent(node) {
  if (typeof node.value === 'string') return node.value;
  return (node.children ?? []).map(textContent).join('');
}

function cleanKeyword(raw) {
  return raw
    .replace(/^\d+[.)]\s*/, '')
    .replace(/[?!.:]+$/, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function isConciseKeyword(term) {
  if (term.length < 2 || term.length > 32) return false;
  if (/^(?:https?:\/\/|\/|#|\d+(?:[.,]\d+)?%?$)/.test(term)) return false;
  if (/[.?!]\s|다$|요$|음$|함$|임$/.test(term)) return false;
  return true;
}

export function publicImageUrl(url, file) {
  if (/^(?:[a-z][a-z\d+.-]*:|\/|#)/i.test(url)) return url;
  const marker = `${path.sep}src${path.sep}content${path.sep}`;
  const sourcePath = file.path ?? file.history?.[0] ?? '';
  const markerIndex = sourcePath.lastIndexOf(marker);
  if (markerIndex < 0) return url;
  const documentPath = sourcePath.slice(markerIndex + marker.length);
  const documentDirectory = path.posix.dirname(documentPath.split(path.sep).join('/'));
  const splitAt = url.search(/[?#]/);
  const pathname = splitAt < 0 ? url : url.slice(0, splitAt);
  const suffix = splitAt < 0 ? '' : url.slice(splitAt);
  const publicPath = path.posix.normalize(path.posix.join('/', documentDirectory, pathname));
  return `${publicPath}${suffix}`;
}

function hProperties(node, className) {
  node.data ??= {};
  node.data.hName = 'div';
  node.data.hProperties = { className: [className] };
}

export default function remarkBlogMarkdown() {
  return (tree, file) => {
    let hasArticleTitle = false;
    let hasMath = false;
    const bodyHeadings = [];
    const proseChunks = [];
    const termCandidates = [];

    function visit(parent, inNeutralizedTitle = false) {
      for (const node of parent.children ?? []) {
        let isTitleNode = inNeutralizedTitle;
        if (node.type === 'math' || node.type === 'inlineMath') {
          hasMath = true;
        } else if (node.type === 'image') {
          node.url = publicImageUrl(node.url, file);
        } else if (node.type === 'delete') {
          node.data ??= {};
          node.data.hName = 'span';
          // GFM also parses single tildes (ranges like 1~9), so restore what was written.
          const start = node.position?.start.offset;
          const marker = String(file.value).startsWith('~~', start) ? '~~' : '~';
          node.children = [
            { type: 'text', value: marker },
            ...node.children,
            { type: 'text', value: marker },
          ];
        } else if (node.type === 'heading' && node.depth === 1 && !hasArticleTitle) {
          hasArticleTitle = true;
          isTitleNode = true;
          node.data ??= {};
          node.data.hName = 'div';
          node.data.hProperties = { className: ['article-title-source'], 'aria-hidden': 'true' };
        } else if (node.type === 'heading') {
          bodyHeadings.push(node);
        } else if (node.type === 'containerDirective') {
          const title = node.attributes?.title || '';
          node.data ??= {};
          node.data.hName = node.name === 'code-tabs' ? 'div' : node.name === 'details' ? 'details' : 'aside';
          node.data.hProperties = { className: ['custom-container', `custom-container-${node.name}`] };

          if (node.name === 'details') {
            node.children.unshift({
              type: 'paragraph',
              data: { hName: 'summary', hProperties: { className: ['custom-container-title'] } },
              children: [{ type: 'text', value: title || '자세히 보기' }],
            });
          } else if (node.name !== 'code-tabs') {
            node.children.unshift({
              type: 'paragraph',
              data: { hName: 'div', hProperties: { className: ['custom-container-title'] } },
              children: [{ type: 'text', value: title || containerLabels[node.name] || node.name.toUpperCase() }],
            });
          }
        } else if (node.type === 'paragraph' && textContent(node).trim().startsWith('@tab ')) {
          hProperties(node, 'code-tab-label');
        }

        if (!isTitleNode) {
          if (node.type === 'paragraph' || node.type === 'heading') {
            const text = textContent(node).trim();
            if (text && !text.startsWith('@tab ')) proseChunks.push(text);
          } else if (node.type === 'strong' || node.type === 'inlineCode') {
            const term = cleanKeyword(textContent(node));
            if (isConciseKeyword(term)) termCandidates.push(term);
          }
        }

        if (node.children && node.type !== 'code') visit(node, isTitleNode);
      }
    }

    visit(tree);

    // Normalize body heading hierarchy so pages never skip heading levels (e.g. H1 -> H3).
    if (bodyHeadings.length > 0) {
      for (const heading of bodyHeadings) {
        if (heading.depth < 2) heading.depth = 2;
      }
      const minDepth = Math.min(...bodyHeadings.map((heading) => heading.depth));
      const shift = minDepth > 2 ? minDepth - 2 : 0;
      let prevDepth = 1;
      for (const heading of bodyHeadings) {
        heading.depth = Math.max(2, Math.min(heading.depth - shift, prevDepth + 1));
        prevDepth = heading.depth;
      }
    }

    const seoSections = [];
    const seen = new Set();
    const seoKeywords = [];
    const addKeyword = (raw) => {
      const term = cleanKeyword(raw);
      const key = term.toLowerCase();
      if (!term || ignoredHeadingKeywords.has(term) || seen.has(key)) return;
      seen.add(key);
      seoKeywords.push(term);
    };

    for (const heading of bodyHeadings) {
      const headingText = cleanKeyword(textContent(heading));
      if (!headingText || ignoredHeadingKeywords.has(headingText)) continue;
      if (heading.depth <= 3) seoSections.push(headingText);
      if (headingText.length <= 40) addKeyword(headingText);
    }
    for (const term of termCandidates) {
      if (seoKeywords.length >= 16) break;
      addKeyword(term);
    }

    const wordCount = proseChunks
      .join(' ')
      .split(/\s+/)
      .filter(Boolean)
      .length;

    file.data.astro ??= {};
    file.data.astro.frontmatter ??= {};
    file.data.astro.frontmatter.hasMath = hasMath;
    file.data.astro.frontmatter.seoSections = seoSections;
    file.data.astro.frontmatter.seoKeywords = seoKeywords;
    file.data.astro.frontmatter.wordCount = wordCount;
  };
}
