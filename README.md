# zoologiczny.komprachcice.com – strona sklepu Zoologiczny Komprachcice

Strona statyczna: HTML i CSS, bez bazy danych. Google Analytics (`analityka.js`) uruchamia się i zapisuje pliki cookie dopiero po zgodzie odwiedzającego. Anonimowy licznik (`ruch.js`) działa bez zgody i bez plików cookie.
Brief i ustalenia: Notion → Komprachcice → Notatki i analizy → „Zoologiczny Komprachcice – brief strony”.

| Plik / folder | Co tam jest |
|---|---|
| `dane/firma.mjs` | adres, telefon, godziny, dowóz, stopka – zmiana tu zmienia całą stronę i dane dla Google |
| `dane/towary.mjs` | działy z towarami: nazwa, opis, zdjęcie |
| `strony/glowna.mjs` | układ i teksty strony |
| `strony/prywatnosc.mjs` | polityka prywatności; zmień ją, gdy zmienia się to, co strona zbiera |
| `src/js/analityka.js` | okienko zgody i Google Analytics; ten sam plik co na innych stronach Tomka, identyfikator jest w `dane/firma.mjs` |
| `src/js/ruch.js`, `licznik/Kod.gs` | anonimowy licznik i skrypt arkusza „Ruch – zoologiczny.komprachcice.com”; adres skryptu jest w `dane/firma.mjs` |
| `src/google3c1a9864a3aa46fe.html` | weryfikacja Google Search Console, nie usuwać |
| `lib/layout.mjs` | nagłówek HTML, dane strukturalne, stopka, pasek z przyciskami na telefonie |
| `src/` | wygląd, czcionki, zdjęcia (WebP w dwóch rozmiarach), rysunki SVG |

Budowanie: `node build.mjs`, wynik w `dist/`. Podgląd: `npm run podglad`.
Publikacja: GitHub Pages po każdej zmianie w `main` (`.github/workflows/pages.yml`).

**Podmiana zdjęcia:** zapisz WebP w proporcjach 4:3 jako `src/img/<nazwa>-480.webp` i `src/img/<nazwa>-960.webp`.

Preparaty na pchły celowo nie są wymienione: najpierw trzeba sprawdzić zasady reklamy leków weterynaryjnych.
