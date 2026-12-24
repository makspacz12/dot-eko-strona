// Plain-text summary of the page for AI assistants and agents (the llms.txt convention).
// Generated from the same data files as the page, so the two never drift apart.
import type { APIRoute } from 'astro';
import { company, contact, offer, owner, rulesNote, steps } from '../data/site';
import { regions } from '../data/map';
import { programs } from '../data/programs';
import { businessPlans, faq, priceGroups } from '../data/content';
import { siteUrl } from '../lib/urls';

export const GET: APIRoute = ({ site }) => {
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
      `- Cena usługi Dot-Eko: ${p.service}`,
      '',
    ]),
    '## Cennik 2026 (ceny netto, usługi zwolnione z VAT)',
    '',
    ...businessPlans.map((p) => `- ${p.name}: ${p.price} ${p.unit}. ${p.text}`),
    ...priceGroups.flatMap((g) => g.items.map((i) => `- ${i.name}: ${i.price}`)),
    '',
    '## Obszar działania',
    '',
    'Cała Polska, zdalnie: przez telefon, mail i WhatsApp. Wnioski składa się elektronicznie.',
    '',
    `Województwa: ${regions.map((r) => r.name).join(', ')}.`,
    '',
    '## Częste pytania',
    '',
    ...faq.flatMap((f) => [`### ${f.q}`, '', f.a, '']),
    '## Strony',
    '',
    `- [Strona główna](${siteUrl(site)}): oferta, programy, cennik, opinie i kontakt`,
    `- [Wizytówka do zapisania w telefonie](${siteUrl(site, 'kontakt.vcf')})`,
    '',
    `Właścicielka o sobie: ${owner.paragraphs[0]}`,
    '',
  ];
  return new Response(lines.join('\n').replace(/\u00a0/g, ' '), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
