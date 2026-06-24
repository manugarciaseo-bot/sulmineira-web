import type { APIRoute } from 'astro';
import { routes } from '../i18n/routes';
import { SITE_URL } from '../site.config';

export const GET: APIRoute = () => {
  const urls = routes
    .map((r) => {
      const esUrl = SITE_URL + r.es;
      const enUrl = SITE_URL + r.en;
      const priority = (r.priority ?? 0.7).toFixed(1);
      // Una entrada por idioma, cada una declarando las alternativas hreflang.
      const langBlock = (selfUrl: string) => `  <url>
    <loc>${selfUrl}</loc>
    <xhtml:link rel="alternate" hreflang="es-AR" href="${esUrl}" />
    <xhtml:link rel="alternate" hreflang="en" href="${enUrl}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${esUrl}" />
    <changefreq>monthly</changefreq>
    <priority>${priority}</priority>
  </url>`;
      return langBlock(esUrl) + '\n' + langBlock(enUrl);
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
