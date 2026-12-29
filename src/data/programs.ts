// Subsidy programmes handled by the company.
// Amounts and dates follow the rules in force in December 2026 (see rulesNote in site.ts).

export interface Program {
  id: string;
  name: string;
  /** The investment the end customer makes, in plain words. */
  investment: string;
  who: string;
  /** Headline amount of the subsidy. */
  figure: string;
  what: string;
  facts: string[];
}

export const programs: Program[] = [
  {
    id: 'czyste-powietrze',
    name: 'Czyste Powietrze',
    investment: 'Wymiana pieca i ocieplenie domu',
    who: 'Właściciele domów jednorodzinnych',
    figure: 'według dochodu',
    what: 'Wymiana starego pieca na nowoczesne źródło ciepła, ocieplenie ścian, stropów i podłóg, wymiana okien i drzwi, rekuperacja.',
    facts: [
      'Składa się dwa wnioski: o dofinansowanie, a po inwestycji o płatność, czyli rozliczenie dotacji. Przygotowujemy oba.',
      'Zakres prac musi wynikać z audytu energetycznego.',
      'Przygotowujemy wnioski w poziomie podstawowym i podwyższonym, bez prefinansowania.',
      'Od 20 lipca 2026 r. łatwiej o dotację dla nowych właścicieli domów, a stawki na wybrane prace termomodernizacyjne wzrosły o 10%.',
    ],
  },
  {
    id: 'moje-cieplo',
    name: 'Moje Ciepło',
    investment: 'Pompa ciepła w nowym domu',
    who: 'Właściciele nowych domów z pompą ciepła',
    figure: 'do 21 000 zł',
    what: 'Zakup i montaż pompy ciepła, powietrznej lub gruntowej, w nowym domu jednorodzinnym. Przy pompie gruntowej liczą się też odwierty.',
    facts: [
      'Nabór zbliża się do końca: wnioski można składać tylko do 26 lutego 2027 r. albo do wyczerpania środków.',
      'Składa się jeden wniosek: wniosek o dofinansowanie jest jednocześnie wnioskiem o płatność.',
      'Do 21 000 zł na pompę gruntową i do 7 000 zł na powietrzną. To do 30% kosztów, a z Kartą Dużej Rodziny do 45%.',
      'Nie ma kryterium dochodowego. Dom musi mieć podwyższony standard energetyczny.',
      'Liczą się koszty poniesione od 1 stycznia 2021 r.',
    ],
  },
  {
    id: 'magazyny-energii',
    name: 'Przydomowe Magazyny Energii',
    investment: 'Magazyn energii do fotowoltaiki',
    who: 'Prosumenci, czyli domy z fotowoltaiką',
    figure: 'do 19 000 zł',
    what: 'Magazyn energii elektrycznej, magazyn ciepła oraz premia za falownik hybrydowy lub urządzenia wyprodukowane w Unii Europejskiej.',
    facts: [
      'Składa się jeden wniosek: wniosek o dofinansowanie jest jednocześnie wnioskiem o płatność.',
      'Magazyn energii od 10 kWh, co najmniej dwa razy większy niż moc fotowoltaiki: do 16 000 zł w net-billingu, do 8 000 zł w net-meteringu, do 30% kosztów.',
      'Magazyn ciepła: do 1 000 zł. Premia: do 2 000 zł.',
      'Najpierw inwestycja, potem wniosek. Liczą się wydatki od 1 listopada 2025 r. Nabór trwa do 1 października 2027 r. lub do wyczerpania środków.',
    ],
  },
  {
    id: 'mikroretencja',
    name: 'Mikroretencja',
    investment: 'Zbiornik na deszczówkę',
    who: 'Właściciele domów jednorodzinnych',
    figure: 'do 8 000 zł',
    what: 'Naziemne i podziemne zbiorniki na deszczówkę, ogrody deszczowe, oczka wodne, drenaż i studnie chłonne, systemy nawadniania i pompy.',
    facts: [
      'Składa się jeden wniosek: wniosek o dofinansowanie jest jednocześnie wnioskiem o płatność.',
      'Zwrot do 90% kosztów, najwyżej 8 000 zł. Zbiorniki o łącznej pojemności co najmniej 2 m³.',
      'Dotacja dotyczy inwestycji już zakończonych. Liczą się koszty od 1 lipca 2024 r.',
      'Wniosek składamy elektronicznie do wojewódzkiego funduszu. Nabór trwa do 31 grudnia 2027 r. lub do wyczerpania środków.',
    ],
  },
  {
    // Source: NFOŚiGW programme page and call documents, checked on 29 December 2026
    id: 'budynki-edukacyjne',
    name: 'Poprawa efektywności energetycznej budynków edukacyjnych',
    investment: 'Termomodernizacja szkoły lub przedszkola',
    who: 'Samorządy i inne osoby prawne prowadzące szkoły, przedszkola i placówki oświatowe',
    figure: 'do 85%',
    what: 'Nowy program NFOŚiGW na 2027 rok dla samorządów i innych organów prowadzących szkoły i przedszkola: ocieplenie budynku, modernizacja ogrzewania i wentylacji, odnawialne źródła energii.',
    facts: [
      'Nabory ruszają 11 stycznia 2027 r. Nabór konkurencyjny trwa do 1 marca 2027 r.',
      'Dotacja do 85% kosztów kwalifikowanych, zależnie od oceny projektu. Przy niższej punktacji do 49%.',
      'Potrzebny jest audyt energetyczny, który wykaże oszczędność co najmniej 30% energii pierwotnej i 25% energii końcowej.',
    ],
  },
  {
    id: 'rolnicy',
    name: 'Nabory ARiMR',
    investment: 'Fotowoltaika w gospodarstwie rolnym',
    who: 'Gospodarstwa rolne',
    figure: 'do 200 000 zł',
    what: 'Fotowoltaika z magazynem energii w gospodarstwie rolnym.',
    facts: [
      'Kwota z naboru jesienią 2026 r.: do 200 000 zł, do 65% refundacji, na instalację do 50 kW z magazynem energii.',
      'Analizujemy gospodarstwo, przygotowujemy dokumentację i składamy wniosek.',
      'Ostatni nabór trwał od 5 października do 3 listopada 2026 r. Terminu kolejnego ARiMR jeszcze nie podała, dlatego warto zgłosić się wcześniej.',
    ],
  },
  {
    id: 'inne',
    name: 'Inne programy',
    investment: 'Inna inwestycja',
    who: 'Domy, wspólnoty, firmy',
    figure: 'zapytaj',
    what: 'Programy gminne i wojewódzkie oraz nowe nabory na ekologiczne inwestycje.',
    facts: ['Wnioski realizujemy w trakcie trwania naborów.', 'Zadzwoń, a powiemy od razu, czy na daną inwestycję jest dofinansowanie.'],
  },
];
