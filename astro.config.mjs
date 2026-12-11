import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://otaviomr.github.io',
  integrations: [sitemap()],
  markdown: {
    shikiConfig: { themes: { light: 'min-light', dark: 'min-dark' }, wrap: true },
  },
});
