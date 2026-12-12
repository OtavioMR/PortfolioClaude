import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://otaviomr.github.io',
  integrations: [sitemap()],
  server: { host: true },
  // A barra de dev do Astro baixa vários scripts pesados (aria-query, axobject...) — deixa lento via ngrok
  devToolbar: { enabled: false },
  vite: {
    server: {
      cors: true,
      // Ao trocar de aba no celular o navegador derruba o websocket do HMR; o Vite então
      // recarrega a página inteira (volta pro topo). Desligado: salve e atualize na mão.
      hmr: false,
      allowedHosts: true,
    },
    // Permite abrir o `astro preview` (site já compilado) pelo ngrok também
    preview: { allowedHosts: true },
  },
  markdown: {
    shikiConfig: { themes: { light: 'min-light', dark: 'min-dark' }, wrap: true },
  },
});
