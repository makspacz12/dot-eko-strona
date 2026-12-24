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
  { href: '#cennik', label: 'Cennik' },
  { href: '#dla-domu', label: 'Dla domu' },
  { href: '#kontakt', label: 'Kontakt' },
];

/** State of the programme rules quoted on the page. Shown in the notes under amounts. */
export const rulesNote = 'Kwoty i terminy podajemy według zasad z grudnia 2026 r.';

export const hero = {
  title: ['Ty montujesz.', 'My zajmujemy się dotacją Twojego klienta.'],
  lead: 'Dot-Eko to zewnętrzny dział dotacji dla firm, które instalują pompy ciepła, fotowoltaikę i magazyny energii. Przygotowujemy i rozliczamy wnioski Twoich klientów w całej Polsce.',
  // Most of the company's Facebook posts speak to private applicants, so they get a way in on the first screen
  privateLink: { before: 'Wniosek dla własnego domu albo gospodarstwa?', label: 'Zobacz ofertę dla osób prywatnych' },
  // The whole offer in three steps, shown right under the headline
  flow: [
    { icon: 'tools', title: 'Twoja firma', text: 'Sprzedaje i montuje instalację.' },
    { icon: 'doc', title: 'Dot-Eko', text: 'Przygotowuje, składa i rozlicza wniosek.' },
    { icon: 'coins', title: 'Twój klient', text: 'Dostaje dotację na konto.' },
  ],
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

// The steps repeat the company's own description of its work in its Facebook posts:
// discuss the terms, help complete the documents, fill in and file the application, settle the grant.
export const steps = [
  { title: 'Omawiamy warunki dotacji', text: 'Ustalamy program i poziom dofinansowania, z którego może skorzystać klient.' },
  { title: 'Kompletujemy dokumenty', text: 'Doradzamy, jakie dokumenty są potrzebne do wniosku, i sprawdzamy je.' },
  { title: 'Składamy wniosek', text: 'Wypełniamy wniosek o dofinansowanie, przygotowujemy komplet załączników i składamy go.' },
  { title: 'Rozliczamy dotację', text: 'Po inwestycji przygotowujemy wniosek o płatność z listą wymaganych załączników.' },
];

export const stepsLead = 'Tak prowadzimy każdy wniosek, czy trafia do nas przez Twoją firmę, czy bezpośrednio od wnioskodawcy.';
export const stepsNote =
  'Na każdym etapie odpowiadamy na pytania, a za usługę wystawiamy fakturę. Firma może zlecać pojedyncze wnioski według cennika albo stałą obsługę w abonamencie.';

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

/**
 * The owner speaks for herself here, in the first person, the way she writes her Facebook posts.
 * Facts come from her own Facebook and LinkedIn profiles.
 */
export const owner = {
  title: 'Nazywam się Anna Angielska',
  role: 'Prowadzę Dot-Eko w Starachowicach',
  paragraphs: [
    'Od 2019 roku zajmuję się jednym: dotacjami na ekologiczne inwestycje. Pomagam klientom indywidualnym i firmom wykonawczym z całej Polski.',
    'Nie musisz znać się na dotacjach. Omówię z Tobą warunki, przygotuję wniosek i rozliczę dotację.',
    'O zmianach w programach i terminach naborów piszę na bieżąco na Facebooku. Zapraszam.',
  ],
  facebookLabel: 'Zobacz moją stronę na Facebooku',
};

/** Page title and description for search engines. Local names first, the whole country second. */
export const seo = {
  title: 'Dot-Eko Starachowice. Wnioski o dotacje dla firm i właścicieli domów',
  description:
    'Dot-Eko ze Starachowic przygotowuje i rozlicza wnioski o dotacje: Czyste Powietrze, Moje Ciepło, magazyny energii. Dla firm i właścicieli domów w całej Polsce.',
};

/** Where the company works. Only geography and facts the company states itself (remote work, clients from all of Poland). */
export const area = {
  title: 'Siedziba w Starachowicach, klienci z całej Polski',
  text: 'Pracujemy zdalnie: przez telefon, mail i WhatsApp. Wnioski składa się elektronicznie, więc pomagamy klientom z każdego województwa. Siedzibę mamy w Starachowicach, w województwie świętokrzyskim, blisko granicy z mazowieckim.',
  places: [
    'Starachowice',
    'Ostrowiec Świętokrzyski',
    'Skarżysko-Kamienna',
    'Wąchock',
    'Iłża',
    'Kielce',
    'Radom',
    'województwo świętokrzyskie',
    'województwo mazowieckie',
    'cała Polska',
  ],
  fundsNote:
    'Wnioski w programie Czyste Powietrze trafiają do wojewódzkiego funduszu ochrony środowiska, na przykład w Kielcach albo w Warszawie. Obsługujemy wnioski do wszystkich funduszy wojewódzkich.',
};
