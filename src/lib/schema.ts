// Structured data (schema.org) for search engines. Everything here repeats what the page shows.
import { company, contact, offer, owner, seo } from '../data/site';
import { businessPlans, faq, singleApplications } from '../data/content';

export function buildSchema(url: string, image: string): object {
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
    mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
  const website = { '@type': 'WebSite', '@id': `${url}#strona`, url, name: company.name, inLanguage: 'pl-PL', publisher: { '@id': `${url}#firma` } };
  return { '@context': 'https://schema.org', '@graph': [business, website, questions] };
}
