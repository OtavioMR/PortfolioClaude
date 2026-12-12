import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://otaviomr.github.io',
  integrations: [sitemap()],
  server: { host: true },
  vite: {
    server: {
      cors: true,
      allowedHosts: true,
    },
  },
  markdown: {
    shikiConfig: { themes: { light: 'min-light', dark: 'min-dark' }, wrap: true },
  },
});
