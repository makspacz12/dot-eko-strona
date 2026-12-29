// Subpages: one per programme people actually search for, plus one for installer companies.
// Every page must say something the home page does not. Do not add pages that only repeat a text with
// another town in it: Google treats those as spam.
// Facts checked on 29 December 2026 against the sources listed on each page.

export interface Section {
  title: string;
  text?: string[];
  list?: string[];
}
export interface Page {
  slug: string;
  /** Short name for menus, breadcrumbs and link lists. */
  label: string;
  /** Title and description for search results. */
  title: string;
  description: string;
  h1: string;
  /** The answer to the main question in two or three sentences. Search engines and assistants quote this. */
  answer: string;
  factsTitle: string;
  facts: [string, string][];
  sections: Section[];
  faq: { q: string; a: string }[];
  sources: { name: string; url: string }[];
}

/** Date of the last check of the facts below. Change it only after really checking them. */
export const checkedOn = { iso: '2026-12-29', text: '29 grudnia 2026 r.' };

export const pages: Page[] = [
  {
    slug: 'czyste-powietrze',
    label: 'Czyste Powietrze',
    title: 'Czyste Powietrze: wniosek o dotację i płatność | Dot-Eko',
    description: 'Progi dochodowe, poziomy 40, 70 i 100%, dwa wnioski i audyt. Przygotujemy wniosek o dofinansowanie i rozliczymy dotację zdalnie, w całej Polsce.',
    h1: 'Czyste Powietrze: wniosek o dofinansowanie i rozliczenie dotacji',
    answer:
      'Czyste Powietrze zwraca do 40, 70 albo 100% kosztów netto wymiany starego pieca i ocieplenia domu, zależnie od dochodu. Składa się dwa wnioski: o dofinansowanie i, po pracach, o płatność. Dot-Eko przygotowuje oba, zdalnie, dla klientów z całej Polski.',
    factsTitle: 'Program w skrócie',
    facts: [
      ['Dla kogo', 'Właściciele i współwłaściciele domów jednorodzinnych'],
      ['Poziom podstawowy', 'do 40% kosztów, roczny dochód do 135 000 zł'],
      ['Poziom podwyższony', 'do 70% kosztów, dochód do 2 250 zł na osobę miesięcznie, a w gospodarstwie jednoosobowym do 3 150 zł'],
      ['Poziom najwyższy', 'do 100% kosztów, dochód do 1 300 zł na osobę, a w gospodarstwie jednoosobowym do 1 800 zł; dom o dużym zapotrzebowaniu na energię'],
      ['Audyt energetyczny', 'wymagany, z niego wynika zakres prac'],
      ['Liczba wniosków', 'dwa: o dofinansowanie i o płatność'],
    ],
    sections: [
      {
        title: 'Ile można dostać',
        text: [
          'Nie ma jednej kwoty dla każdego domu. Dotacja to suma limitów na poszczególne prace, a wypłacana jest niższa z dwóch wartości: procent kosztu albo limit danej pozycji.',
          'Najwyższe przykładowe kwoty przy pełnej termomodernizacji i gruntowej pompie ciepła to 68 040 zł na poziomie podstawowym, 119 070 zł na podwyższonym i 170 100 zł na najwyższym. Przy mniejszym zakresie prac dotacja jest odpowiednio niższa. Kwoty są netto, VAT płaci właściciel domu.',
        ],
      },
      {
        title: 'Co się zmieniło 20 lipca 2026 r.',
        list: ['Maksymalne stawki na ocieplenie, okna, drzwi i bramy garażowe wzrosły o 10%.', 'Przy zakupie domu od rodziców lub dziadków albo darowiźnie od nich wystarczy rok własności i co najmniej 50% udziałów. Zwykle wymagane są trzy lata.', 'Od 2027 r. program nie wspiera ogrzewania elektrycznego innego niż pompy ciepła.'],
      },
      {
        title: 'Co robimy my, a co operator',
        text: [
          'Przygotowujemy wnioski na poziomie podstawowym i podwyższonym, bez prefinansowania. Wnioski na poziomie najwyższym i z prefinansowaniem składa się przez operatora, najczęściej gminę. Jeśli to Twój przypadek, powiemy Ci to od razu.',
        ],
        list: [
          'Sprawdzamy dochód i poziom dofinansowania.',
          'Pomagamy zorganizować audyt energetyczny.',
          'Wypełniamy i składamy wniosek o dofinansowanie z kompletem załączników.',
          'Po pracach przygotowujemy wniosek o płatność i pilnujemy wypłaty.',
          'Pomagamy odpowiedzieć na wezwania i pisma z funduszu.',
        ],
      },
    ],
    faq: [
      { q: 'Czy w Czystym Powietrzu składa się jeden wniosek czy dwa?', a: 'Dwa. Najpierw wniosek o dofinansowanie, a po zakończeniu prac wniosek o płatność, czyli rozliczenie dotacji.' },
      { q: 'Czy audyt energetyczny jest obowiązkowy?', a: 'Tak. Zakres prac we wniosku musi wynikać z audytu energetycznego. Wniosek i audyt można załatwić u nas w jednym miejscu.' },
      { q: 'Czy mogę zlecić samo rozliczenie dotacji?', a: 'Tak. Jeśli masz już umowę o dofinansowanie, możesz zlecić nam tylko wniosek o płatność.' },
      { q: 'Dostałem wezwanie do zwrotu dotacji. Pomożecie?', a: 'Tak, pomagamy pisać wyjaśnienia i odwołania do funduszu. Zadzwoń jak najszybciej, bo pisma mają terminy.' },
    ],
    sources: [
      { name: 'Czyste Powietrze, strona programu', url: 'https://czystepowietrze.gov.pl/' },
      { name: 'Zmiany od 20 lipca 2026 r., samorzad.gov.pl', url: 'https://samorzad.gov.pl/web/gmina-klodawa-wielkopolskie/od-20-lipca-2026-r-pakiet-korzystnych-zmian-w-programie-czyste-powietrze' },
    ],
  },
  {
    slug: 'moje-cieplo',
    label: 'Moje Ciepło',
    title: 'Moje Ciepło: dotacja do 21 000 zł, nabór do 26 lutego 2027',
    description: 'Dotacja na pompę ciepła w nowym domu: do 7 000 zł na powietrzną, do 21 000 zł na gruntową. Warunki, termin i pomoc we wniosku. Dot-Eko, cała Polska.',
    h1: 'Moje Ciepło: dotacja na pompę ciepła w nowym domu',
    answer:
      'Moje Ciepło zwraca część kosztów pompy ciepła w nowym domu jednorodzinnym: do 7 000 zł za powietrzną i do 21 000 zł za gruntową. Wnioski można składać tylko do 26 lutego 2027 r. albo do wyczerpania środków. Składa się jeden wniosek, już po inwestycji.',
    factsTitle: 'Program w skrócie',
    facts: [
      ['Dla kogo', 'Właściciele i współwłaściciele nowych domów jednorodzinnych'],
      ['Pompa powietrzna', 'do 7 000 zł'],
      ['Pompa gruntowa', 'do 21 000 zł'],
      ['Procent kosztów', 'do 30%, a z Kartą Dużej Rodziny do 45%'],
      ['Kryterium dochodowe', 'nie ma'],
      ['Koniec naboru', '26 lutego 2027 r. lub wyczerpanie środków'],
      ['Liczba wniosków', 'jeden, obejmuje dofinansowanie i płatność'],
    ],
    sections: [
      {
        title: 'Jaki dom się kwalifikuje',
        list: [
          'Dom w budowie, dla którego nie złożono jeszcze zawiadomienia o zakończeniu budowy ani wniosku o pozwolenie na użytkowanie.',
          'Dom już oddany, jeśli zawiadomienie lub wniosek złożono nie wcześniej niż 1 stycznia 2021 r.',
          'Podwyższony standard energetyczny: wskaźnik EP najwyżej 55 kWh na metr kwadratowy rocznie. Wartość znajdziesz w świadectwie charakterystyki energetycznej albo w projekcie domu.',
        ],
      },
      {
        title: 'Dlaczego nie warto czekać',
        text: [
          'NFOŚiGW nie planuje obecnie kolejnego naboru, a budżet programu jest wykorzystany w ponad 83%. Nabór może się więc zakończyć przed 26 lutego. Koszty liczą się od 1 stycznia 2021 r., dlatego wniosek może złożyć także ktoś, kto pompę zamontował kilka lat temu i nie dostał na nią dotacji.',
        ],
      },
      { title: 'Co robimy', list: ['Sprawdzamy, czy dom i pompa spełniają warunki.', 'Mówimy, jakich dokumentów brakuje.', 'Wypełniamy i składamy wniosek elektronicznie.', 'Pilnujemy sprawy aż do wypłaty.'] },
    ],
    faq: [
      { q: 'Do kiedy można złożyć wniosek w programie Moje Ciepło?', a: 'Do 26 lutego 2027 r. albo do wyczerpania środków, jeśli skończą się wcześniej.' },
      { q: 'Czy dostanę dotację na pompę zamontowaną dwa lata temu?', a: 'Tak, jeśli dom spełnia warunki programu. Liczą się koszty poniesione od 1 stycznia 2021 r.' },
      { q: 'Czy obowiązuje limit dochodu?', a: 'Nie. W programie Moje Ciepło nie ma kryterium dochodowego.' },
      { q: 'Czy trzeba osobno rozliczać dotację?', a: 'Nie. Składa się jeden wniosek, który jest jednocześnie wnioskiem o płatność.' },
    ],
    sources: [
      { name: 'Moje Ciepło, strona programu', url: 'https://mojecieplo.gov.pl/' },
      { name: 'Przedłużenie naboru, Murator', url: 'https://muratordom.pl/instalacje/pompy-ciepla/moje-cieplo-przedluzone-do-26-lutego-2027-r-nadal-mozna-dostac-do-21-tys-zl-na-pompe-ciepla-aa-jQsN-6EU1-nBV7.html' },
      { name: 'Stan budżetu i brak kolejnego naboru, GLOBENERGIA', url: 'https://globenergia.pl/moje-cieplo-koniec-dotacji-na-pompy-ciepla/' },
    ],
  },
  {
    slug: 'magazyny-energii',
    label: 'Magazyny energii',
    title: 'Dotacja na magazyn energii 2027: do 19 000 zł | Dot-Eko',
    description: 'Przydomowe Magazyny Energii: do 16 000 zł na magazyn, razem do 19 000 zł. Zobacz warunki, przykład obliczenia i zleć wniosek. Nabór do 1 października 2027.',
    h1: 'Przydomowe Magazyny Energii: dotacja do fotowoltaiki',
    answer:
      'Właściciel domu z fotowoltaiką może dostać do 16 000 zł na magazyn energii, a razem z magazynem ciepła i premią za urządzenia z Unii Europejskiej do 19 000 zł. Dotacja pokrywa najwyżej 30% kosztów. Nabór trwa do 1 października 2027 r. lub do wyczerpania środków.',
    factsTitle: 'Program w skrócie',
    facts: [
      ['Dla kogo', 'Prosumenci, czyli domy z fotowoltaiką przyłączoną do sieci'],
      ['Magazyn, net-billing', 'do 16 000 zł'],
      ['Magazyn, net-metering', 'do 8 000 zł'],
      ['Magazyn ciepła', 'do 1 000 zł'],
      ['Premia za urządzenia z UE', 'do 2 000 zł'],
      ['Najmniejszy magazyn', '10 kWh i co najmniej dwa razy tyle, ile wynosi moc fotowoltaiki'],
      ['Nabór', 'od 20 października 2026 r. do 1 października 2027 r.'],
      ['Liczba wniosków', 'jeden, obejmuje dofinansowanie i płatność'],
    ],
    sections: [
      {
        title: 'Jak policzyć swoją dotację',
        text: ['Dotacja na magazyn to najniższa z trzech kwot: 30% kosztów, 800 zł za każdą kilowatogodzinę pojemności oraz limit 16 000 zł w net-billingu albo 8 000 zł w net-meteringu.'],
        list: [
          'Przykład: fotowoltaika 8 kW wymaga magazynu co najmniej 16 kWh.',
          'Magazyn 16 kWh kosztuje 40 000 zł. 30% kosztów to 12 000 zł, a 16 razy 800 zł to 12 800 zł.',
          'Dotacja wynosi 12 000 zł, bo to najniższa z kwot.',
        ],
      },
      {
        title: 'Na co uważać',
        list: [
          'Za mały magazyn. Do instalacji 8 kW magazyn 10 kWh nie wystarczy, choć przekracza ogólne minimum.',
          'Kolejność. Najpierw inwestycja, potem wniosek. Liczą się wydatki od 1 listopada 2025 r.',
          'Czas. Pieniądze mogą się skończyć przed końcem naboru.',
        ],
      },
      { title: 'Dwa sposoby na wniosek', list: ['Zlecasz nam cały wniosek: sprawdzamy warunki, kompletujemy dokumenty i składamy.', 'Składasz sam, a my dajemy gotowy wzór wniosku w PDF, z którego przepisujesz dane.'] },
    ],
    faq: [
      { q: 'Jaki magazyn energii kwalifikuje się do dotacji?', a: 'O pojemności co najmniej 10 kWh i co najmniej dwa razy większej niż moc fotowoltaiki. Do instalacji 8 kW potrzeba więc magazynu 16 kWh.' },
      { q: 'Czy muszę przejść na net-billing?', a: 'Nie, ale w net-meteringu limit na magazyn jest o połowę niższy: 8 000 zł zamiast 16 000 zł.' },
      { q: 'Czy mogę złożyć wniosek przed zakupem magazynu?', a: 'Nie. Wniosek składa się po zakończonej inwestycji.' },
    ],
    sources: [
      { name: 'Przydomowe magazyny energii, NFOŚiGW', url: 'https://www.gov.pl/web/nfosigw' },
      { name: 'Zasady części 2 programu, omówienie Sunergo', url: 'https://sunergo.pl/blog/dotacje-na-magazyny-energii-2026/' },
    ],
  },
  {
    slug: 'mikroretencja',
    label: 'Mikroretencja',
    title: 'Mikroretencja: dotacja do 8 000 zł na deszczówkę | Dot-Eko',
    description: 'Zwrot do 90% kosztów zbiornika na deszczówkę, najwyżej 8 000 zł. Warunki, wymagana pojemność i pomoc we wniosku do funduszu w każdym województwie.',
    h1: 'Mikroretencja: dotacja na zbiornik na deszczówkę',
    answer:
      'Mikroretencja, następca programu Moja Woda, zwraca do 90% kosztów zbierania deszczówki przy domu jednorodzinnym, najwyżej 8 000 zł. Wniosek składa się po zakończeniu inwestycji do funduszu swojego województwa. Nabór trwa do 31 grudnia 2027 r. lub do wyczerpania środków.',
    factsTitle: 'Program w skrócie',
    facts: [
      ['Dla kogo', 'Właściciele domów jednorodzinnych'],
      ['Dotacja', 'do 90% kosztów, najwyżej 8 000 zł'],
      ['Najmniejsza pojemność', '2 m³ łącznie'],
      ['Najmniejszy koszt', '2 000 zł kosztów kwalifikowanych'],
      ['Powierzchnia zbierania wody', 'co najmniej 50 metrów kwadratowych'],
      ['Koszty', 'poniesione od 1 lipca 2024 r.'],
      ['Liczba wniosków', 'jeden, obejmuje dofinansowanie i płatność'],
    ],
    sections: [
      { title: 'Na co jest dotacja', list: ['Zbiorniki naziemne i podziemne.', 'Pompy, filtry i nawadnianie ogrodu deszczówką.', 'Studnie chłonne, drenaż i skrzynki rozsączające.', 'Ogrody deszczowe i oczka wodne.'] },
      { title: 'Kiedy dotacji nie będzie', list: ['Gdy na tę samą nieruchomość przyznano już dotację z programu Moja Woda.', 'Gdy zbiorniki mają razem mniej niż 2 m³.', 'Gdy inwestycja nie jest jeszcze skończona.'] },
      { title: 'Co robimy', text: ['Fundusze wojewódzkie mają własne regulaminy i listy załączników. Sprawdzamy zasady w Twoim województwie, kompletujemy dokumenty i składamy wniosek elektronicznie.'] },
    ],
    faq: [
      { q: 'Czy Mikroretencja to to samo co Moja Woda?', a: 'To następca tamtego programu. Kto dostał dotację z Mojej Wody na daną nieruchomość, nie dostanie jej na nią ponownie.' },
      { q: 'Czy mogę dostać zwrot za zbiornik kupiony w 2025 roku?', a: 'Tak, jeśli spełnia warunki programu. Liczą się koszty od 1 lipca 2024 r.' },
      { q: 'Gdzie składa się wniosek?', a: 'Elektronicznie, do wojewódzkiego funduszu ochrony środowiska właściwego dla miejsca, w którym stoi dom.' },
    ],
    sources: [
      { name: 'Mikroretencja, WFOŚiGW w Toruniu', url: 'https://www.wfosigw.torun.pl/strona/serwis-beneficjenta-nasze-programy/1489-mikroretencja-2026' },
      { name: 'Harmonogram naborów, omówienie Ekodren', url: 'https://ekodren.pl/mikroretencja-2026-dofinansowanie-zbiornik-deszczowka/' },
    ],
  },
  {
    slug: 'termomodernizacja-szkol',
    label: 'Szkoły i przedszkola',
    title: 'Termomodernizacja szkół 2027: dotacja do 85% | Dot-Eko',
    description: 'Poprawa efektywności energetycznej budynków edukacyjnych: nabór od 11 stycznia do 1 marca 2027, dotacja do 85%. Warunki dla gmin i organów prowadzących.',
    h1: 'Termomodernizacja szkół i przedszkoli: nabór od 11 stycznia 2027 r.',
    answer:
      'Program „Poprawa efektywności energetycznej budynków edukacyjnych” daje do 85% dotacji na termomodernizację szkół, przedszkoli i placówek oświatowych. Wniosek składa samorząd albo inna osoba prawna prowadząca placówkę. Nabór konkurencyjny trwa od 11 stycznia do 1 marca 2027 r.',
    factsTitle: 'Program w skrócie',
    facts: [
      ['Dla kogo', 'Samorządy i inne osoby prawne prowadzące szkołę, przedszkole lub placówkę'],
      ['Dotacja', 'do 85% kosztów kwalifikowanych'],
      ['Przy niższej ocenie', 'do 49%'],
      ['Nabór konkurencyjny', 'od 11 stycznia do 1 marca 2027 r.'],
      ['Wymagana oszczędność', 'co najmniej 30% energii pierwotnej i 25% energii końcowej'],
      ['Audyt energetyczny', 'wymagany dla każdego budynku'],
      ['Budżet', 'do 2 mld zł, w tym do 1,8 mld zł na dotacje'],
    ],
    sections: [
      {
        title: 'Trzy ścieżki',
        list: [
          'Nabór konkurencyjny: projekty dostają punkty, od nich zależy, czy dotacja wyniesie do 49 czy do 85%. Poniżej 5 punktów wniosek odpada.',
          'Umowa z firmą oszczędzającą energię (ESCO lub EPC): do 49%, nabór do 30 czerwca 2027 r.',
          'Likwidacja nieefektywnego źródła ciepła na stałe paliwo kopalne: do 85%, nabór do 30 czerwca 2027 r.',
        ],
      },
      { title: 'Warunek dla 85%', text: ['W naborze konkurencyjnym potrzeba co najmniej 7 punktów, a koszt kwalifikowany nie może przekroczyć 2 000 zł na metr kwadratowy ogrzewanej powierzchni.'] },
      { title: 'Od czego zacząć', text: ['Od audytu. Bez niego nie da się wykazać wymaganej oszczędności ani ustalić zakresu prac, a nabór konkurencyjny trwa tylko siedem tygodni.'], list: ['Sprawdzamy, czy placówka i budynek się kwalifikują.', 'Pomagamy zorganizować audyt energetyczny.', 'Kompletujemy dokumenty i przygotowujemy wniosek.'] },
    ],
    faq: [
      { q: 'Kto może złożyć wniosek na termomodernizację szkoły?', a: 'Jednostka samorządu terytorialnego albo inna osoba prawna, która prowadzi szkołę, przedszkole lub placówkę oświatową.' },
      { q: 'Ile wynosi dotacja?', a: 'Do 85% kosztów kwalifikowanych. Projekty z niższą oceną i realizowane w formule ESCO lub EPC dostają do 49%.' },
      { q: 'Czy program obejmuje przedszkola?', a: 'Tak. Obejmuje szkoły, przedszkola, placówki kształcenia ustawicznego i zawodowego oraz ośrodki wychowawcze i specjalne.' },
    ],
    sources: [
      { name: 'Strona programu, NFOŚiGW', url: 'https://www.gov.pl/web/nfosigw/poprawa-efektywnosci-energetycznej-budynkow-edukacyjnych' },
      { name: 'Terminy i ścieżki naboru, mDotacje', url: 'https://mdotacje.pl/termomodernizacja-budynkow-nfosigw/' },
    ],
  },
  {
    slug: 'dla-firm-instalacyjnych',
    label: 'Dla firm instalacyjnych',
    title: 'Zewnętrzny dział dotacji dla firm instalacyjnych | Dot-Eko',
    description: 'Prowadzimy wnioski o dotacje dla klientów firm od pomp ciepła, fotowoltaiki i magazynów energii. Pojedyncze wnioski albo stała obsługa. Zdalnie, cała Polska.',
    h1: 'Zewnętrzny dział dotacji dla firm instalacyjnych',
    answer:
      'Zewnętrzny dział dotacji to firma, która przygotowuje i rozlicza wnioski o dotacje klientów instalatora, bez zatrudniania u niego specjalisty. Dot-Eko robi to dla firm montujących pompy ciepła, fotowoltaikę i magazyny energii w całej Polsce, w abonamencie albo przy pojedynczych wnioskach.',
    factsTitle: 'Współpraca w skrócie',
    facts: [
      ['Dla kogo', 'Firmy od pomp ciepła, fotowoltaiki, magazynów energii i termomodernizacji'],
      ['Forma', 'stała obsługa w abonamencie albo pojedyncze wnioski'],
      ['Programy', 'Czyste Powietrze, Moje Ciepło, Przydomowe Magazyny Energii, Mikroretencja, termomodernizacja szkół'],
      ['Wsparcie sprzedaży', 'podpowiadamy, które koszty są kwalifikowane'],
      ['Szkolenia', 'dla handlowców i zespołu, certyfikat ISO 9001:2015'],
      ['Wycena', 'po rozmowie, zależnie od liczby wniosków i programów'],
    ],
    sections: [
      {
        title: 'Co przejmujemy',
        list: ['Sprawdzenie, czy klient i inwestycja się kwalifikują.', 'Zebranie dokumentów od klienta.', 'Wypełnienie i złożenie wniosku.', 'Rozliczenie dotacji i odpowiedzi na pisma z funduszu.'],
      },
      {
        title: 'O czym handlowiec powinien wiedzieć przed podpisaniem umowy',
        text: ['Najwięcej problemów bierze się z ofert, które nie pasują do zasad programu. Trzy przykłady:'],
        list: [
          'Magazyn energii mniejszy niż dwukrotność mocy fotowoltaiki nie dostanie dotacji.',
          'W Czystym Powietrzu zakres prac musi wynikać z audytu, więc audyt robi się przed ofertą.',
          'Moje Ciepło jest tylko dla nowych domów i kończy się 26 lutego 2027 r.',
        ],
      },
      { title: 'Szkolenia dla zespołu', text: ['Program szkolenia układamy pod firmę. Mamy certyfikat ISO 9001:2015 w zakresie szkoleń, który pozwala publikować je w Bazie Usług Rozwojowych, a firma może starać się o dofinansowanie szkolenia, nawet od 80 do 100%.'] },
    ],
    faq: [
      { q: 'Czy mogę zlecić jeden wniosek na próbę?', a: 'Tak. Nie trzeba od razu podpisywać stałej umowy, możesz zacząć od pojedynczego wniosku.' },
      { q: 'Czy działacie w moim województwie?', a: 'Tak, w każdym. Pracujemy zdalnie, a wnioski składa się elektronicznie.' },
      { q: 'Ile to kosztuje?', a: 'To zależy od liczby wniosków i programów. Zadzwoń lub napisz, a przygotujemy wycenę.' },
    ],
    sources: [{ name: 'Strona Dot-Eko na Facebooku', url: 'https://www.facebook.com/Wnioski.Dotacje.Dofinansowania.Pozyczki.Eko.OZE' }],
  },
];

/** Subpage that explains a programme from src/data/programs.ts. */
export const pageForProgram: Record<string, string> = {
  'czyste-powietrze': 'czyste-powietrze',
  'moje-cieplo': 'moje-cieplo',
  'magazyny-energii': 'magazyny-energii',
  mikroretencja: 'mikroretencja',
  'budynki-edukacyjne': 'termomodernizacja-szkol',
};
