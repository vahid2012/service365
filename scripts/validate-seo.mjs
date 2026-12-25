import { readFileSync } from 'node:fs';

const readJson = (path) => JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'));

const pages = readJson('../src/data/urls.json');
const indexable = readJson('../src/data/indexable-slugs.json');
const llms = readFileSync(new URL('../public/llms.txt', import.meta.url), 'utf8');
const knownSlugs = new Set(pages.map((page) => page.slug));
const errors = [];

if (new Set(indexable).size !== indexable.length) {
  errors.push('indexable-slugs.json contains duplicate slugs.');
}

for (const slug of indexable) {
  if (!knownSlugs.has(slug)) errors.push(`Unknown indexable slug: ${slug}`);
  if (!/(دارو|دارویی|داروخانه|زالاتان|ریسپردال|کارودیلول)/.test(slug)) {
    errors.push(`Non-medicine page is not allowed in the current index policy: ${slug}`);
  }
}

const llmsSlugs = new Set();
for (const match of llms.matchAll(/https:\/\/service365\.ir\/([^\s)]+)/g)) {
  const rawPath = match[1].replace(/\/$/, '');
  if (!rawPath || rawPath === 'sitemap-index.xml') continue;
  llmsSlugs.add(decodeURIComponent(rawPath));
}
for (const slug of indexable) {
  if (!llmsSlugs.has(slug)) errors.push(`llms.txt is missing indexable page: ${slug}`);
}
for (const slug of llmsSlugs) {
  if (!indexable.includes(slug)) errors.push(`llms.txt links to a non-indexable page: ${slug}`);
}

if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}

console.log(`SEO content check passed: ${indexable.length} medicine pages are explicitly approved for indexing and listed in llms.txt.`);
