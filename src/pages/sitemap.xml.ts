// Sitemap for Google Search Console and Bing Webmaster Tools.
import type { APIRoute } from 'astro';
import { checkedOn, pages } from '../data/pages';
import { canonicalUrl } from '../lib/urls';

export const GET: APIRoute = ({ site }) => {
  // The date of the last real check of the content, not of the build: search engines ignore dates that always change
  const entry = (path: string): string => `  <url><loc>${canonicalUrl(site, path)}</loc><lastmod>${checkedOn.iso}</lastmod></url>`;
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${['', ...pages.map((p) => `${p.slug}/`)].map(entry).join('\n')}
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
