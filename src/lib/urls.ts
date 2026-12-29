// Addresses of the site, built from the Astro config so they follow a change of domain.
export const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');

/** Absolute address on the host this build is made for. */
export function siteUrl(site: URL | undefined, path = ''): string {
  return new URL(base + path.replace(/^\//, ''), site ?? 'https://makspacz12.github.io').href;
}

/**
 * The one address search engines should index. While a copy of the site also runs on GitHub Pages,
 * that copy is built with CANONICAL_URL set to the real domain, so the two do not compete.
 */
export function canonicalUrl(site: URL | undefined, path = ''): string {
  const main = import.meta.env.CANONICAL_URL ?? process.env.CANONICAL_URL;
  return main ? new URL(path.replace(/^\//, ''), main.replace(/\/?$/, '/')).href : siteUrl(site, path);
}
