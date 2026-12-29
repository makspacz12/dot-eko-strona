// Tells Bing and other IndexNow search engines that the pages have changed. ChatGPT search uses Bing's index too.
// Usage, after the new files are online: node tools/indexnow.mjs https://domena.pl
import { readdirSync } from 'node:fs';

const site = new URL(process.argv[2]);
const key = readdirSync(new URL('../public/', import.meta.url)).find((f) => /^[0-9a-f]{32}\.txt$/.test(f)).replace('.txt', '');
const sitemap = await (await fetch(new URL('/sitemap.xml', site))).text();
const urlList = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]).filter((u) => new URL(u).host === site.host);
if (!urlList.length) throw new Error('The sitemap holds no address on this domain. Was the site built with SITE_URL?');
const answer = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: site.host, key, keyLocation: new URL(`/${key}.txt`, site).href, urlList }),
});
console.log(`${urlList.length} addresses sent, answer ${answer.status}`);
if (!answer.ok) process.exit(1);
