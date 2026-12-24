import { firma } from "../dane/firma.mjs";
import { strona, zadzwon, trasa } from "../lib/layout.mjs";

export default () => strona({
  tytul: `Polityka prywatności – ${firma.marka}`,
  opis: `Jakie dane zbiera strona sklepu ${firma.marka} i jak zmienić zgodę na statystyki.`,
  sciezka: "prywatnosc/",
  korzen: "../",
  tresc: `<header class="wrap naglowek"><p class="logo"><a href="../">Zoologiczny<br>Komprachcice</a></p><a class="tel" href="tel:${firma.telefonLink}">${firma.telefon}</a></header>
<main class="wrap tekst" id="tresc">
<h1>Polityka prywatności</h1>

<h2>Kto odpowiada za dane</h2>
<p>Administratorem danych jest ${firma.stopka}. Telefon: <a href="tel:${firma.telefonLink}">${firma.telefon}</a>. W sprawie swoich danych zadzwoń, napisz na adres sklepu albo przyjdź na miejsce.</p>

<h2>Co zbiera strona</h2>
<p>Strona nie ma formularzy, kont ani sklepu internetowego. Kroje pisma i zdjęcia wczytują się z tego samego serwera co strona.</p>
<p>Strona działa na serwerach GitHub Pages (GitHub, Inc., USA). Dostawca może zapisywać w dziennikach serwera dane techniczne odwiedzin, w tym adres IP, w celach bezpieczeństwa.</p>

<h2>Statystyki odwiedzin (Google Analytics)</h2>
<p>Jeśli wyrazisz zgodę w okienku na dole strony, liczymy odwiedziny narzędziem Google Analytics 4 (Google Ireland Limited). Zapisuje ono na Twoim urządzeniu pliki cookie (_ga i _ga_*) i przekazuje Google między innymi: odwiedzane podstrony, źródło wejścia (na przykład wyszukiwarka albo Facebook), przybliżoną lokalizację (miasto, kraj), rodzaj urządzenia i przeglądarki, przewinięcie strony oraz kliknięcia w telefon i linki prowadzące do innych stron.</p>
<p>Nie łączymy tych danych z imieniem ani nazwiskiem i nie używamy ich do reklam. Sygnały Google i personalizacja reklam są wyłączone.</p>
<p>Podstawą jest Twoja zgoda (art. 6 ust. 1 lit. a RODO i art. 399 Prawa komunikacji elektronicznej). Dane w Google Analytics przechowujemy 14 miesięcy. Google może przetwarzać je także w USA, na podstawie programu EU-US Data Privacy Framework.</p>
<p>Bez zgody strona nie zapisuje plików cookie i nie łączy się z Google Analytics. Twój wybór zapamiętujemy w pamięci przeglądarki. Możesz go w każdej chwili zmienić: <a href="#" data-zgody>ustawienia statystyk</a>.</p>

<h2>Anonimowy licznik ruchu</h2>
<p>Niezależnie od zgody na Google Analytics na stronie działa prosty, własny licznik. Zapisuje, którą podstronę otwarto, skąd przyszło wejście (inna podstrona, adres serwisu z linkiem, oznaczenie linku z reklamy), kliknięcia w telefon oraz czas na stronie i jak daleko ją przewinięto.</p>
<p>Licznik nie zapisuje plików cookie ani niczego w pamięci przeglądarki. W zapisanych danych nie ma adresu IP, rodzaju urządzenia ani identyfikatora osoby. Każde otwarcie podstrony ma losowy numer, który znika po jej zamknięciu, więc nie łączymy odwiedzin w historię jednej osoby.</p>
<p>Dane trafiają do arkusza Google (Google Ireland Limited), który prowadzi osoba opiekująca się stroną, i służą wyłącznie do jej ulepszania. Przy wysyłaniu danych Google, jako dostawca serwera, otrzymuje adres IP tak jak przy każdym połączeniu w internecie; my go nie widzimy i nie zapisujemy.</p>

<h2>Gdy do nas zadzwonisz</h2>
<p>Dane, które podasz przez telefon, na przykład przy zamówieniu karmy albo dowozie, wykorzystujemy tylko do obsługi Twojej sprawy (art. 6 ust. 1 lit. b i f RODO).</p>

<h2>Twoje prawa</h2>
<p>Masz prawo dostępu do swoich danych, ich sprostowania, usunięcia, ograniczenia przetwarzania i przeniesienia, prawo sprzeciwu oraz prawo wycofania zgody w każdej chwili. Wycofanie zgody nie wpływa na zgodność z prawem wcześniejszego przetwarzania. Możesz też złożyć skargę do Prezesa Urzędu Ochrony Danych Osobowych (ul. Stawki 2, 00-193 Warszawa).</p>

<p>Ostatnia aktualizacja: 24.12.2026</p>
<p class="przyciski">${zadzwon}${trasa}</p>
</main>`,
});
