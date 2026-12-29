import type { AnimationName } from '../lib/animations';

// Company details and the main texts of the page.
// Edit here, the whole site picks the changes up on the next build.

export const company = {
  name: 'Dot-Eko',
  legalName: 'Dot-Eko Sp. z o.o.',
  owner: 'Anna Angielska',
  street: 'ul. Marszałka Piłsudskiego 18/2B',
  city: '27-200 Starachowice',
  nip: '6642158378',
  // Confirmed in the current KRS extract (state as of 3 December 2026)
  krs: '0001177134',
  regon: '541923875',
  court: 'Sąd Rejonowy w Kielcach, X Wydział Gospodarczy KRS',
  capital: '5 000 zł',
};

export const contact = {
  phone: '664 664 999',
  tel: '+48664664999',
  whatsapp: 'https://wa.me/48664664999',
  emailBusiness: 'ekodotacja@gmail.com',
  emailPrivate: 'wnioski.programczystepowietrze@gmail.com',
  facebook: 'https://www.facebook.com/Wnioski.Dotacje.Dofinansowania.Pozyczki.Eko.OZE',
  facebookReviews: 'https://www.facebook.com/Wnioski.Dotacje.Dofinansowania.Pozyczki.Eko.OZE/reviews',
  shopTemplate: 'https://www.naffy.io/swiety-mikolaj/przydomowe-magazyny-energii-wniosek',
};

export const nav = [
  { href: '#oferta', label: 'Oferta' },
  { href: '#wspolpraca', label: 'Współpraca' },
  { href: '#programy', label: 'Programy' },
  { href: '#dla-domu', label: 'Dla domu' },
  { href: '#kontakt', label: 'Kontakt' },
];

/** State of the programme rules quoted on the page. Shown in the notes under amounts. */
export const rulesNote = 'Kwoty i terminy podajemy według zasad z grudnia 2026 r.';

/** Animation of the cards in the hero: 'karuzela' or 'tasowanie'. Both live in src/lib/animations. */
export const heroAnimation: AnimationName = 'karuzela';

export const hero = {
  title: ['Wnioski o dotacje.', 'Zdalnie, w całej Polsce.'],
  lead: 'Przygotowujemy, składamy i rozliczamy wnioski o dotacje na pompy ciepła, fotowoltaikę, magazyny energii i ocieplenie domu. Dla firm, które instalują te urządzenia, jesteśmy zewnętrznym działem dotacji.',
  // Most of the company's Facebook posts speak to private applicants, so they get a way in on the first screen
  privateLink: { before: 'Wniosek dla własnego domu albo gospodarstwa?', label: 'Zobacz ofertę dla osób prywatnych' },
} as const;

export const stats = [
  { value: 7, suffix: ' lat', label: 'doświadczenia w dotacjach i OZE' },
  { value: 100, suffix: '%', label: 'pozytywnych opinii na Facebooku' },
  { value: 6.2, suffix: ' tys.', decimals: 1, label: 'obserwujących na Facebooku' },
];

export const offer = [
  {
    icon: 'doc',
    title: 'Wnioski o dofinansowanie',
    text: 'Sprawdzamy, czy klient się kwalifikuje, kompletujemy dokumenty i składamy wniosek elektronicznie.',
  },
  {
    icon: 'coins',
    title: 'Rozliczenie dotacji',
    text: 'W programie Czyste Powietrze przygotowujemy też wniosek o płatność z listą załączników. W każdym programie pilnujemy sprawy aż do wypłaty.',
  },
  {
    icon: 'home',
    title: 'Audyt energetyczny',
    text: 'Wniosek i audyt w jednym miejscu. Pomagamy też w świadectwie charakterystyki energetycznej.',
  },
  {
    icon: 'chart',
    title: 'Wsparcie sprzedaży',
    text: 'Podpowiadamy, które koszty inwestycji są kwalifikowane, żeby handlowiec pewnie rozmawiał z klientem o dotacji.',
  },
  {
    icon: 'award',
    title: 'Szkolenia dla zespołu',
    text: 'Mamy certyfikat ISO 9001:2015 w zakresie szkoleń. Szkolenia mogą trafić do Bazy Usług Rozwojowych, a firma może starać się o ich dofinansowanie, nawet od 80 do 100%.',
  },
  {
    icon: 'team',
    title: 'Pisma i odwołania',
    text: 'Gdy fundusz wzywa do wyjaśnień albo żąda zwrotu dotacji, pomagamy pisać odpowiedzi i odwołania.',
  },
] as const;

// The steps repeat the company's own description of its work in its Facebook posts:
// discuss the terms, help complete the documents, fill in and file the application, settle the grant.
export const steps = [
  { title: 'Omawiamy warunki dotacji', text: 'Ustalamy program i poziom dofinansowania, z którego może skorzystać klient.' },
  { title: 'Kompletujemy dokumenty', text: 'Doradzamy, jakie dokumenty są potrzebne do wniosku, i sprawdzamy je.' },
  { title: 'Składamy wniosek', text: 'Wypełniamy wniosek o dofinansowanie, przygotowujemy komplet załączników i składamy go.' },
  { title: 'Rozliczamy dotację', text: 'W Czystym Powietrzu składamy po inwestycji wniosek o płatność. W Moim Cieple, magazynach energii i mikroretencji wystarcza jeden wniosek.' },
];

export const stepsLead = 'Tak prowadzimy każdy wniosek, czy trafia do nas przez Twoją firmę, czy bezpośrednio od wnioskodawcy.';
export const stepsNote =
  'Na każdym etapie odpowiadamy na pytania, a za usługę wystawiamy fakturę. Firma może zlecać pojedyncze wnioski albo stałą obsługę w abonamencie.';

export const homeowners = {
  title: 'Jesteś właścicielem domu albo rolnikiem? Też pomagamy.',
  text: 'Przygotujemy, złożymy i rozliczymy Twój wniosek o dotację. Szukasz audytora albo rzetelnego wykonawcy? W tym też pomożemy.',
  points: [
    'Pełna obsługa wniosku, od dokumentów do rozliczenia',
    'Gotowy wniosek z listą załączników do samodzielnego złożenia',
    'Wniosek i audyt energetyczny w jednym miejscu',
    'Pomoc przy pismach z funduszu i odwołaniach',
    'Wzór wniosku na magazyn energii w PDF, do samodzielnego wypełnienia',
  ],
};

/**
 * The owner speaks for herself here, in the first person, the way she writes her Facebook posts.
 * Facts come from her own Facebook and LinkedIn profiles.
 */
export const owner = {
  title: 'Nazywam się Anna Angielska',
  role: 'Prowadzę Dot-Eko',
  paragraphs: [
    'Od 2019 roku zajmuję się jednym: dotacjami na ekologiczne inwestycje. Pomagam klientom indywidualnym i firmom wykonawczym z całej Polski.',
    'Nie musisz znać się na dotacjach. Omówię z Tobą warunki, przygotuję wniosek i rozliczę dotację.',
    'O zmianach w programach i terminach naborów piszę na bieżąco na Facebooku. Zapraszam.',
  ],
  facebookLabel: 'Zobacz moją stronę na Facebooku',
};

/** Page title and description for search engines. The whole country first; the home town is only mentioned in the contact details. */
export const seo = {
  title: 'Dot-Eko. Wnioski o dotacje dla firm i właścicieli domów w całej Polsce',
  description:
    'Dot-Eko przygotowuje i rozlicza wnioski o dotacje: Czyste Powietrze, Moje Ciepło, magazyny energii. Zdalnie, dla firm i właścicieli domów w całej Polsce.',
};
