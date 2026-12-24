// Web app manifest: name, colours and icon used when the page is added to a phone's home screen.
import type { APIRoute } from 'astro';
import { company } from '../data/site';

export const GET: APIRoute = () => {
  const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
  const manifest = {
    name: `${company.name}. Wnioski o dotacje`,
    short_name: company.name,
    lang: 'pl',
    start_url: base,
    scope: base,
    display: 'browser',
    background_color: '#eef2f6',
    theme_color: '#b9d5f1',
    icons: [
      { src: `${base}icon-192.png`, sizes: '192x192', type: 'image/png' },
      { src: `${base}icon-512.png`, sizes: '512x512', type: 'image/png' },
    ],
  };
  return new Response(JSON.stringify(manifest, null, 2), { headers: { 'Content-Type': 'application/manifest+json; charset=utf-8' } });
};
