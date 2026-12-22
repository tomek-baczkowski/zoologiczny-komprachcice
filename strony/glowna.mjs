import { firma } from "../dane/firma.mjs";
import { towary, pozaTym } from "../dane/towary.mjs";
import { strona, rys, zdjecie, fala, zadzwon, trasa } from "../lib/layout.mjs";

const karta = (t) => `<li class="towar${t.zwierzak ? " z-goscem" : ""}">
<div class="ramka">${zdjecie({ foto: t.foto, alt: t.alt, szer: [480, 960], sizes: "(min-width:960px) 360px, (min-width:620px) 46vw, 92vw", w: 960, h: 720 })}${t.zwierzak ? (t.zwierzak === "rybka" ? rys("rybka", 118, 65, "gosc prawo rybka") : rys(t.zwierzak, 132, 125, `gosc ${t.miejsce}`)) : ""}</div>
<h3>${t.nazwa}</h3>
<p>${t.opis}</p>
</li>`;

export default () => strona({
  tytul: "Sklep zoologiczny Komprachcice – karmy i akcesoria",
  opis: `Karmy dla psów i kotów, także na wagę, akcesoria, artykuły dla gryzoni, ptaków i rybek. Dowóz do ${firma.dowoz.km} km. Kościelna 2, tel. ${firma.telefon}.`,
  tresc: `<div class="mgla">
<header class="wrap naglowek"><p class="logo">${rys("znak", 46, 46, "znak")}<span>Zoologiczny<br>Komprachcice</span></p><a class="tel" href="tel:${firma.telefonLink}">${firma.telefon}</a></header>
<section class="wrap hero" id="tresc">
<div><h1>Wszystko dla psa, kota i&nbsp;całej reszty</h1>
<p class="lead">Karmy na wagę, smycze, legowiska, sianko i&nbsp;dobra rada. W&nbsp;Komprachcicach od 1989 roku.</p>
<p class="przyciski">${zadzwon}${trasa}</p></div>
<div class="polka">${rys("galazka", 120, 200, "galazka-hero")}${zdjecie({ foto: "karma", alt: "Karmy na wagę w pojemnikach: Royal Canin, Happy Dog, Pedigree", szer: [640, 1280], sizes: "(min-width:960px) 607px, 92vw", w: 1280, h: 768, pilne: true })}${rys("kot", 178, 169, "na-polce kot")}${rys("pies", 178, 169, "na-polce pies")}${rys("papuga", 178, 169, "na-polce papuga")}</div>
</section>${fala("fala-jasna")}</div>
<main>
<section class="wrap towary">
<h2>Na półkach czeka coś dla każdego</h2>
<ul class="siatka">
${towary.map(karta).join("\n")}
</ul>
<p class="poza-tym">${pozaTym}</p>
</section>
${fala("fala-mgla")}<section class="mgla"><div class="wrap dwie dowoz">
<div>${rys("dostawczak", 450, 245, "dostawczak")}</div>
<div><h2>Ciężki worek przywieziemy pod dom</h2>
<p>Dowozimy do około ${firma.dowoz.km}&nbsp;km od sklepu. Powyżej ${firma.dowoz.gratisOd}&nbsp;zł dowóz jest gratis, przy mniejszych zakupach kosztuje ${firma.dowoz.koszt}&nbsp;zł.</p>
<p>Nie ma u nas Twojej karmy? Zamówimy ją dla Ciebie, na miejscu albo telefonicznie.</p></div>
</div>${fala("fala-jasna")}</section>
<section class="wrap ludzie">
${zdjecie({ foto: "janusz", alt: "Janusz, właściciel sklepu", szer: [150, 300], sizes: "150px", w: 300, h: 300, klasa: "portret" })}
<div><h2>Zapytaj Janusza albo Gabi</h2><p>Sklep działa od 10&nbsp;kwietnia 1989 roku. Powiedz, jakiego masz zwierzaka, a&nbsp;pomogą dobrać karmę, smycz albo szczotkę.</p></div>
${rys("galazka-roz", 96, 160, "galazka")}
</section>
<section class="wrap dwie dojazd">
<div class="budynek">${zdjecie({ foto: "budynek", alt: "Budynek sklepu przy ul. Kościelnej 2 w Komprachcicach", szer: [640, 1280], sizes: "(min-width:960px) 552px, 92vw", w: 1280, h: 720 })}${rys("kot", 120, 114, "gosc prawo")}</div>
<div><h2>Kościelna 2, Komprachcice</h2>
<dl>${firma.godziny.map((g) => `<div><dt>${g.dni}</dt><dd>${g.od}–${g.do}</dd></div>`).join("")}</dl>
<p>Obok jest duży darmowy parking, a&nbsp;zapłacisz też kartą. Przy okazji nadasz i&nbsp;odbierzesz paczkę, a&nbsp;rower oddasz do <a href="${firma.serwis}">serwisu rowerowego w&nbsp;tym samym budynku</a>.</p>
<p class="przyciski">${zadzwon}${trasa}</p></div>
</section>
</main>`,
});
