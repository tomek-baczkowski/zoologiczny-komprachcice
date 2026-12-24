import { firma } from "../dane/firma.mjs";
export const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
export const rys = (nazwa, w, h, klasa) => `<img class="${klasa}" src="img/rysunki/${nazwa}.svg" alt="" width="${w}" height="${h}">`;
export const zdjecie = ({ foto, alt, szer, sizes, w, h, pilne = false, klasa = "" }) =>
  `<img${klasa && ` class="${klasa}"`} src="img/${foto}-${szer.at(-1)}.webp" srcset="${szer.map((s) => `img/${foto}-${s}.webp ${s}w`).join(", ")}" sizes="${sizes}" width="${w}" height="${h}" alt="${esc(alt)}"${pilne ? ' fetchpriority="high"' : ' loading="lazy"'}>`;
export const fala = (klasa = "") => `<svg class="fala ${klasa}" aria-hidden="true" viewBox="0 0 1280 90" preserveAspectRatio="none"><path d="M0 90V58C180 8 360 4 560 38s400 44 720-14v66z"/></svg>`;
export const zadzwon = `<a class="btn" href="tel:${firma.telefonLink}">Zadzwoń: ${firma.telefon}</a>`;
export const trasa = `<a class="btn btn-jasny" href="${esc(firma.mapa)}">Pokaż trasę</a>`;

const schema = {
  "@context": "https://schema.org", "@type": "PetStore",
  name: firma.marka, url: `${firma.domena}/`, telephone: firma.telefonLink, image: `${firma.domena}/img/udostepnianie.jpg`,
  foundingDate: firma.od, currenciesAccepted: "PLN", hasMap: firma.mapa,
  address: { "@type": "PostalAddress", streetAddress: firma.ulica, postalCode: firma.kod, addressLocality: firma.miasto, addressCountry: "PL" },
  openingHoursSpecification: firma.godziny.map((g) => ({ "@type": "OpeningHoursSpecification", dayOfWeek: g.schema, opens: g.otw, closes: g.zam })),
};

// Ścieżki są względne, więc strona działa też w podglądzie poza domeną.
// Podstrona w folderze (np. prywatnosc/) podaje sciezka: "prywatnosc/" i korzen: "../".
export function strona({ tytul, opis, tresc, sciezka = "", korzen = "" }) {
  return `<!doctype html>
<html lang="pl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(tytul)}</title>
<meta name="description" content="${esc(opis)}">
<link rel="canonical" href="${firma.domena}/${sciezka}">
<meta name="theme-color" content="#E3ECDD">
<meta property="og:type" content="website">
<meta property="og:locale" content="pl_PL">
<meta property="og:site_name" content="${firma.marka}">
<meta property="og:title" content="${esc(tytul)}">
<meta property="og:description" content="${esc(opis)}">
<meta property="og:url" content="${firma.domena}/${sciezka}">
<meta property="og:image" content="${firma.domena}/img/udostepnianie.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${korzen}img/rysunki/znak.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="${korzen}img/apple-touch-icon.png">
<link rel="preload" href="${korzen}fonts/young-serif-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${korzen}css/style.css">
<script type="application/ld+json">${JSON.stringify(schema).replace(/</g, "\\u003c")}</script>
<script src="${korzen}js/analityka.js" data-ga="${firma.ga4}" data-polityka="${korzen}prywatnosc/" data-kliki="tak" defer></script>
${firma.licznik ? `<script src="${korzen}js/ruch.js" data-ruch="${firma.licznik}" defer></script>
` : ""}</head>
<body>
<a class="pomin" href="#tresc">Przejdź do treści</a>
${tresc}
<footer class="stopka">${fala("fala-ciemna")}<div class="stopka-tlo"><div class="wrap"><p>${firma.stopka}</p><p class="stopka-linki"><a href="${korzen}prywatnosc/">Polityka prywatności</a><a href="#" data-zgody>Ustawienia statystyk</a></p></div></div></footer>
<nav class="pasek" aria-label="Szybki kontakt">${zadzwon}${trasa}</nav>
</body>
</html>
`;
}
