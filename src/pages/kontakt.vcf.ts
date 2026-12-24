// Contact card that phones can save straight to the address book.
import type { APIRoute } from 'astro';
import { company, contact } from '../data/site';
import { siteUrl } from '../lib/urls';

export const GET: APIRoute = ({ site }) => {
  const [first = '', last = ''] = company.owner.split(' ');
  const [postcode = '', ...town] = company.city.split(' ');
  const card = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `N:${last};${first};;;`,
    `FN:${company.owner} (${company.name})`,
    `ORG:${company.legalName}`,
    'TITLE:Wnioski o dotacje',
    `TEL;TYPE=CELL,VOICE:${contact.tel}`,
    `EMAIL;TYPE=WORK:${contact.emailBusiness}`,
    `EMAIL;TYPE=WORK:${contact.emailPrivate}`,
    `ADR;TYPE=WORK:;;${company.street};${town.join(' ')};;${postcode};Polska`,
    `URL:${siteUrl(site)}`,
    'END:VCARD',
    '',
  ];
  // The vCard format requires CRLF line endings
  return new Response(card.join('\r\n'), { headers: { 'Content-Type': 'text/vcard; charset=utf-8' } });
};
