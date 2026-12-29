// Crawling rules. Search engines and AI search crawlers are all welcome.
// Note: crawlers read robots.txt only from the root of a host, so this file
// takes effect once the site runs on its own domain (SITE_BASE="/").
import type { APIRoute } from 'astro';
import { canonicalUrl } from '../lib/urls';

export const GET: APIRoute = ({ site }) => {
  const body = [
    'User-agent: *',
    'Allow: /',
    '',
    '# AI search and assistant crawlers, named so the permission is explicit',
    ...['OAI-SearchBot', 'OAI-AdsBot', 'ChatGPT-User', 'GPTBot', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'Bingbot'].flatMap((bot) => [
      `User-agent: ${bot}`,
      'Allow: /',
      '',
    ]),
    `Sitemap: ${canonicalUrl(site, 'sitemap.xml')}`,
    '',
  ];
  return new Response(body.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
