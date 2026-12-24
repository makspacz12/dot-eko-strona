// @ts-check
import { defineConfig } from 'astro/config';

// The site is served from https://makspacz12.github.io/dot-eko-strona/ on GitHub Pages.
// For a custom domain set SITE_URL to the domain and SITE_BASE to "/".
export default defineConfig({
  site: process.env.SITE_URL ?? 'https://makspacz12.github.io',
  base: process.env.SITE_BASE ?? '/dot-eko-strona',
  build: {
    // Small stylesheets go straight into the HTML so the first paint needs no extra request
    inlineStylesheets: 'always',
  },
});
