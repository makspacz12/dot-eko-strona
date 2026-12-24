// Absolute address of the site, built from the Astro config so it follows a change of domain.
export function siteUrl(site: URL | undefined, path = ''): string {
  const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
  return new URL(base + path.replace(/^\//, ''), site ?? 'https://makspacz12.github.io').href;
}
