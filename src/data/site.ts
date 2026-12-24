// Company details and short facts used across the page.
// Edit here, the whole site picks the changes up on the next build.

export const company = {
  name: 'Dot-Eko',
  legalName: 'Dot-Eko Sp. z o.o.',
  tagline: 'Wnioski o eko dotacje',
  owner: 'Anna Angielska',
  street: 'ul. Marszałka Piłsudskiego 18/2B',
  city: '27-200 Starachowice',
  nip: '6642158378',
};

export const contact = {
  phone: '664 664 999',
  tel: '+48664664999',
  whatsapp: 'https://wa.me/48664664999',
  emailPrivate: 'wnioski.programczystepowietrze@gmail.com',
  emailBusiness: 'ekodotacja@gmail.com',
  facebook: 'https://www.facebook.com/Wnioski.Dotacje.Dofinansowania.Pozyczki.Eko.OZE',
  facebookReviews: 'https://www.facebook.com/Wnioski.Dotacje.Dofinansowania.Pozyczki.Eko.OZE/reviews',
  shopTemplate: 'https://www.naffy.io/swiety-mikolaj/przydomowe-magazyny-energii-wniosek',
};

export const nav = [
  { href: '#programy', label: 'Programy' },
  { href: '#wspolpraca', label: 'Współpraca' },
  { href: '#cennik', label: 'Cennik' },
  { href: '#firmy', label: 'Dla firm' },
  { href: '#opinie', label: 'Opinie' },
  { href: '#kontakt', label: 'Kontakt' },
];

/** State of the programme rules quoted on the page. Shown in the notes under amounts. */
export const rulesNote = 'Kwoty i terminy podajemy według zasad z grudnia 2026 r.';

export const stats = [
  { value: 7, suffix: ' lat', label: 'doświadczenia w dotacjach i odnawialnych źródłach energii' },
  { value: 100, suffix: '%', label: 'poleceń w 10 opiniach klientów na Facebooku' },
  { value: 6.2, suffix: ' tys.', decimals: 1, label: 'osób obserwuje naszą stronę na Facebooku' },
];

export const services = [
  {
    title: 'Wniosek o dofinansowanie',
    text: 'Sprawdzamy, w którym programie się kwalifikujesz. Kompletujemy dokumenty i przygotowujemy wniosek zgodnie z aktualnym regulaminem naboru.',
  },
  {
    title: 'Rozliczenie dotacji',
    text: 'Przygotowujemy wniosek o płatność z listą wymaganych załączników. Pilnujemy, żeby faktury były wystawione poprawnie, i odpowiadamy na wezwania funduszu aż do wypłaty.',
  },
  {
    title: 'Pisma i odwołania',
    text: 'Dostałeś pismo z funduszu o zwrocie dotacji z programu Czyste Powietrze? Pomagamy pisać odwołania, wyjaśniać i prostować nieprawidłowości.',
  },
  {
    title: 'Audyt i świadectwo energetyczne',
    text: 'Pomagamy w wykonaniu audytu energetycznego i świadectwa charakterystyki energetycznej. Jeśli szukasz audytora albo rzetelnego wykonawcy, też możesz do nas zadzwonić.',
  },
];

export const compare = {
  alone: [
    'Sam czytasz regulamin naboru i śledzisz jego zmiany.',
    'Sam ustalasz, które koszty są kwalifikowane.',
    'Sam kompletujesz załączniki i wypełniasz formularz w systemie GWD.',
    'Sam odpowiadasz na wezwania funduszu.',
  ],
  withUs: [
    'Sprawdzamy, czy i w którym programie się kwalifikujesz.',
    'Dostajesz gotową listę potrzebnych dokumentów.',
    'Przygotowujemy wniosek i składamy go elektronicznie.',
    'Pilnujemy sprawy i odpowiadamy funduszowi aż do wypłaty.',
  ],
};

export const ways = [
  {
    title: 'Pełna obsługa',
    forWhom: 'Dla osób, które chcą mieć formalności z głowy.',
    text: 'Przygotowujemy wniosek i składamy go elektronicznie w Twoim imieniu. Pilnujemy sprawy i odpowiadamy na wezwania funduszu aż do wypłaty.',
    price: 'Od 500 zł netto za wniosek',
  },
  {
    title: 'Gotowy wniosek',
    forWhom: 'Dla osób, które chcą trzymać rękę na pulsie.',
    text: 'Dostajesz wypełniony formularz z listą załączników i składasz go samodzielnie. Nie musisz dawać pełnomocnictwa, a po drodze masz nasze wsparcie.',
    price: 'Wycena po rozmowie',
  },
  {
    title: 'Wzór wniosku w PDF',
    forWhom: 'Dla osób, które wypełniają wniosek same.',
    text: 'Przykładowy wniosek o dotację na przydomowy magazyn energii z uzupełnionymi polami. Porównujesz z nim własne wpisy w systemie GWD.',
    price: '249 zł',
    link: { href: contact.shopTemplate, label: 'Kup wzór wniosku' },
  },
];

export const steps = [
  { title: 'Rozmowa', text: 'Dzwonisz lub piszesz. Sprawdzamy, który program pasuje do Twojej inwestycji i czy spełniasz warunki.' },
  { title: 'Dokumenty', text: 'Dostajesz listę potrzebnych dokumentów. Resztę kompletujemy razem.' },
  { title: 'Wniosek', text: 'Przygotowujemy wniosek o dofinansowanie. Składamy go za Ciebie albo przekazujemy Tobie do złożenia.' },
  { title: 'Realizacja', text: 'W trakcie prac pilnujemy, żeby faktury i protokoły spełniały wymagania programu.' },
  { title: 'Wypłata', text: 'Przygotowujemy wniosek o płatność i odpowiadamy na pytania funduszu, aż pieniądze trafią na Twoje konto.' },
];

export const business = {
  points: [
    'Wprowadzamy Twój zespół w zasady programów.',
    'Wspieramy sprzedaż: podpowiadamy, które koszty inwestycji są kwalifikowane.',
    'Przygotowujemy i rozliczamy wnioski Twoich klientów.',
    'Stała współpraca w abonamencie: 6000 zł netto miesięcznie.',
  ],
};
