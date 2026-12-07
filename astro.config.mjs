import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// O GitHub Pages serve em /godoy-marquesini/, a Vercel vai servir na raiz.
// Por isso base e site vêm de variável de ambiente: o mesmo código atende os dois.
// O domínio oficial é com www (o sem www redireciona pra ele na Vercel), e o canônico
// e o sitemap precisam apontar pro endereço que de fato responde.
export default defineConfig({
  site: process.env.SITE_URL ?? 'https://www.godoymarquesini.com.br',
  base: process.env.BASE_PATH ?? '/',
  trailingSlash: 'ignore',
  build: { inlineStylesheets: 'auto' },
  integrations: [
    sitemap({
      filter: (page) => !/\/404\/?$/.test(page) && !page.includes('/proposta'),
    }),
  ],
});
