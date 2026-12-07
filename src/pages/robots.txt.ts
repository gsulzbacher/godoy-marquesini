import type { APIRoute } from 'astro';

// Prévia (github.io e previews da Vercel, com NAO_INDEXAR=true) bloqueia tudo.
// Produção libera e aponta o sitemap.
const naoIndexar = import.meta.env.NAO_INDEXAR === 'true' || process.env.NAO_INDEXAR === 'true';

export const GET: APIRoute = ({ site }) => {
  const corpo = naoIndexar
    ? 'User-agent: *\nDisallow: /\n'
    : `User-agent: *\nAllow: /\n\nSitemap: ${new URL(`${import.meta.env.BASE_URL.replace(/\/$/, '')}/sitemap-index.xml`, site).href}\n`;
  return new Response(corpo, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
