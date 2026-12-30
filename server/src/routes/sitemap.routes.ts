import { Router } from 'express';

export const sitemapRouter = Router();

// The studio has two views, each published in Uzbek and Russian. Other
// parameters select a plan, referral or filter and don't define a new page.
const site = 'https://giometrie.uz';
const entries = ['/', '/catalog'].flatMap((path) => {
  const uz = site + path;
  const ru = uz + '?lang=ru';
  return [uz, ru].map((url) => `  <url>
    <loc>${url}</loc>
    <xhtml:link rel="alternate" hreflang="uz" href="${uz}" />
    <xhtml:link rel="alternate" hreflang="ru" href="${ru}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${uz}" />
  </url>`);
});

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join('\n')}
</urlset>`;

sitemapRouter.get('/sitemap.xml', (_req, res) => {
  res.type('application/xml').send(sitemap);
});
