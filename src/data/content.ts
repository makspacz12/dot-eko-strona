// Ways to work together, customer reviews and frequently asked questions.
// The site shows no prices of the company's own services, on purpose. Do not add them back.

/** The two offers for companies, shown as large cards. */
export const businessPlans = [
  {
    name: 'Stała obsługa w abonamencie',
    text: 'Prowadzimy dotacje Twoich klientów na bieżąco i wspieramy Twój zespół.',
    points: ['Wnioski o dofinansowanie i rozliczenie dotacji', 'Pomoc handlowcom w rozmowach o dotacji', 'Pisma i wyjaśnienia dla funduszy'],
  },
  {
    name: 'Szkolenie Premium',
    text: 'Szkolenie z dotacji dla Twojego zespołu. Program układamy pod potrzeby firmy.',
    points: [],
  },
];

/** Applications that can be ordered one by one. */
export const singleApplications = {
  title: 'Pojedyncze wnioski',
  items: [
    { name: 'Czyste Powietrze, wniosek o dofinansowanie', detail: '' },
    { name: 'Czyste Powietrze, wniosek o płatność', detail: 'rozliczenie dotacji po inwestycji' },
    { name: 'Moje Ciepło', detail: 'nabór tylko do 26 lutego 2027 r.' },
    { name: 'Przydomowe Magazyny Energii', detail: '' },
    { name: 'Mikroretencja', detail: '' },
    { name: 'Poprawa efektywności energetycznej budynków edukacyjnych', detail: 'nowy program, nabór od 11 stycznia 2027 r.' },
  ],
  note: 'Dwa osobne wnioski składa się tylko w programie Czyste Powietrze. W Moim Cieple, magazynach energii i mikroretencji jeden wniosek obejmuje dofinansowanie i płatność.',
};

// Excerpts from the public recommendations on the company's Facebook page,
// signed with the authors' names exactly as Facebook shows them. Full texts stay on Facebook.
export const reviews = [
  { quote: 'Wniosek o dofinansowanie przygotowany w ciągu 2 dni. Wszystkie kwestie wyjaśnione.', author: 'Kamil Stańko' },
  { quote: 'Profesjonalna pomoc na każdym kroku przy wypełnianym wniosku, super kontakt.', author: 'Marcin Kumor' },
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
    a: 'To zależy od programu i zakresu pracy. Możesz zlecić pojedynczy wniosek albo stałą obsługę w abonamencie. Zadzwoń lub napisz, a przygotujemy wycenę.',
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
