// Price list, customer reviews and frequently asked questions.

export const priceGroups = [
  {
    title: 'Wnioski dla osób prywatnych',
    items: [
      { name: 'Czyste Powietrze, wniosek o dofinansowanie', price: '600 zł' },
      { name: 'Czyste Powietrze, wniosek o płatność', price: 'od 500 zł' },
      { name: 'Moje Ciepło', price: '500 zł' },
      { name: 'Mój Prąd', price: '500 zł' },
      { name: 'Moja Elektrownia Wiatrowa', price: '500 zł' },
      { name: 'Agroenergia', price: '1000 zł' },
      { name: 'Grant OZE', price: '1500 zł' },
    ],
  },
  {
    title: 'Dla firm instalacyjnych',
    items: [
      { name: 'Abonament miesięczny', price: '6000 zł' },
      { name: 'Szkolenie Premium', price: '4500 zł' },
    ],
  },
  {
    title: 'Do samodzielnego wypełnienia',
    items: [
      { name: 'Wzór wniosku, Przydomowe Magazyny Energii', note: 'PDF, cena ze sklepu internetowego', price: '249 zł' },
    ],
  },
];

// Short excerpts from public recommendations on the company's Facebook page.
export const reviews = [
  { quote: 'Wniosek o dofinansowanie przygotowany w ciągu 2 dni. Wszystkie kwestie wyjaśnione.', author: 'Kamil S.', date: 'sierpień 2024' },
  { quote: 'Profesjonalna pomoc na każdym kroku przy wypełnianym wniosku, super kontakt.', author: 'Marcin K.', date: 'marzec 2024' },
  { quote: 'Dzięki jej doświadczeniu i profesjonalizmowi udało się osiągnąć cel.', author: 'Michał L.', date: 'czerwiec 2026' },
  { quote: 'Bardzo szybki i rzetelny kontakt mailowy jak i telefoniczny.', author: 'Krzysztof F.', date: 'wrzesień 2022' },
  { quote: 'Fachowa i rzetelna obsługa. Profesjonalne podejście oraz świetny kontakt!', author: 'Ania K.', date: 'sierpień 2023' },
  { quote: 'Rzetelna informacja, praktyczne podejście, polecam 5+', author: 'Anna L.', date: 'listopad 2019' },
];

export const faq = [
  {
    q: 'Czy muszę przyjeżdżać do Starachowic?',
    a: 'Nie. Obsługujemy klientów z całej Polski. Wnioski składa się elektronicznie, a z nami kontaktujesz się telefonicznie, mailowo lub przez WhatsApp.',
  },
  {
    q: 'Inwestycja jest już zrobiona. Czy mogę jeszcze dostać dotację?',
    a: 'W kilku programach tak. Moje Ciepło obejmuje koszty od 1 stycznia 2021 r., Mikroretencja od 1 lipca 2024 r., a Przydomowe Magazyny Energii od 1 listopada 2025 r. Zadzwoń, sprawdzimy Twoje faktury.',
  },
  {
    q: 'Czy mogę złożyć wniosek samodzielnie?',
    a: 'Tak. Możesz zamówić u nas gotowy wniosek z listą załączników i złożyć go sam. Dla magazynów energii mamy też wzór wypełnionego wniosku w PDF.',
  },
  {
    q: 'Dostałem pismo o zwrocie dotacji. Co robić?',
    a: 'Skontaktuj się z nami od razu. Pomagamy pisać odwołania i wyjaśniać nieprawidłowości, żeby wypłata nastąpiła zgodnie z umową. Od 18 grudnia 2026 r. osoby poszkodowane przez nieuczciwych wykonawców w programie Czyste Powietrze mogą też ubiegać się o specjalną pomoc, na przykład rozłożenie należności na raty albo jej umorzenie.',
  },
  {
    q: 'Ile kosztuje przygotowanie wniosku?',
    a: 'Wniosek o dofinansowanie w programie Czyste Powietrze kosztuje 600 zł netto, a wniosek w programie Moje Ciepło 500 zł netto. Pełny cennik znajdziesz wyżej.',
  },
  {
    q: 'Czy Dot-Eko przyznaje dotacje?',
    a: 'Nie. Dotacje przyznają Narodowy Fundusz Ochrony Środowiska i Gospodarki Wodnej, fundusze wojewódzkie oraz ARiMR. My przygotowujemy dokumenty i prowadzimy Twoją sprawę.',
  },
];
