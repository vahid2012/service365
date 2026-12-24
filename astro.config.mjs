
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { readFileSync } from 'node:fs';

const indexableSlugs = JSON.parse(
  readFileSync(new URL('./src/data/indexable-slugs.json', import.meta.url), 'utf-8')
);

export default defineConfig({
  site: 'https://service365.ir',
  output: 'static',
  trailingSlash: 'always',

  integrations: [
    sitemap({
      filter: (page) => {
        const slug = decodeURIComponent(new URL(page).pathname).split('/').filter(Boolean).join('/');
        return slug === '' || indexableSlugs.includes(slug);
      }
    })
  ],

  vite: {
    plugins: [
      tailwindcss()
    ]
  },

  build: {
    format: 'directory'
  },

  compressHTML: true
});
