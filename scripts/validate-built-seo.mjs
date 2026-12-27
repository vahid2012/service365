import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';

const root = path.resolve('dist');
const indexable = JSON.parse(
  await readFile(new URL('../src/data/indexable-slugs.json', import.meta.url), 'utf8')
);
const pages = JSON.parse(
  await readFile(new URL('../src/data/urls.json', import.meta.url), 'utf8')
);
const errors = [];
const knownSlugs = new Set(pages.map((page) => page.slug));

if (new Set(indexable).size !== indexable.length) {
  errors.push('Index policy contains duplicate slugs.');
}
for (const slug of indexable) {
  if (!knownSlugs.has(slug)) errors.push('Index policy references an unknown page: /' + slug + '/');
}

async function walk(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...await walk(fullPath));
    else files.push(fullPath);
  }
  return files;
}

const files = await walk(root);
const htmlFiles = files.filter((file) => file.endsWith('.html'));
const expectedHtmlCount = pages.length + 2;

if (htmlFiles.length !== expectedHtmlCount) {
  errors.push('Expected ' + expectedHtmlCount + ' generated HTML pages; found ' + htmlFiles.length + '.');
}

for (const slug of indexable) {
  const file = path.join(root, slug, 'index.html');
  try {
    const html = await readFile(file, 'utf8');
    if (!/<meta\\s+name=["']robots["']\\s+content=["']index,\\s*follow["']/i.test(html)) {
      errors.push('Approved indexable page has missing or unexpected robots directive: /' + slug + '/');
    }
  } catch {
    errors.push('Missing generated HTML for approved indexable page: /' + slug + '/');
  }
}

for (const file of htmlFiles) {
  const relative = path.relative(root, file).split(path.sep).join('/');
  const slug = relative === 'index.html' || relative === '404.html'
    ? ''
    : relative.replace(/\\/index\\.html$/, '');
  if (!slug || indexable.includes(decodeURIComponent(slug))) continue;

  const html = await readFile(file, 'utf8');
  if (!/<meta\\s+name=["']robots["']\\s+content=["']noindex,\\s*follow["']/i.test(html)) {
    errors.push('Non-approved page must be marked noindex, follow: /' + slug + '/');
  }
}

const titlePlaceholder = '$' + '{title}';
const slugPlaceholder = '$' + '{slug}';
for (const file of htmlFiles) {
  const html = await readFile(file, 'utf8');
  if (html.includes(titlePlaceholder) || html.includes(slugPlaceholder)) {
    errors.push('Unexpanded template placeholder found in ' + path.relative(root, file) + '.');
  }
}

const home = await readFile(path.join(root, 'index.html'), 'utf8');
for (const slug of indexable) {
  const rawPath = '/' + slug + '/';
  const encodedPath = encodeURI(rawPath);
  if (!home.includes('href="' + encodedPath + '"') && !home.includes('href="' + rawPath + '"')) {
    errors.push('Homepage is missing an internal link to /' + slug + '/');
  }
}

const sitemapFiles = files.filter((file) => /^sitemap-\\d+\\.xml$/.test(path.basename(file)));
const sitemapUrls = new Set();
for (const file of sitemapFiles) {
  const xml = await readFile(file, 'utf8');
  for (const match of xml.matchAll(/<loc>([^<]+)<\\/loc>/g)) {
    const url = new URL(match[1]);
    const normalizedPath = decodeURIComponent(url.pathname).replace(/^\\/+|\\/+$/g, '');
    sitemapUrls.add(normalizedPath);
  }
}

const expectedSitemapPaths = new Set(['', ...indexable]);
if (sitemapUrls.size !== expectedSitemapPaths.size) {
  errors.push('Expected ' + expectedSitemapPaths.size + ' sitemap URLs; found ' + sitemapUrls.size + '.');
}
for (const slug of expectedSitemapPaths) {
  if (!sitemapUrls.has(slug)) errors.push('Missing expected sitemap URL: /' + slug + '/');
}
for (const slug of sitemapUrls) {
  if (!expectedSitemapPaths.has(slug)) errors.push('Unexpected URL in sitemap: /' + slug + '/');
}

if (errors.length) {
  console.error(errors.join('\\n'));
  process.exit(1);
}

console.log(
  'Built SEO validation passed: ' + htmlFiles.length + ' HTML pages, ' +
  indexable.length + ' explicitly approved indexable pages, ' + sitemapUrls.size +
  ' sitemap URLs, and no unexpanded placeholders.'
);
