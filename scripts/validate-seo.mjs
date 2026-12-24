import { readFileSync } from 'node:fs';

const readJson = (path) => JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'));

const pages = readJson('../src/data/urls.json');
const indexable = readJson('../src/data/indexable-slugs.json');
const generatedSource = readFileSync(new URL('../src/data/generated-content.ts', import.meta.url), 'utf8');
const llms = readFileSync(new URL('../public/llms.txt', import.meta.url), 'utf8');

const knownSlugs = new Set(pages.map((page) => page.slug));
const generatedSlugs = new Set(
  [...generatedSource.matchAll(/^\s*"([^"]+)"\s*:\s*\{/gm)].map((match) => match[1])
);
const errors = [];

if (new Set(indexable).size !== indexable.length) {
  errors.push('indexable-slugs.json contains duplicate slugs.');
}

for (const slug of indexable) {
  if (!knownSlugs.has(slug)) errors.push(`Unknown indexable slug: ${slug}`);
  if (generatedSlugs.has(slug)) errors.push(`Generated-only page must not be indexable: ${slug}`);
}

for (const match of llms.matchAll(/https:\/\/service365\.ir\/([^\s)]+)/g)) {
  const rawPath = match[1].replace(/\/$/, '');
  if (!rawPath || rawPath === 'sitemap-index.xml') continue;
  const slug = decodeURIComponent(rawPath);
  if (!indexable.includes(slug)) {
    errors.push(`llms.txt links to a page that is not indexable: ${slug}`);
  }
}

if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}

console.log(`SEO content check passed: ${indexable.length} reviewed pages are indexable; generated-only pages are excluded.`);
