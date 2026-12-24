// Subsidy programmes handled by the company.
// Amounts and dates follow the rules in force in December 2026 (see rulesAsOf in site.ts).

export type Tone = 'air' | 'heat' | 'night' | 'water' | 'field' | 'paper';
export type IconName = 'home' | 'pump' | 'battery' | 'drop' | 'sun' | 'more';

export interface Program {
  id: string;
  name: string;
  /** Completes the headline "Dotacja na …" (accusative). Only for programmes shown in the hero. */
  phrase?: string;
  /** What the visitor is planning, in their own words. */
  goal: string;
  who: string;
  /** Headline amount shown large. */
  figure: string;
  figureNote: string;
  what: string;
  facts: string[];
  /** Short fact for the small hero sheet. */
  heroFact: string;
  /** Short price line for the small hero sheet. */
  heroService: string;
  service: string;
  tone: Tone;
  icon: IconName;
}

export const programs: Program[] = [
  {
    id: 'czyste-powietrze',
    name: 'Czyste Powietrze',
    phrase: 'wymianę pieca',
    goal: 'Wymiana pieca i ocieplenie domu',
    who: 'Właściciele domów jednorodzinnych',
    figure: 'według dochodu',
    figureNote: 'poziom dotacji zależy od dochodu i zakresu prac',
    what: 'Wymiana starego pieca na nowoczesne źródło ciepła, ocieplenie ścian, stropów i podłóg, wymiana okien i drzwi, rekuperacja.',
    facts: [
      'Zakres prac musi wynikać z audytu energetycznego.',
      'Przygotowujemy wnioski w poziomie podstawowym i podwyższonym, bez prefinansowania.',
      'Od 20 lipca 2026 r. łatwiej o dotację dla nowych właścicieli domów, a stawki na wybrane prace termomodernizacyjne wzrosły o 10%.',
    ],
    heroFact: 'Zakres prac według audytu energetycznego',
    heroService: 'Wniosek 600 zł netto',
    service: 'Wniosek o dofinansowanie 600 zł netto, wniosek o płatność od 500 zł netto',
    tone: 'air',
    icon: 'home',
  },
  {
    id: 'moje-cieplo',
    name: 'Moje Ciepło',
    phrase: 'pompę ciepła',
    goal: 'Pompa ciepła w nowym domu',
    who: 'Właściciele nowych domów z pompą ciepła',
    figure: 'do 21 000 zł',
    figureNote: 'na pompę gruntową, do 7 000 zł na powietrzną',
    what: 'Zakup i montaż pompy ciepła, powietrznej lub gruntowej, w nowym domu jednorodzinnym. Przy pompie gruntowej liczą się też odwierty.',
    facts: [
      'Do 30% kosztów, a z Kartą Dużej Rodziny do 45%.',
      'Nie ma kryterium dochodowego. Dom musi mieć podwyższony standard energetyczny.',
      'Liczą się koszty poniesione od 1 stycznia 2021 r. Wnioski można składać do 26 lutego 2027 r. lub do wyczerpania środków.',
    ],
    heroFact: 'Wnioski do 26 lutego 2027 r.',
    heroService: 'Wniosek 500 zł netto',
    service: 'Wniosek 500 zł netto',
    tone: 'heat',
    icon: 'pump',
  },
  {
    id: 'magazyny-energii',
    name: 'Przydomowe Magazyny Energii',
    phrase: 'magazyn energii',
    goal: 'Magazyn energii do fotowoltaiki',
    who: 'Prosumenci, czyli domy z fotowoltaiką',
    figure: 'do 19 000 zł',
    figureNote: 'na jeden punkt poboru energii',
    what: 'Magazyn energii elektrycznej, magazyn ciepła oraz premia za falownik hybrydowy lub urządzenia wyprodukowane w Unii Europejskiej.',
    facts: [
      'Magazyn energii od 10 kWh: do 16 000 zł w net-billingu, do 8 000 zł w net-meteringu, do 30% kosztów.',
      'Magazyn ciepła: do 1 000 zł. Premia: do 2 000 zł.',
      'Najpierw inwestycja, potem wniosek. Liczą się wydatki od 1 listopada 2025 r. Nabór trwa do 1 października 2027 r. lub do wyczerpania środków.',
    ],
    heroFact: 'Nabór do 1 października 2027 r.',
    heroService: 'Wzór wniosku 249 zł lub pełna obsługa',
    service: 'Pełna obsługa po wycenie albo wzór wypełnionego wniosku w PDF za 249 zł',
    tone: 'night',
    icon: 'battery',
  },
  {
    id: 'mikroretencja',
    name: 'Mikroretencja',
    phrase: 'deszczówkę',
    goal: 'Zbiornik na deszczówkę',
    who: 'Właściciele domów jednorodzinnych',
    figure: 'do 8 000 zł',
    figureNote: 'zwrot do 90% kosztów',
    what: 'Naziemne i podziemne zbiorniki na deszczówkę, ogrody deszczowe, oczka wodne, drenaż i studnie chłonne, systemy nawadniania i pompy.',
    facts: [
      'Zbiorniki o łącznej pojemności co najmniej 2 m³.',
      'Dotacja dotyczy inwestycji już zakończonych. Liczą się koszty od 1 lipca 2024 r.',
      'Wniosek składamy elektronicznie w Twoim imieniu do wojewódzkiego funduszu.',
    ],
    heroFact: 'Koszty liczone od 1 lipca 2024 r.',
    heroService: 'Wycena po rozmowie',
    service: 'Wycena po rozmowie',
    tone: 'water',
    icon: 'drop',
  },
  {
    id: 'rolnicy',
    name: 'Dotacje dla rolników',
    phrase: 'fotowoltaikę na wsi',
    goal: 'Fotowoltaika w gospodarstwie rolnym',
    who: 'Gospodarstwa rolne',
    figure: 'do 200 000 zł',
    figureNote: 'tyle wynosiło wsparcie w naborze ARiMR jesienią 2026 r.',
    what: 'Fotowoltaika z magazynem energii w gospodarstwie rolnym, w naborach ARiMR.',
    facts: [
      'W naborze jesienią 2026 r.: do 65% refundacji na instalację do 50 kW z magazynem energii.',
      'Analizujemy gospodarstwo, przygotowujemy dokumentację i składamy wniosek.',
      'Nabory dla rolników są krótkie. Zadzwoń, a sprawdzimy, czy kwalifikujesz się do najbliższego.',
    ],
    heroFact: 'Nabory są krótkie, zgłoś się wcześniej',
    heroService: 'Wycena po rozmowie',
    service: 'Wycena po rozmowie',
    tone: 'field',
    icon: 'sun',
  },
  {
    id: 'inne',
    name: 'Inne programy',
    goal: 'Inna inwestycja',
    who: 'Domy, wspólnoty, firmy',
    figure: 'zapytaj',
    figureNote: 'powiemy od razu, czy jest na to dofinansowanie',
    what: 'Grant OZE, Agroenergia, Moja Elektrownia Wiatrowa, Mój Prąd, NaszEauto oraz programy gminne i wojewódzkie.',
    facts: [
      'Wnioski realizujemy w trakcie trwania naborów.',
      'Jeśli nie wiesz, czy na Twoją inwestycję jest dofinansowanie, zadzwoń.',
    ],
    heroFact: '',
    heroService: 'Od 500 zł netto',
    service: 'Od 500 zł netto, zależnie od programu',
    tone: 'paper',
    icon: 'more',
  },
];

/** Programmes fanned out in the hero: those with a headline phrase. */
export const heroPrograms = programs.filter((p) => p.phrase);
