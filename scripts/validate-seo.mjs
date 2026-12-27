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
  const approvedTopic = /(دارو|دارویی|داروخانه|زالاتان|ریسپردال|کارودیلول)/.test(slug);
  const approvedBoilerRepair = /^(تعمیر-پکیج-در-(دامغان|میاندوآب|نیشابور|سمنان|شاهرود|گرمسار|بوکان|اراک)|تعمیرکار-پکیج-در-آمل)$/.test(slug);
  const approvedCommercial = /^(فروش-سبد-پلاستیکی-تسمه-ای|فروش-صنایع-دستی|خدمات-صادرات-واردات-در-ارومیه|نمایندگی-بازرگانی-در-ارومیه)$/.test(slug);
  if (!approvedTopic && !approvedBoilerRepair && !approvedCommercial) {
    errors.push(`Page is not allowed by the current indexation policy: ${slug}`);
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

console.log(`SEO content check passed: ${indexable.length} pages are explicitly approved for indexing and listed in llms.txt.`);
