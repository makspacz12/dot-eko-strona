// Company details and the main texts of the page.
// Edit here, the whole site picks the changes up on the next build.

export const company = {
  name: 'Dot-Eko',
  legalName: 'Dot-Eko Sp. z o.o.',
  owner: 'Anna Angielska',
  street: 'ul. Marszałka Piłsudskiego 18/2B',
  city: '27-200 Starachowice',
  nip: '6642158378',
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
  { href: '#cennik', label: 'Cennik' },
  { href: '#dla-domu', label: 'Dla domu' },
  { href: '#kontakt', label: 'Kontakt' },
];

/** State of the programme rules quoted on the page. Shown in the notes under amounts. */
export const rulesNote = 'Kwoty i terminy podajemy według zasad z grudnia 2026 r.';

export const hero = {
  title: ['Ty montujesz.', 'My zajmujemy się dotacją Twojego klienta.'],
  lead: 'Dot-Eko to zewnętrzny dział dotacji dla firm, które instalują pompy ciepła, fotowoltaikę i magazyny energii. Przygotowujemy i rozliczamy wnioski Twoich klientów w całej Polsce.',
  // The whole offer in three steps, shown right under the headline
  flow: [
    { icon: 'tools', title: 'Twoja firma', text: 'Sprzedaje i montuje instalację.' },
    { icon: 'doc', title: 'Dot-Eko', text: 'Przygotowuje, składa i rozlicza wniosek.' },
    { icon: 'coins', title: 'Twój klient', text: 'Dostaje dotację na konto.' },
  ],
} as const;

export const stats = [
  { value: 7, suffix: ' lat', label: 'doświadczenia w dotacjach i OZE' },
  { value: 100, suffix: '%', label: 'poleceń w 10 opiniach na Facebooku' },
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
    text: 'Przygotowujemy wniosek o płatność z listą załączników i pilnujemy sprawy aż do wypłaty.',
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

export const steps = [
  { title: 'Rozmowa', text: 'Opowiadasz, co montujesz i jak dziś obsługujesz dotacje. Ustalamy zakres współpracy.' },
  { title: 'Wprowadzenie zespołu', text: 'Pokazujemy Twoim ludziom zasady programów i koszty kwalifikowane.' },
  { title: 'Wnioski klientów', text: 'Przekazujesz nam klienta. Przygotowujemy i składamy jego wniosek o dotację.' },
  { title: 'Rozliczenie', text: 'Po montażu przygotowujemy wniosek o płatność i pilnujemy wypłaty.' },
];

export const homeowners = {
  title: 'Jesteś właścicielem domu albo rolnikiem? Też pomagamy.',
  text: 'Przygotujemy, złożymy i rozliczymy Twój wniosek o dotację. Szukasz audytora albo rzetelnego wykonawcy? W tym też pomożemy.',
  points: [
    'Pełna obsługa wniosku: od 500 zł netto',
    'Gotowy wniosek z listą załączników do samodzielnego złożenia',
    'Wniosek i audyt energetyczny w jednym miejscu',
    'Pomoc przy pismach z funduszu i odwołaniach',
    'Wzór wniosku na magazyn energii w PDF: 249 zł',
  ],
};
