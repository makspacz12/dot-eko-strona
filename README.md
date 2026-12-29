# Dot-Eko, strona firmowa

Strona główna i sześć podstron dla Dot-Eko Sp. z o.o. (wnioski o eko dotacje, Starachowice), skierowana przede wszystkim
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
| `src/data/programs.ts` | programy dotacyjne: kwoty, warunki, terminy |
| `src/data/content.ts` | formy współpracy, opinie, częste pytania |
| `src/data/pages.ts` | podstrony programów i podstrona dla firm instalacyjnych, data ostatniego sprawdzenia faktów |

Komponenty są w `src/components/`, style wspólne w `src/styles/global.css`.
Funkcja `pl()` z `src/lib/typo.ts` pilnuje polskiej typografii (spójniki nie zostają na końcu linii).

## Wyszukiwarki i asystenci AI

- Każdy program ma własną podstronę z odpowiedzią na początku, tabelą faktów, pytaniami i źródłami. Nie dodawaj podstron, które różnią się tylko nazwą miasta: Google uznaje je za spam.
- Dane strukturalne schema.org: firma, usługi, okruszki, pytania. Google od maja 2026 r. nie pokazuje już pytań w wynikach, ale oznaczenie nie szkodzi.
- `llms.txt` (spis), `llms-full.txt` (całość) i `index.md` przy każdej stronie to wersje dla agentów AI. Na Apache agent, który prosi o `text/markdown`, dostaje ją pod zwykłym adresem. Google tych plików nie używa.
- `robots.txt` wpuszcza roboty Google, Bing, OpenAI (także reklamowego), Anthropic i Perplexity. Działa tylko na własnej domenie.
- `tools/indexnow.mjs` zgłasza zmiany do Binga. Plik z kluczem w `public/` musi zostać na serwerze.
- Po każdym sprawdzeniu faktów zmień datę `checkedOn` w `src/data/pages.ts`. Trafia na strony i do mapy witryny.

## Wdrożenie na home.pl

Raz, w panelu home.pl: włącz certyfikat SSL dla domeny i sprawdź, na który katalog ona wskazuje. Bez certyfikatu przekierowanie na https pokaże błąd.

**Automatycznie z GitHuba.** W repozytorium: Settings, Secrets and variables, Actions.

- Variables: `SITE_URL` (np. `https://example.pl`, bez www) i `FTP_DIR` (katalog domeny, np. `/`).
- Secrets: `FTP_HOST`, `FTP_USER`, `FTP_PASSWORD`.

Potem Actions, "Deploy to home.pl", Run workflow. Od tej chwili każdy push do `main` aktualizuje serwer i zgłasza zmiany do Binga. Kopia na GitHub Pages zacznie wskazywać wyszukiwarkom domenę na home.pl.

**Ręcznie.**

```bash
SITE_URL=https://example.pl SITE_BASE=/ npm run build
```

Wgraj całą zawartość `dist/` przez WebFTP albo FTP, razem z ukrytym plikiem `.htaccess`. Potem `node tools/indexnow.mjs https://example.pl`.

Po wdrożeniu, na kontach właścicielki:

1. Google Search Console: dodać domenę, wysłać `sitemap.xml`, sprawdzić, czy strona jest włączona w funkcjach AI.
2. Bing Webmaster Tools: to samo, można zaimportować z Search Console.
3. Profil Firmy w Google z tą samą nazwą, adresem i telefonem co na stronie.
4. Link do strony w profilu na Facebooku.

## Wdrożenie na GitHub Pages

Workflow `.github/workflows/deploy.yml`. W ustawieniach repozytorium (Settings, Pages) źródłem musi być **GitHub Actions**.

## Co zostało sprawdzone (24 grudnia 2026 r.)

- **Dane spółki**: nazwa, adres, KRS, NIP, REGON, sąd rejestrowy i kapitał zgadzają się z odpisem aktualnym
  z Krajowego Rejestru Sądowego (KRS 0001177134, stan na 3 grudnia 2026 r.).
- **Ceny usług**: celowo nie ma ich na stronie. Klient dostaje wycenę po rozmowie.
- **Kroki współpracy**: powtarzają opis pracy z postów firmy (omówienie warunków, dokumenty, wniosek, rozliczenie).
- **Opinie**: fragmenty ośmiu publicznych rekomendacji z Facebooka, podpisane imieniem i nazwiskiem autora,
  tak jak pokazuje je Facebook. Jedną usunięto na prośbę właścicielki, jedna nie jest widoczna publicznie. Opinię usuwa się w `src/data/content.ts`.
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
