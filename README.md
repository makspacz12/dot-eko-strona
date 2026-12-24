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

Cała strona waży około 160 KB razem z fontem i grafiką nieba. JavaScript to dwa krótkie skrypty:
liczniki w pasku z liczbami oraz chowanie przycisku WhatsApp na pierwszym ekranie telefonu.
Bez JavaScriptu strona pokazuje komplet treści.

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
| `src/data/site.ts` | dane firmy, kontakt, menu, nagłówek, liczby, oferta, kroki współpracy, część dla właścicieli domów |
| `src/data/programs.ts` | programy dotacyjne: kwoty, warunki, terminy, ceny usług |
| `src/data/content.ts` | pakiety dla firm, cennik, opinie, częste pytania |

Komponenty są w `src/components/`, style wspólne w `src/styles/global.css`.
Funkcja `pl()` z `src/lib/typo.ts` pilnuje polskiej typografii (spójniki nie zostają na końcu linii).

## Wdrożenie

Workflow `.github/workflows/deploy.yml` wdraża stronę na GitHub Pages.
W ustawieniach repozytorium (Settings, Pages) źródłem musi być **GitHub Actions**.

Przy własnej domenie ustaw zmienne `SITE_URL` (np. `https://example.pl`) i `SITE_BASE` (`/`)
w kroku budowania albo zmień wartości domyślne w `astro.config.mjs`.

## Przed publikacją pod własną domeną

1. Potwierdzić adres i NIP w `src/data/site.ts`.
2. Potwierdzić cennik oraz kwoty i terminy programów (stan na grudzień 2026 r.).
3. Uzyskać zgodę autorów opinii cytowanych z Facebooka.
4. Usunąć atrybut `noindex` w `src/pages/index.astro`, żeby strona była widoczna w wyszukiwarkach.

## Źródła treści

Strona firmy na Facebooku (posty, opinie, cennik 2026), wpis w Bazie Usług Rozwojowych PARP
oraz komunikaty NFOŚiGW i WFOŚiGW o programach.
