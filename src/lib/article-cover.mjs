import { existsSync } from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const categoryLabels = {
  a: 'Study notes', ai: 'AI', brands: 'Brands', cs: 'Computer science',
  db: 'Databases', design: 'Design', ds: 'Data science', finance: 'Finance', humanities: 'Humanities',
  mp: 'Microprocessors', pl: 'Programming languages', products: 'Products', projects: 'Projects',
  rc: 'Research', se: 'Software engineering', wellness: 'Wellness',
};

function getCoverImage(cover) {
  if (typeof cover !== 'string' || !cover.trim()) return '';
  const image = cover.trim();
  if (/^(?:https?:|data:)/i.test(image)) return image;
  if (!image.startsWith('/')) return '';
  const localPath = image.split(/[?#]/)[0];
  return existsSync(path.join(process.cwd(), 'public', localPath.slice(1))) ? image : '';
}

export async function getCoverColors(coverImage, fallbackHue) {
  const fallback = { coverHue: fallbackHue, coverSaturation: 40 };
  try {
    let imageSource;
    if (coverImage?.startsWith('/') && !coverImage.startsWith('//')) {
      const publicRoot = path.resolve(process.cwd(), 'public');
      const localPath = coverImage.split(/[?#]/)[0].slice(1);
      const imagePath = path.resolve(publicRoot, localPath);
      if (!imagePath.startsWith(publicRoot + path.sep)) return fallback;
      imageSource = imagePath;
    } else if (/^https?:\/\//i.test(coverImage ?? '')) {
      const response = await fetch(coverImage, { signal: AbortSignal.timeout(4000) });
      if (!response.ok) return fallback;
      imageSource = Buffer.from(await response.arrayBuffer());
    } else {
      return fallback;
    }

    const { data, info } = await sharp(imageSource)
      .resize(64, 64, { fit: 'inside' })
      .ensureAlpha()
      .raw()
      .toBuffer({ resolveWithObject: true });

    const hueBinCount = 36;
    const hueBinSize = 360 / hueBinCount;
    const hueWeights = new Array(hueBinCount).fill(0);
    const coloredPixels = [];
    let visibleWeight = 0;
    let chromaSum = 0;
    for (let index = 0; index < data.length; index += info.channels) {
      const alpha = data[index + 3] / 255;
      if (alpha < 0.1) continue;

      const red = data[index] / 255;
      const green = data[index + 1] / 255;
      const blue = data[index + 2] / 255;
      const max = Math.max(red, green, blue);
      const min = Math.min(red, green, blue);
      const delta = max - min;
      visibleWeight += alpha;
      chromaSum += delta * alpha;
      if (delta < 0.08) continue;

      let hue;
      if (max === red) hue = 60 * (((green - blue) / delta) % 6);
      else if (max === green) hue = 60 * ((blue - red) / delta + 2);
      else hue = 60 * ((red - green) / delta + 4);
      if (hue < 0) hue += 360;

      const weight = alpha;
      hueWeights[Math.floor(hue / hueBinSize) % hueBinCount] += weight;
      coloredPixels.push({ hue, weight });
    }
    const coverSaturation = visibleWeight ? Math.min(40, Math.round(100 * chromaSum / visibleWeight)) : 0;
    if (!coloredPixels.length) return { coverHue: fallbackHue, coverSaturation: 0 };

    let dominantBin = 0;
    let dominantWeight = -1;
    for (let bin = 0; bin < hueBinCount; bin += 1) {
      let neighborhoodWeight = 0;
      for (let offset = -2; offset <= 2; offset += 1) {
        neighborhoodWeight += hueWeights[(bin + offset + hueBinCount) % hueBinCount];
      }
      if (neighborhoodWeight > dominantWeight) {
        dominantBin = bin;
        dominantWeight = neighborhoodWeight;
      }
    }

    const dominantHue = (dominantBin + 0.5) * hueBinSize;
    let sin = 0;
    let cos = 0;
    for (const { hue, weight } of coloredPixels) {
      const distance = Math.abs(((hue - dominantHue + 540) % 360) - 180);
      if (distance > 25) continue;
      const radians = hue * Math.PI / 180;
      sin += Math.sin(radians) * weight;
      cos += Math.cos(radians) * weight;
    }
    const hue = sin === 0 && cos === 0 ? dominantHue : Math.atan2(sin, cos) * 180 / Math.PI + 360;
    return { coverHue: Math.round(hue) % 360, coverSaturation };
  } catch {
    return fallback;
  }
}

export function getArticleCover(slug, markdown, frontmatter = {}) {
  const categoryKey = slug.split('/')[0];
  const coverHue = [...slug].reduce((hue, char) => (hue * 31 + char.charCodeAt(0)) % 360, 17);
  const coverPattern = [...slug].reduce((sum, char) => sum + char.charCodeAt(0), 0) % 6;
  return {
    category: frontmatter.category === false ? '' : (categoryLabels[categoryKey] ?? categoryKey.charAt(0).toUpperCase() + categoryKey.slice(1)),
    coverHue,
    coverPattern,
    coverImage: getCoverImage(frontmatter.cover),
    deck: frontmatter.description || '',
  };
}
