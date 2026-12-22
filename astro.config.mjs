
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://service365.ir',
  output: 'static',
  trailingSlash: 'always',

  integrations: [
    sitemap()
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
