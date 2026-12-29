# Notes for AI coding agents

This repository holds the website of Dot-Eko Sp. z o.o. (subsidy applications, Starachowice, Poland).
The page is in Polish. Read this file before changing anything.

## Where things live

- `src/data/site.ts`: company data, contact, hero, offer, process steps, owner block, service area, SEO title and description.
- `src/data/programs.ts`: subsidy programmes (amounts and dates).
- `src/data/content.ts`: ways to work together, customer recommendations, FAQ. The site shows no prices of the company's services; do not add them.
- `src/data/pages.ts`: subpages (one per programme and one for installers). `checkedOn` is the date of the last real fact check; never change it without checking.
- `src/lib/markdown.ts`: Markdown versions, `llms.txt` and `llms-full.txt`, generated from the data files.
- `public/.htaccess`: Apache rules for home.pl (https, no www, Markdown for agents, caching). Test it on a real Apache after changes.
- `src/components/*.astro`: one component per section, styles scoped to the component.
- `src/lib/schema.ts`: schema.org data, built from the data files.
- `src/lib/animations/`: the saved animations of the hero deck (`carousel.ts`, `riffle.ts`), chosen by `heroAnimation` in `src/data/site.ts`
  and played by `src/scripts/sheet.ts`. Do not delete the one that is not in use; the owner of the site wants to be able to switch back.
  The path is physically possible on purpose: no sheet passes through another. Keep it that way when you change timings,
  otherwise browsers that sort by depth and browsers that sort by z-index draw different pictures.
- `src/pages/llms.txt.ts`, `robots.txt.ts`, `sitemap.xml.ts`, `kontakt.vcf.ts`, `manifest.webmanifest.ts`: generated files.

Change texts in the data files, not in the components. `llms.txt`, the structured data and the contact card are
generated from the same data, so they follow automatically.

## Rules

1. Every fact must have a source: the company's Facebook page, its KRS entry, or the official programme pages
   (NFOŚiGW, WFOŚiGW, ARiMR). Do not invent prices, amounts, dates, reviews or claims of effectiveness.
2. Programme amounts and dates go out of date. When you touch them, check the current rules and update `rulesNote`.
3. Recommendations are short excerpts of public Facebook recommendations. Do not reword them and do not add new ones
   that are not on the Facebook page.
4. The owner block is written in the first person, in the owner's voice. Keep it that way.
5. No dash characters (en dash, em dash) in visible text. Wrap visible strings in `pl()` from `src/lib/typo.ts`.
6. Code comments are in English.
7. The page must work without JavaScript, respect `prefers-reduced-motion`, and have no horizontal scroll from 320 px up.
8. Keep it light: no client-side framework, no third-party scripts, no web fonts from other hosts.
9. No animation that runs all the time over a large area (drifting backgrounds, `backdrop-filter` on fixed elements).
   Such effects made the page stutter. Animate `opacity` or `transform` on small layers and stop when off screen.
10. No doorway pages: do not add pages that differ only by a town name or a keyword.

## Commands

```bash
npm install
npm run dev      # http://localhost:4321/dot-eko-strona/
npm run build    # type check (astro check) and static build to dist/
```

A push to `main` deploys to GitHub Pages through `.github/workflows/deploy.yml`.
A second workflow, `home-pl.yml`, uploads the site to home.pl once the repository variable `SITE_URL` is set.
