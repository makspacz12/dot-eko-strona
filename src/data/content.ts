// Price list, customer reviews and frequently asked questions.

/** The two offers for companies, shown as large cards above the price list. */
export const businessPlans = [
  {
    name: 'Abonament miesięczny',
    price: '6000 zł',
    unit: 'netto miesięcznie',
    text: 'Stała obsługa dotacji dla Twoich klientów i bieżące wsparcie zespołu.',
  },
  {
    name: 'Szkolenie Premium',
    price: '4500 zł',
    unit: 'netto',
    text: 'Szkolenie z dotacji dla Twojego zespołu. Program układamy pod potrzeby firmy.',
  },
];

export const priceGroups = [
  {
    title: 'Pojedyncze wnioski',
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
];

// Excerpts from the public recommendations on the company's Facebook page,
// signed with the authors' names exactly as Facebook shows them. Full texts stay on Facebook.
export const reviews = [
  { quote: 'Wniosek o dofinansowanie przygotowany w ciągu 2 dni. Wszystkie kwestie wyjaśnione.', author: 'Kamil Stańko' },
  { quote: 'Profesjonalna pomoc na każdym kroku przy wypełnianym wniosku, super kontakt.', author: 'Marcin Kumor' },
  { quote: 'Mega fachowo, szybko i profesjonalnie! Polecamy! Współpraca to przyjemność.', author: 'Jarosław Komorowski' },
  { quote: 'Bardzo szybki i rzetelny kontakt mailowy jak i telefoniczny.', author: 'Krzysztof Filipek' },
  { quote: 'Fachowa i rzetelna obsługa. Profesjonalne podejście oraz świetny kontakt!', author: 'Ania Kapuścińska' },
  { quote: 'Fachowa i rzetelna obsługa. Bardzo profesjonalne podejście. Polecam.', author: 'Magdalena Wiśniewska' },
  { quote: 'Fachowo, profesjonalnie i szybko. Polecam.', author: 'Aleksander Bednarczyk' },
  { quote: 'Polecam z całego serca! Bardzo pomocna i kompetentna Pani!', author: 'Agnieszka Molska' },
  { quote: 'Rzetelna informacja, praktyczne podejście, polecam 5+', author: 'Anna Lisman' },
];

export const faq = [
  {
    q: 'Z jakimi firmami współpracujecie?',
    a: 'Z firmami, które instalują pompy ciepła, fotowoltaikę i magazyny energii, w całej Polsce. Wnioski składa się elektronicznie, więc lokalizacja nie ma znaczenia. Wspieramy też gminy, które są operatorami programu Czyste Powietrze.',
  },
  {
    q: 'Ile kosztuje współpraca?',
    a: 'Stała współpraca w abonamencie kosztuje 6000 zł netto miesięcznie. Pojedyncze wnioski rozliczamy według cennika, od 500 zł netto.',
  },
  {
    q: 'Czy szkolenie dla zespołu można dofinansować?',
    a: 'Mamy certyfikat ISO 9001:2015 w zakresie szkoleń, co pozwala publikować je w Bazie Usług Rozwojowych. Dzięki temu firmy mogą starać się o dofinansowanie szkolenia, nawet od 80 do 100%.',
  },
  {
    q: 'Czy pomagacie też osobom prywatnym?',
    a: 'Tak. Właściciele domów i rolnicy mogą zlecić nam wniosek bezpośrednio. Kontakt dla osób prywatnych znajdziesz niżej.',
  },
  {
    q: 'Czy obsługujecie klientów z całej Polski?',
    a: 'Tak. Wszystko załatwiamy zdalnie: przez telefon, mail i WhatsApp, a wniosek składamy elektronicznie. Tak samo obsługujemy klienta ze Starachowic, z Ostrowca Świętokrzyskiego, z Radomia i z drugiego końca Polski.',
  },
  {
    q: 'Czy Dot-Eko przyznaje dotacje?',
    a: 'Nie. Dotacje przyznają Narodowy Fundusz Ochrony Środowiska i Gospodarki Wodnej, fundusze wojewódzkie oraz ARiMR. My przygotowujemy dokumenty i prowadzimy sprawę.',
  },
];
