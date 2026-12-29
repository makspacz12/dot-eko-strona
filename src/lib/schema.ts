// Structured data (schema.org) for search engines. Everything here repeats what the page shows.
import { company, contact, offer, owner, seo } from '../data/site';
import { businessPlans, faq, singleApplications } from '../data/content';
import { checkedOn, type Page } from '../data/pages';

const questionList = (list: readonly { q: string; a: string }[]) => list.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } }));

/** `url` is the address of the home page; `page` is set on subpages. */
export function buildSchema(url: string, image: string, page?: Page): object {
  const [postalCode = '', ...town] = company.city.split(' ');
  const business = {
    '@type': 'ProfessionalService',
    '@id': `${url}#firma`,
    name: company.name,
    legalName: company.legalName,
    description: seo.description,
    url,
    image,
    telephone: contact.tel,
    email: contact.emailBusiness,
    taxID: company.nip,
    founder: { '@type': 'Person', name: company.owner, jobTitle: 'Właścicielka', description: owner.paragraphs[0] },
    address: {
      '@type': 'PostalAddress',
      streetAddress: company.street.replace(/^ul\.\s*/, ''),
      addressLocality: town.join(' '),
      postalCode,
      addressRegion: 'świętokrzyskie',
      addressCountry: 'PL',
    },
    areaServed: { '@type': 'Country', name: 'Polska' },
    contactPoint: [
      { '@type': 'ContactPoint', contactType: 'sales', telephone: contact.tel, email: contact.emailBusiness, areaServed: 'PL', availableLanguage: 'pl' },
      { '@type': 'ContactPoint', contactType: 'customer service', telephone: contact.tel, email: contact.emailPrivate, areaServed: 'PL', availableLanguage: 'pl' },
    ],
    identifier: [
      { '@type': 'PropertyValue', propertyID: 'KRS', value: company.krs },
      { '@type': 'PropertyValue', propertyID: 'REGON', value: company.regon },
    ],
    sameAs: [contact.facebook],
    knowsAbout: ['Czyste Powietrze', 'Moje Ciepło', 'Przydomowe Magazyny Energii', 'Mikroretencja', 'Poprawa efektywności energetycznej budynków edukacyjnych', 'dotacje na pompy ciepła', 'dotacje na fotowoltaikę i magazyny energii'],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Oferta',
      itemListElement: [
        ...offer.map((o) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: o.title, description: o.text } })),
        ...businessPlans.map((p) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: p.name, description: p.text } })),
        ...singleApplications.items.map(({ name }) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: `Wniosek: ${name}` } })),
      ],
    },
  };
  const questions = {
    '@type': 'FAQPage',
    '@id': `${url}#pytania`,
    mainEntity: questionList(faq),
  };
  const website = { '@type': 'WebSite', '@id': `${url}#strona`, url, name: company.name, inLanguage: 'pl-PL', publisher: { '@id': `${url}#firma` } };
  if (page) {
    const here = `${url}${page.slug}/`;
    const { hasOfferCatalog: _catalog, knowsAbout: _topics, ...provider } = business; // the full offer stays on the home page
    return {
      '@context': 'https://schema.org',
      '@graph': [
        provider,
        website,
        {
          '@type': 'WebPage',
          '@id': `${here}#strona`,
          url: here,
          name: page.h1,
          description: page.description,
          inLanguage: 'pl-PL',
          dateModified: checkedOn.iso,
          isPartOf: { '@id': `${url}#strona` },
          publisher: { '@id': `${url}#firma` },
          citation: page.sources.map((s) => s.url),
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: company.name, item: url },
            { '@type': 'ListItem', position: 2, name: page.label, item: here },
          ],
        },
        { '@type': 'Service', name: page.h1, description: page.answer, provider: { '@id': `${url}#firma` }, areaServed: { '@type': 'Country', name: 'Polska' }, url: here },
        { '@type': 'FAQPage', '@id': `${here}#pytania`, mainEntity: questionList(page.faq) },
      ],
    };
  }
  return { '@context': 'https://schema.org', '@graph': [business, website, questions] };
}
