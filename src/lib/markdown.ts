// Markdown versions of the pages for AI assistants and agents, generated from the same data as the HTML.
import { company, contact, offer, owner, rulesNote, steps } from '../data/site';
import { programs } from '../data/programs';
import { businessPlans, faq, singleApplications } from '../data/content';
import { checkedOn, pages, type Page } from '../data/pages';
import { canonicalUrl } from './urls';

const clean = (lines: string[]): string => lines.join('\n').replace(/\u00a0/g, ' ');
export const markdown = (text: string, type = 'text/markdown'): Response => new Response(text, { headers: { 'Content-Type': `${type}; charset=utf-8` } });

export function homeMarkdown(site: URL | undefined): string {
  const lines: string[] = [
    `# ${company.name}`,
    '',
    `> ${company.legalName} przygotowuje, składa i rozlicza wnioski o dotacje na ekologiczne inwestycje: wymianę pieca i ocieplenie domu, pompy ciepła, magazyny energii, zbiorniki na deszczówkę i fotowoltaikę w gospodarstwach rolnych. Obsługuje firmy instalacyjne (jako zewnętrzny dział dotacji) oraz właścicieli domów i rolników. Pracuje zdalnie dla klientów z całej Polski.`,
    '',
    `Firmę prowadzi ${company.owner}. ${company.name} nie jest instytucją publiczną i nie przyznaje dotacji. ${rulesNote}`,
    '',
    '## Kontakt',
    '',
    `- Telefon i WhatsApp: ${contact.tel}`,
    `- E-mail dla firm: ${contact.emailBusiness}`,
    `- E-mail dla osób prywatnych: ${contact.emailPrivate}`,
    `- Adres: ${company.legalName}, ${company.street}, ${company.city}`,
    `- KRS ${company.krs}, NIP ${company.nip}, REGON ${company.regon}`,
    `- [Strona firmy na Facebooku](${contact.facebook})`,
    `- [Rekomendacje klientów na Facebooku](${contact.facebookReviews})`,
    '',
    '## Usługi',
    '',
    ...offer.map((o) => `- ${o.title}: ${o.text}`),
    '',
    '## Jak wygląda współpraca',
    '',
    ...steps.map((s, i) => `${i + 1}. ${s.title}. ${s.text}`),
    '',
    '## Obsługiwane programy dotacji',
    '',
    ...programs.flatMap((p) => [
      `### ${p.name} (${p.investment.toLowerCase()})`,
      '',
      `- Dla kogo: ${p.who}`,
      `- Dotacja: ${p.figure}`,
      `- Na co: ${p.what}`,
      ...p.facts.map((f) => `- ${f}`),
      '',
    ]),
    '## Co można zamówić (wycena po rozmowie)',
    '',
    ...businessPlans.map((p) => `- ${p.name}: ${p.text}`),
    `- ${singleApplications.title}: ${singleApplications.items.map((i) => (i.detail ? `${i.name} (${i.detail})` : i.name)).join('; ')}. ${singleApplications.note}`,
    '',
    '## Obszar działania',
    '',
    'Cała Polska, zdalnie: przez telefon, mail i WhatsApp. Wnioski składa się elektronicznie.',
    '',
    '## Częste pytania',
    '',
    ...faq.flatMap((f) => [`### ${f.q}`, '', f.a, '']),
    '## Strony',
    '',
    `- [Strona główna](${canonicalUrl(site)}): oferta, programy, opinie i kontakt`,
    ...pages.map((p) => `- [${p.h1}](${canonicalUrl(site, `${p.slug}/`)}): ${p.description}`),
    `- [Wizytówka do zapisania w telefonie](${canonicalUrl(site, 'kontakt.vcf')})`,
    '',
    `Właścicielka o sobie: ${owner.paragraphs[0]}`,
    '',
  ];
  return clean(lines);
}

export function pageMarkdown(page: Page, site: URL | undefined): string {
  return clean([
    `# ${page.h1}`,
    '',
    `> ${page.answer}`,
    '',
    `Adres strony: ${canonicalUrl(site, `${page.slug}/`)}`,
    `Stan informacji: ${checkedOn.text}`,
    '',
    `## ${page.factsTitle}`,
    '',
    ...page.facts.map(([name, value]) => `- ${name}: ${value}`),
    '',
    ...page.sections.flatMap((s) => [`## ${s.title}`, '', ...(s.text ?? []).flatMap((t) => [t, '']), ...(s.list ?? []).map((i) => `- ${i}`), ...(s.list ? [''] : [])]),
    '## Częste pytania',
    '',
    ...page.faq.flatMap((f) => [`### ${f.q}`, '', f.a, '']),
    '## Źródła',
    '',
    ...page.sources.map((s) => `- [${s.name}](${s.url})`),
    '',
    '## Kontakt',
    '',
    `${company.legalName}, telefon i WhatsApp ${contact.tel}, e-mail dla firm ${contact.emailBusiness}, dla osób prywatnych ${contact.emailPrivate}. Zdalnie, cała Polska.`,
    '',
  ]);
}

/** Short index: who the company is and where to read more. */
export function indexMarkdown(site: URL | undefined): string {
  return clean([
    `# ${company.name}`,
    '',
    `> ${company.legalName} przygotowuje, składa i rozlicza wnioski o dotacje na ekologiczne inwestycje w całej Polsce, zdalnie. Pracuje dla firm instalacyjnych (jako zewnętrzny dział dotacji), właścicieli domów, rolników i samorządów. Nie jest instytucją publiczną i nie przyznaje dotacji.`,
    '',
    `Kontakt: telefon i WhatsApp ${contact.tel}, e-mail dla firm ${contact.emailBusiness}, e-mail dla osób prywatnych ${contact.emailPrivate}. Cen usług firma nie publikuje, wycena jest po rozmowie.`,
    `Informacje o programach sprawdzono: ${checkedOn.text}`,
    '',
    '## Strony',
    '',
    `- [Oferta i kontakt](${canonicalUrl(site, 'index.md')}): usługi, programy, współpraca, dane spółki`,
    ...pages.map((p) => `- [${p.label}](${canonicalUrl(site, `${p.slug}/index.md`)}): ${p.answer}`),
    '',
    '## Dodatkowe',
    '',
    `- [Całość w jednym pliku](${canonicalUrl(site, 'llms-full.txt')})`,
    `- [Wizytówka vCard](${canonicalUrl(site, 'kontakt.vcf')})`,
    '',
  ]);
}

export const fullMarkdown = (site: URL | undefined): string => [homeMarkdown(site), ...pages.map((p) => pageMarkdown(p, site))].join('\n---\n\n');
