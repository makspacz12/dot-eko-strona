# Dot-Eko, strona główna

Strona główna dla Dot-Eko Sp. z o.o. (wnioski o eko dotacje, Starachowice), skierowana przede wszystkim
do firm instalacyjnych, z osobną częścią dla właścicieli domów. Wersja robocza do akceptacji przez właścicielkę firmy.

Podgląd: https://makspacz12.github.io/dot-eko-strona/

## Stack

- **Astro 7** generuje statyczny HTML. Strona nie ma frameworka po stronie przeglądarki.
- **TypeScript** w trybie strict, sprawdzany przy każdym buildzie (`astro check`).
- **CSS** bez bibliotek: zmienne, style przypisane do komponentów, wszystko wstawione w HTML.
- **Font** Hanken Grotesk hostowany lokalnie (plik variable, tylko Latin i Latin Extended).
- **GitHub Actions** buduje stronę i wdraża ją na GitHub Pages po każdym pushu do `main`.

Cała strona waży około 175 KB razem z fontem i grafiką nieba. JavaScript to trzy krótkie skrypty:
stos kart wniosku w 3D na pierwszym ekranie (kroki odhaczają się, potem na wierzch wchodzi następna karta), liczniki w pasku z liczbami oraz chowanie przycisku WhatsApp
na pierwszym ekranie telefonu. Bez JavaScriptu strona pokazuje komplet treści.

## Płynność

Nic na stronie nie animuje się bez przerwy na dużej powierzchni. Niebo jest nieruchomym obrazem,
a talia kart wniosku rusza się wyłącznie przez `transform` i `opacity`, więc przeglądarka niczego nie przerysowuje.

## Animacje kart

Zapisane są dwie, w `src/lib/animations`:

- `karuzela`: gotowa karta wychodzi bokiem, okrąża talię i staje za pozostałymi,
- `tasowanie`: talia dzieli się na dwie połowy i karty opadają na przemian.

Na stronie działa ta, którą ustawia `heroAnimation` w `src/data/site.ts`. Drugą można obejrzeć bez zmian w kodzie,
dopisując do adresu `?animacja=tasowanie` albo `?animacja=karuzela`. W obu karty nigdy przez siebie nie przenikają.
Poprzednia wersja z płynącymi chmurami i rozmyciem pod menu wymagała około cztery razy więcej pracy
przeglądarki przy przewijaniu. Karta zatrzymuje się, gdy nie widać jej na ekranie.

## Uruchomienie

```bash
npm install
npm run dev      # podgląd na http://localhost:4321/dot-eko-strona/
npm run build    # sprawdzenie typów i build do katalogu dist/
npm run preview  # podgląd zbudowanej strony
```

Wymagany Node 22.

## Gdzie zmieniać treści

Teksty są w plikach danych, nie w komponentach:

| Plik | Co zawiera |
| --- | --- |
| `src/data/site.ts` | dane firmy, kontakt, menu, nagłówek, liczby, oferta, kroki współpracy, część dla właścicieli domów, blok o właścicielce, obszar działania (wiersz w kontakcie), tytuł i opis dla wyszukiwarek |
| `src/data/programs.ts` | programy dotacyjne: kwoty, warunki, terminy, ceny usług |
| `src/data/content.ts` | pakiety dla firm, cennik, opinie, częste pytania |

Komponenty są w `src/components/`, style wspólne w `src/styles/global.css`.
Funkcja `pl()` z `src/lib/typo.ts` pilnuje polskiej typografii (spójniki nie zostają na końcu linii).

## Wyszukiwarki i asystenci AI

- Strona jest widoczna dla wyszukiwarek (bez `noindex`). Tytuł i opis są w `seo` w `src/data/site.ts`.
- W nagłówku są dane strukturalne schema.org (firma, cennik, częste pytania), adres kanoniczny i obrazek do podglądu linku (`public/og.jpg`).
- Generowane pliki: `sitemap.xml`, `robots.txt`, `llms.txt` (opis firmy dla asystentów AI), `kontakt.vcf` (wizytówka do telefonu), `manifest.webmanifest`.
- `robots.txt` działa tylko w katalogu głównym domeny, czyli dopiero po przeniesieniu strony na własną domenę.
- `AGENTS.md` to instrukcja dla agentów AI, które edytują to repozytorium.

Do zrobienia ręcznie, bo wymaga kont właścicielki:

1. Własna domena (np. z nazwą firmy) i ustawienie `SITE_URL` oraz `SITE_BASE`.
2. Zgłoszenie strony i mapy witryny w Google Search Console oraz Bing Webmaster Tools (z indeksu Binga korzysta wyszukiwanie w ChatGPT).
3. Profil Firmy w Google z tym samym adresem i telefonem. Dla zapytań lokalnych (Starachowice, Ostrowiec) to ważniejsze niż sama strona.
4. Link do strony w profilu na Facebooku.

## Wdrożenie

Workflow `.github/workflows/deploy.yml` wdraża stronę na GitHub Pages.
W ustawieniach repozytorium (Settings, Pages) źródłem musi być **GitHub Actions**.

Przy własnej domenie ustaw zmienne `SITE_URL` (np. `https://example.pl`) i `SITE_BASE` (`/`)
w kroku budowania albo zmień wartości domyślne w `astro.config.mjs`.

## Co zostało sprawdzone (24 grudnia 2026 r.)

- **Dane spółki**: nazwa, adres, KRS, NIP, REGON, sąd rejestrowy i kapitał zgadzają się z odpisem aktualnym
  z Krajowego Rejestru Sądowego (KRS 0001177134, stan na 3 grudnia 2026 r.).
- **Cennik**: ceny zgadzają się z grafiką „Cennik usług 2026”, którą firma opublikowała na Facebooku 3 stycznia 2026 r.
  Późniejsze wpisy nie podają innych cen.
- **Kroki współpracy**: powtarzają opis pracy z postów firmy (omówienie warunków, dokumenty, wniosek, rozliczenie).
- **Opinie**: fragmenty dziewięciu publicznych rekomendacji z Facebooka, podpisane imieniem i nazwiskiem autora,
  tak jak pokazuje je Facebook. Dziesiąta rekomendacja nie jest widoczna publicznie. Opinię usuwa się w `src/data/content.ts`.
- **Liczby**: 6,2 tys. obserwujących i 10 rekomendacji (100% poleceń) według strony na Facebooku.

## Przed publikacją pod własną domeną

1. Zdecydować, do kogo strona mówi najpierw. Teraz są to firmy instalacyjne, a osoby prywatne mają
   link na pierwszym ekranie i sekcję „Dla domu”. Na Facebooku firma pisze głównie do osób prywatnych.
2. Aktualizować kwoty i terminy programów w `src/data/programs.ts` po każdej zmianie zasad (stan na grudzień 2026 r.).
3. Dodać zdjęcie właścicielki do bloku „Nazywam się Anna Angielska” (`src/components/Owner.astro`), jeśli je przekaże.
4. Potwierdzić z właścicielką tekst w pierwszej osobie w bloku o niej.

## Źródła treści

Strona firmy na Facebooku (posty, opinie, cennik 2026), odpis z Krajowego Rejestru Sądowego,
wpis w Bazie Usług Rozwojowych PARP oraz komunikaty NFOŚiGW i WFOŚiGW o programach.
