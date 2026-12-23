// Budowanie strony: node build.mjs  →  gotowe pliki w folderze dist/
import { writeFileSync, rmSync, cpSync, mkdirSync } from "node:fs";
import { firma } from "./dane/firma.mjs";
import glowna from "./strony/glowna.mjs";
import prywatnosc from "./strony/prywatnosc.mjs";

const DIST = "dist";
rmSync(DIST, { recursive: true, force: true });
cpSync("src", DIST, { recursive: true });
writeFileSync(`${DIST}/index.html`, glowna());
mkdirSync(`${DIST}/prywatnosc`);
writeFileSync(`${DIST}/prywatnosc/index.html`, prywatnosc());

// 404 działa pod dowolnym adresem, więc nie korzysta z plików o ścieżkach względnych.
writeFileSync(`${DIST}/404.html`, `<!doctype html>
<html lang="pl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>Nie ma takiej strony – ${firma.marka}</title>
<style>body{margin:0;min-height:100vh;display:grid;place-content:center;padding:24px;background:#E3ECDD;color:#2F4B3F;font:18px/1.6 "Segoe UI",sans-serif}a{color:inherit;font-weight:700}</style></head>
<body><h1>Nie ma takiej strony</h1><p><a href="/">Przejdź na stronę sklepu</a> albo zadzwoń: <a href="tel:${firma.telefonLink}">${firma.telefon}</a>.</p></body></html>
`);

const dzis = new Date().toISOString().slice(0, 10);
writeFileSync(`${DIST}/sitemap.xml`, `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${firma.domena}/</loc><lastmod>${dzis}</lastmod></url>
  <url><loc>${firma.domena}/prywatnosc/</loc><lastmod>${dzis}</lastmod></url>
</urlset>
`);
writeFileSync(`${DIST}/robots.txt`, `User-agent: *\nAllow: /\n\nSitemap: ${firma.domena}/sitemap.xml\n`);
console.log(`Zbudowano stronę w ${DIST}/`);
