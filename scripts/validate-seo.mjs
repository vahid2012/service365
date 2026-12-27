import { readFileSync } from 'node:fs';

const readJson = (path) => JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'));

const pages = readJson('../src/data/urls.json');
const indexable = readJson('../src/data/indexable-slugs.json');
const llms = readFileSync(new URL('../public/llms.txt', import.meta.url), 'utf8');
const knownSlugs = new Set(pages.map((page) => page.slug));
const errors = [];

if (!Array.isArray(pages) || pages.length === 0) {
  errors.push('urls.json must contain a non-empty array of page records.');
}

const pageSlugs = pages.map((page) => page.slug);
if (new Set(pageSlugs).size !== pageSlugs.length) {
  errors.push('urls.json contains duplicate page slugs.');
}

if (!Array.isArray(indexable)) {
  errors.push('indexable-slugs.json must contain an array of explicitly approved slugs.');
} else {
  if (new Set(indexable).size !== indexable.length) {
    errors.push('indexable-slugs.json contains duplicate slugs.');
  }

  for (const slug of indexable) {
    if (!knownSlugs.has(slug)) errors.push('Unknown indexable slug: ' + slug);
  }
}

const approvedSlugs = Array.isArray(indexable) ? indexable : [];
const llmsSlugs = new Set();
for (const match of llms.matchAll(/https:\/\/service365\.ir\/([^\s)]+)/g)) {
  const rawPath = match[1].replace(/\/$/, '');
  if (!rawPath || rawPath === 'sitemap-index.xml') continue;
  llmsSlugs.add(decodeURIComponent(rawPath));
}

for (const slug of approvedSlugs) {
  if (!llmsSlugs.has(slug)) errors.push('llms.txt is missing indexable page: ' + slug);
}
for (const slug of llmsSlugs) {
  if (!approvedSlugs.includes(slug)) errors.push('llms.txt links to a non-indexable page: ' + slug);
}

if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}

console.log(
  'SEO content check passed: ' + pages.length + ' known pages; ' +
  approvedSlugs.length + ' explicitly approved indexable pages; llms.txt is aligned.'
);
